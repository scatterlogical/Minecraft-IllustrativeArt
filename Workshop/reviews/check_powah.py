"""Check Powah 6.2.10 placement, texture layers, playback and cable direction at both resolutions."""
from argparse import ArgumentParser
from collections import Counter, defaultdict
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parents[2]
JAR = 'Powah-6.2.10.jar'
PREFIX = 'assets/powah/'
TEXTURES = PREFIX + 'textures/'
MODEL = 'model/tile/'


def require(condition, message):
    if not condition:
        raise ValueError(message)


def slots(archive, keys):
    prefix = PREFIX + 'models/block/'
    models = {p[len(prefix):-5]: json.loads(archive.read(p))
              for p in archive.namelist() if p.startswith(prefix) and p.endswith('.json')}
    uv = defaultdict(set)
    bound = set()

    def read(model):
        parent = model.get('parent', '')
        base, parts = read(models[parent[12:]]) if parent.startswith('powah:block/') else ({}, [])
        return base | model.get('textures', {}), model.get('elements', parts)

    for model in models.values():
        textures, elements = read(model)

        def resolve(name):
            while name.startswith('#'):
                name = textures.get(name[1:], '')
            return name.split(':')[1] if name.startswith('powah:block/') else None

        bound.update(filter(None, map(resolve, textures.values())))
        for element in elements:
            for face in element.get('faces', {}).values():
                key = resolve(face['texture'])
                if key:
                    x, y, u, v = face['uv']
                    uv[key].add(tuple(round(i, 3) for i in (min(x, u), min(y, v), max(x, u), max(y, v))))
    extras = {'energy_cell_core', 'furnator_lit', 'ender_cell_core', 'player_transmitter_wall',
              'raw_uraninite_block', 'energizing_orb_glass', 'player_transmitter', 'thermo_generator_starter_heater'}
    require({k for k in keys if k.startswith('block/')} == bound | {'block/' + k for k in extras}, 'Model bindings')
    require(len(models) == 144 and len(bound) == 99 and len(uv) == 84, 'Model inventory')
    return uv


