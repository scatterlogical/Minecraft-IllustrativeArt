"""Validate DnDecor at both resolutions, including stock CT slots, model islands and scrolling belt repeats."""
from argparse import ArgumentParser
from collections import Counter, defaultdict
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops, ImageStat

ROOT = Path(__file__).resolve().parents[2]
PREFIX = 'assets/dndecor/textures/'
DECOR = 'Design-n-Decor-1.21.1-2.2b.jar'
CREATE = 'create-1.21.1-6.0.10.jar'


def require(condition, message):
    if not condition:
        raise ValueError(message)


def pinned(directory, name):
    file = directory / name
    pins = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public']
    require(sha256(file.read_bytes()).hexdigest() == pins[name][0], 'Check source version for ' + name)
    return ZipFile(file)


def model_uvs(decor, create):
    models = {}
    for ns, archive in [('dndecor', decor), ('create', create)]:
        prefix = f'assets/{ns}/models/'
        for path in archive.namelist():
            if path.startswith(prefix) and path.endswith('.json'):
                models[ns + ':' + path[len(prefix):-5]] = json.loads(archive.read(path))

    def inherit(name):
        if name.startswith('minecraft:') or ':' not in name:
            return {}, []
        doc = models[name]
        textures, elements = inherit(doc.get('parent', ''))
        return textures | doc.get('textures', {}), doc.get('elements') or elements

    islands = defaultdict(set)
    for name in models:
        if not name.startswith('dndecor:'):
            continue
        textures, elements = inherit(name)
        for element in elements:
            for face in element.get('faces', {}).values():
                key = face.get('texture', '')
                while key.startswith('#'):
                    key = textures.get(key[1:], '')
                if not key.startswith('dndecor:block/') or 'uv' not in face:
                    continue
                x, y, u, v = face['uv']
                if x != u and y != v:
                    islands[key[8:]].add((min(x, u), min(y, v), max(x, u), max(y, v)))
    return islands


def sample(mask, uv):
    return mask.crop(tuple(round(coord * mask.size[i % 2] / 16) for i, coord in enumerate(uv)))


def coverage(mask, uv):
    region = sample(mask, uv)
    return ImageStat.Stat(region).mean[0] / 255, region.getpixel((region.width // 2, region.height // 2)) > 128


def occupied(mask, columns):
    w = mask.width // columns
    h = mask.height // columns
    return {y * columns + x for y in range(columns) for x in range(columns)
            if mask.crop((x * w, y * h, x * w + w, y * h + h)).getbbox()}


def check_lamp(image, other, key, size):
    diff = ImageChops.difference(image.convert('RGB'), other.convert('RGB'))
    for x in [0, size // 2]:
        for y in [0, size // 2]:
            rect = (x + 3 * size // 32, y + 3 * size // 32, x + 13 * size // 32, y + 13 * size // 32)
            require(diff.crop(rect).getbbox(), key + ' dark lens')
            diff.paste('black', rect)
    require(not diff.getbbox(), key + ' changed outside the lenses')


def inspect(directory, decor, islands, size):
    root = directory / 'png' / str(size) / PREFIX
    pack = json.loads((ROOT / 'Packs/dndecor/pack.json').read_text())
    backlog = json.loads((ROOT / 'Backlog/wave3c.json').read_text())['dndecor']
    keys = sorted(key for key in backlog if key.startswith('block/') and key not in pack['native'])
    digest = sha256()
    counts = Counter()
    for key in keys:
        name = key + '.png'
        data = (root / name).read_bytes()
        digest.update(name.encode() + b'\0' + sha256(data).digest())
        source = Image.open(BytesIO(decor.read(PREFIX + name))).convert('RGBA')
        image = Image.open(BytesIO(data)).convert('RGBA')
        original, drawn = source.getchannel('A'), image.getchannel('A')
        require(source.width * image.height == source.height * image.width, key + ' stretched')
        require(image.width == size or image.height == size or key.endswith('_connected') or 'container' in key,
                key + ' unexpected scale')
        opaque = original.getextrema()[0] > 244
        require(drawn.getbbox() and drawn.getextrema() == ((255, 255) if opaque else (0, 255)), key + ' alpha')
        counts['opaque' if opaque else 'cutout'] += 1
        for uv in islands.get(key, ()):
            original_mean, original_centre = coverage(original, uv)
            drawn_mean, drawn_centre = coverage(drawn, uv)
            if sample(original, uv).getextrema()[0] >= 128:
                require(sample(drawn, uv).getextrema()[0] >= 128, f'{key} incomplete UV {uv}')
            if original_mean > .92:
                require(drawn_mean >= .91 and (not original_centre or drawn_centre), f'{key} lost UV {uv}')
            elif original_mean > .25:
                require(drawn_mean >= .1, f'{key} empty UV {uv}')
            counts['islands'] += 1
        if key.endswith('_connected') or 'container' in key and not key.endswith('_small'):
            grid = source.height // 16
            require(image.size == (grid * size, grid * size), key + ' sheet size')
            expected = occupied(original, grid)
            if key.endswith('/packed_mud_cut_cap_connected'):
                # Twelve stray pixels in a column. Create never selects this slot.
                expected.remove(7)
            require(expected == occupied(drawn, grid), key + ' wrong slot coverage')
            counts[f'grid{grid}'] += 1
        if key.endswith('_lit'):
            check_lamp(image, Image.open(root / (key[:-4] + '.png')), key, size)
            counts['lamp pairs'] += 1
        if key.endswith('_scroll'):
            period = 3 * size // 4 if 'diagonal' in key else size
            require(image.size == (size, size * 2), key + ' belt size')
            start = image.crop((0, 0, size, 2 * size - period))
            end = image.crop((0, period, size, 2 * size))
            require(start.tobytes() == end.tobytes(), key + ' belt seam')
            counts['belts'] += 1
    require(len(keys) == 2469, 'Review updated path set')
    print(size, len(keys), dict(counts), digest.hexdigest())


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('jars', type=Path)
    args = parser.parse_args()
    with pinned(args.jars, DECOR) as decor, pinned(args.jars, CREATE) as create:
        slots = model_uvs(decor, create)
        for resolution in (128, 64):
            inspect(args.folder, decor, slots, resolution)
