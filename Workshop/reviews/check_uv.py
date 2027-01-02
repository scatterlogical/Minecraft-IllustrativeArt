"""Check for lost solid faces in ordinary block-model JSON against a pinned mod archive."""
from argparse import ArgumentParser
from collections import Counter
from contextlib import ExitStack
from functools import lru_cache
from io import BytesIO
import json
import zlib
from pathlib import Path
from zipfile import Path as ZipPath, ZipFile

from PIL import Image


def resources(node):
    if isinstance(node, list):
        for child in node:
            yield from resources(child)
    if isinstance(node, dict):
        if 'model' in node:
            yield node['model']
        for child in node.values():
            yield from resources(child)


def source_png(data, name):
    # A Structurize source image contains a broken iCCP checksum. Only inspect alpha.
    # Never ignore errors in actual image data or accept malformed production files.
    if name != 'assets/structurize/textures/block/blocktagsubstitution.png':
        return data
    start = 8
    while start + 12 <= len(data):
        size = int.from_bytes(data[start:start + 4], 'big')
        end = start + 8 + size
        if data[start + 4:start + 8] == b'iCCP':
            if zlib.crc32(data[start + 4:end]) != int.from_bytes(data[end:end + 4], 'big'):
                print('Ignoring invalid source iCCP while reading alpha', name)
                return data[:start] + data[end + 4:]
        start = end + 4
    return data


def frame_grid(image, animation):
    if animation is None:
        return 1, 1
    width = animation.get("width", image.width if "height" in animation else min(image.size))
    height = animation.get("height", image.height if "width" in animation else min(image.size))
    if width <= 0 or height <= 0 or image.width % width or image.height % height:
        raise ValueError("Invalid animation grid")
    return image.width // width, image.height // height


def opaque(sheet, box):
    """Check each stored frame independently, even if the playback list skips a frame."""
    image, cols, rows = sheet
    if image.width % cols or image.height % rows:
        raise ValueError("Output dimensions do not fit the animation grid")
    width, height = image.width // cols, image.height // rows
    x, y, u, v = box
    left, top = round(x * width / 16), round(y * height / 16)
    right, bottom = round(u * width / 16), round(v * height / 16)
    if left >= right or top >= bottom:
        return False
    for dx in range(0, image.width, width):
        for dy in range(0, image.height, height):
            crop = (left + dx, top + dy, right + dx, bottom + dy)
            if image.crop(crop).getextrema()[0] < 128:
                return False
    return True


def inspect(ns, archive, rendered):
    prefix = 'assets/' + ns + '/'
    names = archive.namelist()
    models = {ns + ':' + name[len(prefix + 'models/'):-5]: json.loads(archive.read(name))
              for name in names if name.startswith(prefix + 'models/block/') and name.endswith('.json')}
    states = [json.loads(archive.read(name)) for name in names if name.startswith(prefix + 'blockstates/')
              and name.endswith('.json')]
    missing = sorted({model for state in states for model in resources(state)
                      if model.startswith(ns + ':') and model not in models})
    if missing:
        print(ns, 'missing local state references', len(missing), missing[:3])

    state_models = {m for state in states for m in resources(state)}

    @lru_cache(None)
    def resolve(model):
        data = models[model]
        parent = data.get('parent')
        textures, elements = resolve(parent) if parent in models else ({}, [])
        return {**textures, **data.get('textures', {})}, data.get('elements', elements)

    def alpha(f):
        if isinstance(f, ZipPath):
            f = BytesIO(f.read_bytes())
        with Image.open(f) as source:
            return source.convert('RGBA').getchannel('A')

    @lru_cache(None)
    def images(texture):
        name = prefix + 'textures/' + texture + '.png'
        raw = alpha(BytesIO(source_png(archive.read(name), name)))
        sidecar = name + '.mcmeta'
        meta = json.loads(archive.read(sidecar)) if sidecar in archive.NameToInfo else {}
        animation = meta.get('animation')
        cols, rows = frame_grid(raw, animation)
        result = []
        for folder in rendered:
            raster = alpha(folder / name)
            file = folder / sidecar
            if file.is_file():
                layout = frame_grid(raster, json.loads(file.read_text()).get('animation'))
            else:
                # Production PNG folders have no sidecars. Use source layout and check scaled
                # metadata separately in the ZIP. An altered grid cannot be inferred from pixels.
                layout = cols, rows
            result.append((raster, *layout))
        return (raw, cols, rows), *result

    used, failed = set(), []
    counts = Counter()
    for name in models:
        textures, elements = resolve(name)
        for element in elements:
            for face in element.get('faces', {}).values():
                texture = face.get('texture', '')
                if texture.isdecimal() and texture in textures:
                    texture = '#' + texture
                visited = set()
                while texture.startswith('#'):
                    if texture in visited:
                        if name in state_models:
                            raise ValueError('Cyclic texture reference in ' + name)
                        # Templates may have a self-referential slot resolved in a child's texture map.
                        counts['unbound template slot'] += 1
                        texture = ''
                        break
                    visited.add(texture)
                    texture = textures.get(texture[1:], '')
                if not texture.startswith((ns + ':block/', ns + ':blocks/')) or 'uv' not in face:
                    continue
                key = texture.split(':')[1]
                a, b, c, d = face['uv']
                bounds = (min(a, c), min(b, d), max(a, c), max(b, d))
                if (key, bounds) in used:
                    continue
                used.add((key, bounds))
                if not (rendered[0] / prefix / 'textures' / (key + '.png')).is_file():
                    counts['outside pack'] += 1
                    continue
                raw, *results = images(key)
                if not opaque(raw, bounds):
                    counts['partial or subpixel'] += 1
                    continue
                counts['solid'] += 1
                if not all(opaque(result, bounds) for result in results):
                    failed.append((name, key, bounds))
    print(ns, len(states), 'states', len(models), 'models', counts, len(failed), 'lost regions')
    for line in failed[:10]:
        print(*line)
    return failed


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('namespace')
    parser.add_argument('jar', type=Path)
    parser.add_argument('assets_parent', type=Path, nargs='+')
    args = parser.parse_args()
    with ZipFile(args.jar) as jar, ExitStack() as outputs:
        paths = [ZipPath(outputs.enter_context(ZipFile(p))) if p.is_file() else p for p in args.assets_parent]
        raise SystemExit(int(bool(inspect(args.namespace, jar, paths))))
