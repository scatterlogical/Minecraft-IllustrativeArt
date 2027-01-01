"""Check for lost solid faces in ordinary block-model JSON against a pinned mod archive."""
from argparse import ArgumentParser
from collections import Counter
from functools import lru_cache
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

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

    @lru_cache(None)
    def resolve(model):
        data = models[model]
        parent = data.get('parent')
        textures, elements = resolve(parent) if parent in models else ({}, [])
        return {**textures, **data.get('textures', {})}, data.get('elements', elements)

    def alpha(f):
        with Image.open(f) as source:
            return source.convert('RGBA').getchannel('A')

    @lru_cache(None)
    def images(texture):
        name = prefix + 'textures/' + texture + '.png'
        return (alpha(BytesIO(archive.read(name))), *(alpha(base / name) for base in rendered))

    def opaque(image, box):
        x, y, w, h = box
        area = (round(x * image.width / 16), round(y * image.height / 16),
                round(w * image.width / 16), round(h * image.height / 16))
        if area[0] >= area[2] or area[1] >= area[3]:
            return False
        return image.crop(area).getextrema()[0] >= 128

    used, failed = set(), []
    counts = Counter()
    for name in models:
        textures, elements = resolve(name)
        for element in elements:
            for face in element.get('faces', {}).values():
                texture = face.get('texture', '')
                visited = set()
                while texture.startswith('#'):
                    if texture in visited:
                        raise ValueError('Cyclic texture reference in ' + name)
                    visited.add(texture)
                    texture = textures.get(texture[1:], '')
                if not texture.startswith(ns + ':block/') or 'uv' not in face:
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
    with ZipFile(args.jar) as jar:
        raise SystemExit(int(bool(inspect(args.namespace, jar, args.assets_parent))))
