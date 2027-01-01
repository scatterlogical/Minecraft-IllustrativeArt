"""Check Railcraft Reborn sprites, joins, animation strips and model UVs against the pinned JAR."""
from argparse import ArgumentParser
from collections import Counter, defaultdict
from hashlib import sha256
from io import BytesIO
import json
import math
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageStat

ROOT = Path(__file__).resolve().parents[2]
NS = 'railcraft'
JAR = 'railcraft-reborn-1.21.1-1.2.16.jar'
PREFIX = 'assets/' + NS + '/'


def require(condition, message):
    if not condition:
        raise ValueError(message)


def documents(archive, directory):
    prefix = PREFIX + directory + '/'
    return {name[len(prefix):-5]: json.loads(archive.read(name))
            for name in archive.namelist() if name.startswith(prefix) and name.endswith('.json')}


def model_uvs(models):
    def inherit(name):
        if not name.startswith(NS + ':block/'):
            return {}, []
        doc = models[name.split(':block/')[1]]
        textures, elements = inherit(doc.get('parent', ''))
        return textures | doc.get('textures', {}), doc.get('elements') or elements

    islands = defaultdict(set)
    for name in models:
        textures, elements = inherit(NS + ':block/' + name)
        for element in elements:
            x, y, z = element['from']
            u, v, w = element['to']
            implicit = {
                'down': (x, 16 - w, u, 16 - z), 'up': (x, z, u, w),
                'north': (16 - u, 16 - v, 16 - x, 16 - y), 'south': (x, 16 - v, u, 16 - y),
                'west': (z, 16 - v, w, 16 - y), 'east': (16 - w, 16 - v, 16 - z, 16 - y)
            }
            for side, face in element.get('faces', {}).items():
                key = face.get('texture', '')
                while key.startswith('#'):
                    key = textures.get(key[1:], '')
                if not key.startswith(NS + ':block/'):
                    continue
                a, b, c, d = face.get('uv', implicit[side])
                if a != c and b != d:
                    islands[key.split(':')[1]].add((min(a, c), min(b, d), max(a, c), max(b, d)))
    return islands


def crop(image, uv):
    # A 0.5-pixel-wide face can disappear when both bounds are rounded to the nearest stock pixel.
    return image.crop(tuple((math.floor if i < 2 else math.ceil)(value * image.width / 16)
                            for i, value in enumerate(uv)))


def check_track(key, image):
    if '_track_corner' in key:
        edges = 'SE'
    elif '_junction_track' in key:
        edges = 'NSWE'
    elif '_wye_track_west' in key:
        edges = 'NSW'
    elif '_turnout_track' in key or '_wye_track_east' in key:
        edges = 'NSE'
    else:
        edges = 'NS'
    end = image.width - 1
    positions = [26, 102] + ([64] if 'electric' in key else [])
    for offset in positions:
        x = offset * image.width // 128
        joins = {'N': (x, 0), 'S': (x, end), 'W': (0, x), 'E': (end, x)}
        for edge, point in joins.items():
            expected = 255 if edge in edges else 0
            require(image.getpixel(point)[3] == expected, f'{key} {edge} at {offset}')


def check_route(key, idle, active):
    # The model selects a mirrored or rotated sprite. Compare only the two non-common legs.
    end = idle.width - 1
    offset = 26 * idle.width // 128
    points = {'N': (offset, 0), 'S': (offset, end), 'E': (end, offset)}
    if '_wye_track' in key:
        legs = 'NS' if '_east_' in key else 'SN'
    else:
        legs = 'NE' if '_north_' in key else 'SE'
    for leg, brighter, darker in [(legs[0], idle, active), (legs[1], active, idle)]:
        point = points[leg]
        change = sum(brighter.getpixel(point)[:3]) - sum(darker.getpixel(point)[:3])
        require(change > 45, f'{key} incorrectly lit {leg} exit')


def check_battery(key, image):
    top = image(key)
    for label in ('side_a', 'side_b'):
        side = image(key.replace('_top', '_' + label))
        for offset in (40, 88):
            x = offset * top.width // 128
            point = (x, 0) if label == 'side_a' else (0, x)
            error = [abs(a - b) for a, b in zip(top.getpixel(point), side.getpixel((x, 0)))]
            require(max(error) <= 20, f'{key} {label} lead {offset}')


