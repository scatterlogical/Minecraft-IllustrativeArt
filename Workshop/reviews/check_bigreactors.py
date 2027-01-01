"""Check Extreme Reactors 2.4.28 assembly, rotor, fuel, glass and animation contracts."""
from argparse import ArgumentParser
from collections import Counter, defaultdict
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parents[2]
NS = 'bigreactors'
JAR = 'ExtremeReactors2-1.21.1-2.4.28.jar'
PREFIX = 'assets/bigreactors/'
TEXTURES = PREFIX + 'textures/'


def require(condition, message):
    if not condition:
        raise ValueError(message)


def model_groups(archive, keys):
    prefix = PREFIX + 'models/block/'
    models = {p[len(prefix):-5]: json.loads(archive.read(p))
              for p in archive.namelist() if p.startswith(prefix) and p.endswith('.json')}
    groups = Counter()
    referenced = set()
    uv = defaultdict(set)

    def resolve(model):
        parent = model.get('parent', '')
        base, elements = resolve(models[parent[18:]]) if parent.startswith('bigreactors:block/') else ({}, [])
        return base | model.get('textures', {}), model.get('elements', elements)

    for name, model in models.items():
        textures, elements = resolve(model)
        if '/glass_c' in name:
            groups['glass'] += 1
        if '/casing_' in name and 'template' not in name:
            groups['casings'] += 1
        for source in textures.values():
            if source.startswith('bigreactors:block/'):
                referenced.add(source.split(':')[1])
        for element in elements:
            for face in element.get('faces', {}).values():
                key = face['texture']
                while key.startswith('#'):
                    key = textures.get(key[1:], '')
                if key.startswith('bigreactors:block/'):
                    uv[key.split(':')[1]].add(tuple(face['uv']))
    missing = {'block/' + f + '/assembledplating' for f in ('fluidizer', 'reprocessor')}
    missing |= {'block/reactor/' + f + '/fuelrod_horizontal' for f in ('basic', 'reinforced')}
    require(set(keys) - referenced == missing, 'Review model bindings')
    require(referenced - set(keys) == {'block/transparent'}, 'Missing sprite')
    require(groups == {'glass': 60, 'casings': 154}, 'Review assembly variants')
    print(len(models), 'models', dict(groups))
    return uv


def check_glass(key, original, drawn):
    number = int(key.split('.')[-1])
    for a in (original, drawn):
        w = a.width
        m = w // 2
        for bit, point in [(1, (m, 0)), (2, (m, w - 1)), (4, (0, m)), (8, (w - 1, m))]:
            require(a.getpixel(point) == (0 if number & bit else 255), f'{key} edge {bit}')
        require(a.getpixel((m, m)) == 0, key + ' filled centre')
        require(all(a.getpixel((x, y)) == 255 for x in (0, w - 1) for y in (0, w - 1)), key + ' lost corner')


def check_timeline(key, drawn, animation):
    size = drawn.width
    cells = [drawn.crop((0, y, size, y + size)) for y in range(0, drawn.height, size)]
    played = {f['index'] if isinstance(f, dict) else f for f in animation['frames']}
    require(played == set(range(len(cells))), key + ' unused or missing cell')
    require(len({cell.tobytes() for cell in cells}) == len(cells), key + ' static cell')
    if 'controller' in key or 'charging' in key:
        for i, cell in enumerate(cells[1:]):
            bbox = ImageChops.difference(cells[0].convert('RGB'), cell.convert('RGB')).getbbox()
            x, y, u, v = [c * 128 / size for c in bbox]
            if 'controller' in key:
                require(x >= 42 and u <= 86 and y >= 89 and v <= 107, key + ' lamp outside bezel')
            else:
                require(x >= 30 and u <= 98 and y >= 79 - i * 17 and v <= 97 - i * 17, key + ' wrong charge bar')
    return len(cells)


def inspect(folder, archive, keys, size, meta, slots):
    base = folder / 'png' / str(size) / TEXTURES
    counts = Counter()
    digest = sha256()
    seen = set()
    for key in keys:
        name = key + '.png'
        source = Image.open(BytesIO(archive.read(TEXTURES + name))).convert('RGBA')
        data = (base / name).read_bytes()
        digest.update(name.encode() + b'\0' + sha256(data).digest())
        drawn = Image.open(BytesIO(data)).convert('RGBA')
        seen.add(sha256(drawn.tobytes()).digest())
        original, result = source.getchannel('A'), drawn.getchannel('A')
        require(drawn.size == (size, size * source.height // source.width), key + ' resolution')
        require(original.getextrema() == result.getextrema(), key + ' alpha')
        if '/glass.' in key:
            check_glass(key, original, result)
            counts['glass'] += 1
        if 'fuelrod_' in key:
            require(original.resize(result.size, Image.Resampling.NEAREST).tobytes() == result.tobytes(),
                    key + ' changed aperture')
            counts['fuel rod masks'] += 1
        for uv in slots.get(key, ()):
            crop = drawn.crop([round(c * size / 16) for c in uv])
            require(crop.getchannel('A').getextrema() == (255, 255), f'{key} hole in {uv}')
            require(any(lo < hi for lo, hi in crop.getextrema()[:3]), f'{key} flat UV {uv}')
            counts['UV rectangles'] += 1
        sidecar = TEXTURES + name + '.mcmeta'
        if sidecar in archive.namelist():
            expected = json.loads(archive.read(sidecar))
            require(meta[key] == expected, key + ' playback')
            counts['frames'] += check_timeline(key, drawn, expected['animation'])
            counts['animations'] += 1
        if key.endswith(('_connected', 'controller_on', 'redstoneport_on')):
            idle = key.rsplit('_', 1)[0]
            if idle not in keys:
                idle += '_disconnected'
            other = Image.open(base / (idle + '.png')).convert('RGB')
            require(ImageChops.difference(drawn.convert('RGB'), other).getbbox(), key + ' unchanged')
            counts['state pairs'] += 1
        if '/fluidport_' in key or '/accessport_' in key or '/powerportfe_' in key:
            def green(image):
                r, g, b, _ = image.getpixel((image.width // 2, image.width // 8))
                return g > r
            require(green(source) == green(drawn), key + ' changed direction colour')
    require(len(seen) == len(keys), 'Duplicate face')
    require(counts == {'glass': 66, 'fuel rod masks': 6, 'UV rectangles': 48, 'frames': 76,
                       'animations': 17, 'state pairs': 44}, str(counts))
    print(size, len(keys), dict(counts), digest.hexdigest())


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('jars', type=Path)
    args = parser.parse_args()
    jar = args.jars / JAR
    pins = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public']
    require(sha256(jar.read_bytes()).hexdigest() == pins[JAR][0], 'Check pinned source')
    catalog = json.loads((args.folder / 'catalog.json').read_text())
    meta = {r['key']: r.get('mcmeta') for r in catalog if r['ns'] == NS and r['key'].startswith('block/')}
    with ZipFile(jar) as archive:
        names = {p[len(TEXTURES):-4] for p in archive.namelist()
                 if p.startswith(TEXTURES + 'block/') and p.endswith('.png')}
        require(names == set(meta) | {'block/transparent'} and len(meta) == 287, 'Sprite inventory changed')
        blank = Image.open(BytesIO(archive.read(TEXTURES + 'block/transparent.png'))).convert('RGBA')
        require(not blank.getchannel('A').getbbox(), 'Native pass no longer blank')
        slots = model_groups(archive, meta)
        for resolution in (128, 64):
            inspect(args.folder, archive, sorted(meta), resolution, meta, slots)
