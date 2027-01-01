"""Check Excessive Utilities sprites, Athena roles, model UVs, animation strips and changing elements."""
from argparse import ArgumentParser
from collections import Counter, defaultdict
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops, ImageStat

ROOT = Path(__file__).resolve().parents[2]
NS = 'excessive_utilities'
JAR = 'excessive-utilities-1.21.1-1.11.0-build.69.jar'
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


def check_inventory(archive, native, keys):
    art = set(keys) | set(native)
    base = PREFIX + 'textures/'
    files = {p[len(base):-4] for p in archive.namelist() if p.startswith(base + 'block/') and p.endswith('.png')}
    require(files == art, 'Stock path set changed')
    for key in native:
        blank = Image.open(BytesIO(archive.read(base + key + '.png'))).convert('RGBA')
        require(not blank.getchannel('A').getbbox(), key + ' has content')
    states = documents(archive, 'blockstates')
    connected = {name: state['ctm_textures'] for name, state in states.items()
                 if state.get('athena:loader') == 'athena:ctm'}
    missing = set()
    for name, roles in connected.items():
        require(set(roles) == {'particle', 'horizontal', 'vertical', 'center', 'empty'}, name)
        for role, value in roles.items():
            require(value == f'{NS}:block/{name}/{role}', value)
            if value.split(':')[1] not in files:
                missing.add(name)
    # The JAR ships an orphan blockstate with no corresponding model or textures.
    require(missing == {'reinforced_glass'} and len(connected) == 35, 'Review Athena links')
    print(len(states), 'blockstates,', len(connected) - len(missing), 'populated Athena sets')


def crop(image, uv):
    return image.crop(tuple(round(value * image.width / 16) for value in uv))


def check_lantern(image, models):
    lamp = image('block/redstone_lantern/base')
    digits = image('block/redstone_lantern/numbers')
    for x in (2, 13):
        for y in (2, 13):
            require(not crop(lamp, (x, y, x + 1, y + 1)).getchannel('A').getbbox(), 'Covered lantern aperture')
    colours, shapes = set(), set()
    for number in range(16):
        pieces = models['redstone_lantern_' + str(number)]['elements']
        light = crop(lamp, pieces[0]['faces']['up']['uv'])
        colours.add(light.getpixel((light.width // 2, light.height // 2)))
        mask = crop(digits, next(iter(pieces[2]['faces'].values()))['uv']).getchannel('A')
        require(mask.getbbox(), 'Blank lantern number ' + str(number))
        shapes.add(mask.tobytes())
    require(len(colours) == len(shapes) == 16, 'Duplicated lantern reading')


def check_drums(image, archive):
    stripe = image('block/drum/center_colored').getchannel('A')
    for obj in ['drum_large', 'drum_small']:
        lines = archive.read(PREFIX + 'models/block/' + obj + '.obj').decode().splitlines()
        vertices = [line.split()[1:3] for line in lines if line.startswith('vt ')][16:]
        for material in ['iron', 'bedrockium', 'stone', 'creative', 'reinforced', 'demonic']:
            body = 'block/drum/' + material
            wall = image(body + '/center').getchannel('A')
            require(ImageChops.invert(wall).tobytes() == stripe.tobytes(), body + ' tint band overlap or hole')
            lid = image(body + '/top').getchannel('A')
            for u, v in vertices:
                point = int(float(u) * lid.width), int((1 - float(v)) * lid.height)
                require(lid.getpixel(point) == 255, body + ' uncovered lid UV')


def check_state(key, image, keys):
    other = key[:-3] if key.endswith('_on') else key[:-2] + 'off'
    if other not in keys:
        other += "_off"
    idle = image(other).convert('RGB')
    active = image(key).convert('RGB')
    size = idle.width
    for y in range(0, active.height, size):
        diff = ImageChops.difference(idle, active.crop((0, y, size, y + size)))
        require(diff.getbbox(), key + ' idle')
        if key.endswith('/front_on'):
            a, b, c, d = diff.getbbox()
            require(a >= 38 * size / 128 and b >= 75 * size / 128 and c <= 90 * size / 128 and d <= 100 * size / 128,
                    key + ' fire outside aperture')


def inspect(folder, archive, keys, models, slots, size):
    root = folder / 'png' / str(size) / PREFIX / 'textures'

    def image(key):
        return Image.open(root / (key + '.png')).convert('RGBA')

    counts = Counter()
    digest = sha256()
    for key in keys:
        name = key + '.png'
        data = (root / name).read_bytes()
        digest.update(name.encode() + b'\0' + sha256(data).digest())
        source = Image.open(BytesIO(archive.read(PREFIX + 'textures/' + name))).convert('RGBA')
        drawn = Image.open(BytesIO(data)).convert('RGBA')
        original, result = source.getchannel('A'), drawn.getchannel('A')
        require(result.getextrema() == original.getextrema(), key + ' alpha range')
        counts['opaque' if original.getextrema() == (255, 255) else 'masked'] += 1
        frames = source.height // source.width
        require(source.height == frames * source.width and drawn.size == (size, size * frames), key + ' aspect')
        if frames > 1:
            cells = [drawn.crop((0, i * size, size, (i + 1) * size)) for i in range(frames)]
            require(all(c.getchannel('A').getbbox() for c in cells), key + ' blank frame')
            require(len({c.tobytes() for c in cells}) == frames, key + ' repeated frame')
            counts['animations'] += 1
            counts['frames'] += frames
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
        if key.endswith(('/on', '_on')):
            check_state(key, image, keys)
            counts['state pairs'] += 1

    check_lantern(image, models)
    check_drums(image, archive)
    for family, start, count in [('compressed', 1, 16), ('red_orchid', 0, 8), ('ender_lily', 0, 8)]:
        stages = [image(f'block/{family}/{i}').tobytes() for i in range(start, start + count)]
        require(len(set(stages)) == count, 'Duplicate ' + family + ' stage')
    require(counts['animations'] == 33 and counts['frames'] == 179, 'Review animation layout')
    require(counts['UV rectangles'] == 291 and counts['state pairs'] == 44, 'Review model bindings')
    print(size, len(keys), dict(counts), digest.hexdigest())


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('jars', type=Path)
    args = parser.parse_args()
    jar = args.jars / JAR
    pins = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public']
    require(sha256(jar.read_bytes()).hexdigest() == pins[JAR][0], 'Check pinned source')
    native = json.loads((ROOT / 'Packs' / NS / 'pack.json').read_text())['native']
    backlog = json.loads((ROOT / 'Backlog/wave4c.json').read_text())[NS]
    keys = sorted(key for key in backlog if key.startswith('block/') and key not in native)
    with ZipFile(jar) as archive:
        check_inventory(archive, native, keys)
        models = documents(archive, 'models/block')
        slots = model_uvs(models)
        for resolution in (128, 64):
            inspect(args.folder, archive, keys, models, slots, resolution)