def check_column(key, image):
    rows = [image(key.replace('_center', suffix)) for suffix in ('_top', '_center', '_bottom')]
    w = rows[0].width
    for upper, lower in zip(rows, rows[1:]):
        require(upper.crop((0, w - 1, w, w)).tobytes() == lower.crop((0, 0, w, 1)).tobytes(), key + ' open join')
    require(all(row.getpixel((w // 2, w // 2))[3] == 0 for row in rows), key + ' covered window')


def check_state(key, image):
    if key.endswith(('_powered', '_on', '_burned', '_switched', '_lit')):
        base = key.rsplit('_', 1)[0]
    elif 'force_track_emitter' in key and not 'unpowered' in key:
        base = key.replace('_colored', '_unpowered_colored') if key.endswith('_colored') else key + '_unpowered'
    else:
        return 0
    idle = image(base)
    active = image(key)
    if key.endswith('_switched'):
        check_route(key, idle, active)
    size = active.width
    for y in range(0, active.height, size):
        cell = active.crop((0, y, size, y + size))
        require(idle.tobytes() != cell.tobytes(), key + ' idle frame')
    return 1


def check_animation(archive, key, path, image, metadata):
    name = PREFIX + 'textures/' + key + '.png.mcmeta'
    meta = json.loads(archive.read(name))
    actual = json.loads(path.read_text()) if path.exists() else metadata.get(key)
    require(actual == meta, key + ' playback')
    size = image.width
    count = image.height // size
    frames = meta['animation'].get('frames', range(count))
    require(set(frames) == set(range(count)), key + ' cell count')
    cells = [image.crop((0, y, size, y + size)) for y in range(0, image.height, size)]
    require(all(cell.getchannel('A').getbbox() for cell in cells), key + ' blank frame')
    require(len({cell.tobytes() for cell in cells}) == count, key + ' duplicate frame')
    return count


def inspect(folder, archive, keys, slots, size):
    root = folder / 'png' / str(size) / PREFIX / 'textures'

    def image(key):
        return Image.open(root / (key + '.png')).convert('RGBA')

    catalog = folder / 'catalog.json'
    rows = json.loads(catalog.read_text()) if catalog.exists() else []
    metadata = {row['key']: row.get('mcmeta', {}) for row in rows if row.get('ns') == NS}
    counts = Counter()
    seen = {}
    digest = sha256()
    rails = ('block/iron_', 'block/strap_iron_', 'block/abandoned_', 'block/reinforced_',
             'block/high_speed_', 'block/electric_')
    for key in keys:
        name = key + '.png'
        data = (root / name).read_bytes()
        digest.update(name.encode() + b'\0' + sha256(data).digest())
        source = Image.open(BytesIO(archive.read(PREFIX + 'textures/' + name))).convert('RGBA')
        drawn = Image.open(BytesIO(data)).convert('RGBA')
        fingerprint = sha256(drawn.tobytes()).digest()
        initial_key, reference = seen.setdefault(fingerprint, (key, sha256(source.tobytes()).digest()))
        require(reference == sha256(source.tobytes()).digest(), f'{key} collapsed into {initial_key}')
        original, result = source.getchannel('A'), drawn.getchannel('A')
        require(result.getextrema() == original.getextrema(), key + ' alpha range')
        counts[{(255, 255): 'opaque', (0, 255): 'masked', (191, 191): 'translucent'}[original.getextrema()]] += 1
        require(drawn.size == tuple(value * size // 16 for value in source.size), key + ' dimensions')
        if PREFIX + 'textures/' + name + '.mcmeta' in archive.namelist():
            counts['frames'] += check_animation(archive, key, root / (name + '.mcmeta'), drawn, metadata)
            counts['animations'] += 1
        for uv in slots.get(key, ()):
            before = ImageStat.Stat(crop(original, uv)).mean[0] / 255
            after = ImageStat.Stat(crop(result, uv)).mean[0] / 255
            if before > .9:
                require(after >= .9, f'{key} holes in {uv}')
            elif before > .2:
                require(after >= .1, f'{key} empty {uv}')
            elif before == 0:
                require(after <= .05, f'{key} filled {uv}')
            counts['UV rectangles'] += 1
        counts['state pairs'] += check_state(key, image)
        if ('_track' in key and key.startswith(rails)) or key == 'block/rail_outfitted':
            check_track(key, drawn)
            counts['track bases'] += 1
        if key.endswith('_side_center'):
            check_column(key, image)
            counts['columns'] += 1
        if '_battery_top' in key:
            check_battery(key, image)
            counts['battery sets'] += 1
    require(counts['animations'] == 5 and counts['frames'] == 48, 'Review animation layout')
    require(counts['UV rectangles'] == 553 and counts['state pairs'] == 93, 'Review model bindings')
    require(counts['columns'] == 48 and counts['battery sets'] == 6, 'Review joins')
    require(counts['track bases'] == 83, 'Review track joins')
    print(size, len(keys), len(seen), 'unique', dict(counts), digest.hexdigest())


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('jars', type=Path)
    args = parser.parse_args()
    jar = args.jars / JAR
    pins = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public']
    require(sha256(jar.read_bytes()).hexdigest() == pins[JAR][0], 'Check pinned source')
    backlog = json.loads((ROOT / 'Backlog/wave6b.json').read_text())[NS]
    keys = sorted(key for key in backlog if key.startswith('block/'))
    with ZipFile(jar) as archive:
        base = PREFIX + 'textures/'
        files = {p[len(base):-4] for p in archive.namelist() if p.startswith(base + 'block/') and p.endswith('.png')}
        require(set(keys) == files and len(keys) == 714, 'Stock path set changed')
        models = documents(archive, 'models/block')
        slots = model_uvs(models)
        print(len(documents(archive, 'blockstates')), 'blockstates,', len(models), 'models')
        for resolution in (128, 64):
            inspect(args.folder, archive, keys, slots, resolution)