def dimensions(key, original, scale):
    if key.startswith(MODEL):
        # CableModel has four source pixels per declared unit. Other layers have one.
        ratio = 4 if 'cable_' in key else 1
        return tuple(n * scale // (16 * ratio) for n in original.size)
    return scale, original.height * scale // original.width


def coverage(key, original, drawn):
    source = original.getchannel('A')
    actual = drawn.getchannel('A')
    if key.startswith('block/energy_cable_') or key in ('block/player_transmitter', 'block/player_transmitter_wall'):
        # The source has sub-threshold residue outside model UVs. Keep all actual islands.
        source = source.point(lambda n: n if n >= 128 else 0)
    expected = source.resize(actual.size, Image.Resampling.NEAREST)
    if key == 'block/energizing_orb_glass':
        require(ImageChops.difference(expected, actual).getextrema()[1] <= 16, 'Glass rim opacity')
        expected = expected.point(lambda n: 255 if n else 0)
        actual = actual.point(lambda n: 255 if n else 0)
    require(actual.tobytes() == expected.tobytes(), key + ' changed mask')


def leads():
    # Four long faces per terminal from CableModel.createDefinition, in 64 by 32 layer units.
    for y in (0, 10):
        for x in (6, 9):
            yield x, y, 3, 6
        for x in (0, 9):
            yield x, y + 6, 6, 3
        for x in (38, 41, 44, 47):
            yield x, y + 3, 3, 6
    for y in (0, 7):
        for x in (22, 28):
            yield x, y, 6, 3
        for x in (22, 31):
            yield x, y + 3, 6, 3


def cable_sides(all_modes, selected):
    difference = ImageChops.difference(all_modes.convert('RGB'), selected.convert('RGB'))
    step = difference.width // 64
    for x, y, w, h in leads():
        region = difference.crop((x * step, y * step, (x + w) * step, (y + h) * step))
        bounds = region.getbbox()
        require(bounds, f'No arrow change at {x}, {y}')
        yield sum(bounds[0::2]) < w * step if w > h else sum(bounds[1::2]) < h * step


def playback(key, drawn, animation):
    w = drawn.width
    cells = [drawn.crop((0, y, w, y + w)) for y in range(0, drawn.height, w)]
    played = set(animation.get('frames', range(len(cells))))
    require(played == set(range(len(cells))), key + ' missing frames')
    require(len(cells) == len({im.tobytes() for im in cells}), key + ' repeated cells')
    for cell in cells[1:]:
        delta = ImageChops.difference(cell.convert('RGB'), cells[0].convert('RGB'))
        if 'ender_cell' in key:
            require(not delta.crop((w // 4, w // 4, 3 * w // 4, 3 * w // 4)).getbbox(), key + ' moving centre')
        if key == 'block/furnator_lit':
            x, y, u, v = (i * 16 / w for i in delta.getbbox())
            require(x >= 3 and y >= 7 and u <= 13 and v <= 15, key + ' spill')
    return len(cells)


def inspect(folder, archive, meta, scale, uv):
    base = folder / 'png' / str(scale) / TEXTURES
    counts = Counter()
    seen = set()
    digest = sha256()

    def source(key):
        return Image.open(BytesIO(archive.read(TEXTURES + key + '.png'))).convert('RGBA')

    for key in sorted(meta):
        name = key + '.png'
        original = source(key)
        data = (base / name).read_bytes()
        digest.update(name.encode() + b'\0' + sha256(data).digest())
        drawn = Image.open(BytesIO(data)).convert('RGBA')
        seen.add(sha256(drawn.tobytes()).digest())
        require(drawn.size == dimensions(key, original, scale), key + ' dimensions')
        coverage(key, original, drawn)
        counts['masks'] += 1
        for region in uv.get(key, ()):
            crop = drawn.crop([round(i * scale / 16) for i in region]).getchannel('A')
            expected = (0, 255) if key == 'block/magmator_top' and region == (0, 0, 16, 16) else (255, 255)
            require(crop.getextrema() == expected, f'{key} empty UV at {region}')
            counts['UV rectangles'] += 1
        sidecar = TEXTURES + name + '.mcmeta'
        expected = json.loads(archive.read(sidecar)) if sidecar in archive.namelist() else None
        require(meta[key] == expected, key + ' metadata')
        if expected and 'animation' in expected:
            counts['frames'] += playback(key, drawn, expected['animation'])
            counts['animations'] += 1
        if key.startswith(MODEL + 'energy_cable_') and not key.endswith('_all'):
            both = key.rsplit('_', 1)[0] + '_all'
            left = list(cable_sides(source(both), original))
            right = list(cable_sides(Image.open(base / (both + '.png')), drawn))
            require(left == right, key + ' reversed arrows')
            counts['arrow positions'] += len(right)
        if key.startswith(MODEL + 'reactor_') and 'reactor_block_' not in key:
            body = Image.open(base / (MODEL + 'reactor.png')).convert('RGBA')
            composite = Image.alpha_composite(body, drawn)
            delta = ImageChops.difference(body.convert('RGB'), composite.convert('RGB'))
            for i in range(4):
                bounds = (3 * i * scale, 3 * scale, 3 * (i + 1) * scale, 7 * scale)
                require(delta.crop(bounds).getbbox(), f'{key} lost layer on side {i}')
                counts['reactor sides'] += 1
    require(len(seen) == len(meta), 'Duplicate drawings')
    require(counts == {'masks': 146, 'UV rectangles': 1501, 'frames': 34, 'animations': 9,
                       'arrow positions': 336, 'reactor sides': 32}, str(counts))
    print(scale, dict(counts), digest.hexdigest())


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('jars', type=Path)
    args = parser.parse_args()
    jar = args.jars / JAR
    pins = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public']
    require(sha256(jar.read_bytes()).hexdigest() == pins[JAR][0], 'Check pinned source')
    catalog = json.loads((args.folder / 'catalog.json').read_text())
    meta = {r['key']: r.get('mcmeta') for r in catalog if r['ns'] == 'powah' and r['key'].startswith(('block/', MODEL))}
    with ZipFile(jar) as archive:
        names = {p[len(TEXTURES):-4] for p in archive.namelist()
                 if p.startswith((TEXTURES + 'block/', TEXTURES + MODEL)) and p.endswith('.png')}
        require(names == set(meta) and len(meta) == 146, 'Sprite inventory changed')
        uv = slots(archive, meta)
        for resolution in (128, 64):
            inspect(args.folder, archive, meta, resolution, uv)
