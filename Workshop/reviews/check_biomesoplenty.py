"""Check the two Biomes O' Plenty exports against the pinned game assets and their animation timelines."""
from argparse import ArgumentParser
from collections import defaultdict
from contextlib import ExitStack
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops, ImageStat

ROOT = Path(__file__).resolve().parents[2]
NS = 'biomesoplenty'
BASE = 'assets/' + NS + '/'
PREFIX = BASE + 'textures/'
TRACK = NS + ':block/track/'
JARS = {
    NS: 'BiomesOPlenty-neoforge-1.21.1-21.1.0.14.jar',
    'railways': 'railways-0.2.1+neoforge-mc1.21.1.jar',
    'create': 'create-1.21.1-6.0.10.jar'
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def materials(model, archive):
    if 'elements' in model:
        for element in model['elements']:
            for face in element['faces'].values():
                if 'uv' in face:
                    yield face['texture'][1:], face['uv']
        return
    # NeoForge OBJ references MTL maps by material name. Map the fractional coordinates to model units.
    path = 'assets/' + model['model'].replace(':', '/')
    shading = {}
    coordinates = []
    for line in archive.read(path).decode().splitlines():
        if line.startswith('mtllib '):
            filename = path.rsplit('/', 1)[0] + '/' + line.split()[1]
            for row in archive.read(filename).decode().splitlines():
                if row.startswith('newmtl '):
                    name = row.split()[1]
                if row.startswith('map_Kd '):
                    shading[name] = row.split()[-1].lstrip('#')
        elif line.startswith('vt '):
            u, v = map(float, line.split()[1:3])
            coordinates.append((16 * u, 16 * (1 - v if model.get('flip_v') else v)))
        elif line.startswith('usemtl '):
            material = line.split()[1]
        elif line.startswith('f '):
            vertices = [coordinates[int(token.split('/')[1]) - 1] for token in line.split()[1:]]
            x, y = zip(*vertices)
            yield shading[material], (min(x), min(y), max(x), max(y))


def inspect_models(archives, keys):
    bop, rail = archives[NS], archives['railways']
    states = [json.loads(bop.read(p)) for p in bop.namelist() if p.startswith(BASE + 'blockstates/') and
              p.endswith('.json')]
    models = {p[len(BASE + 'models/'):-5]: json.loads(bop.read(p)) for p in bop.namelist()
              if p.startswith(BASE + 'models/block/') and p.endswith('.json')}
    references = {v.split(':')[1] for m in models.values() for v in m.get('textures', {}).values()
                  if v.startswith(NS + ':block/')}
    liquids = {'block/' + liquid + ending for liquid in ['liquid_null', 'blood'] for ending in ['_flow', '_underwater']}
    require(keys - references - liquids == {k for k in keys if k.startswith('block/track/')}, 'Unknown references')
    require(models['block/rainbow_birch_leaves']['textures']['all'] == 'minecraft:block/birch_leaves', 'Birch tint')
    require(len(states) == 429 and len(models) == 784, 'BOP model census changed')
    regions, cache = defaultdict(set), {}
    count = 0
    for path in rail.namelist():
        if not path.startswith('assets/railways/models/') or not path.endswith('.json'):
            continue
        raw = rail.read(path)
        if TRACK.encode() not in raw:
            continue
        model = json.loads(raw)
        count += 1
        parent = model['parent']
        if parent not in cache:
            namespace, key = parent.split(':')
            archive = archives[namespace]
            doc = json.loads(archive.read('assets/' + namespace + '/models/' + key + '.json'))
            cache[parent] = list(materials(doc, archive))
        for slot, (u, v, s, t) in cache[parent]:
            texture = model['textures'].get(slot, '')
            if texture.startswith(TRACK):
                require(texture.split(':')[1] in keys, texture)
                rect = tuple(round(n * 2, 3) for n in (min(u, s), min(v, t), max(u, s), max(v, t)))
                regions[texture.split(':')[1]].add(rect)
    require(len(cache) == 45 and count == 450, 'Track compatibility census changed')
    print(len(states), 'blockstates,', len(models), 'models,', count, 'rail models,', len(cache), 'track parents')
    return regions


def compare_mask(first, second, message):
    require(first.getchannel('A').tobytes() == second.getchannel('A').tobytes(), message)


def check_rotations(image, name):
    rows = []
    for _ in range(4):
        rows.append(image.crop((0, 0, image.width, 1)).convert('RGB'))
        image = image.transpose(Image.Transpose.ROTATE_90)
    for x in rows:
        for y in rows:
            difference = ImageChops.difference(x, y.transpose(Image.Transpose.FLIP_LEFT_RIGHT))
            require(max(ImageStat.Stat(difference).mean) <= 5, 'Rotated edge discontinuity ' + name)


def proofs(folder, read, size):
    if not folder:
        return
    folder.mkdir(exist_ok=True, parents=True)
    canvas = Image.new('RGBA', (10 * size, 10 * size), '#595f62')
    for i, key in enumerate(('barley', 'cattail', 'blue_hydrangea', 'tall_lavender', 'goldenrod',
                             'brimstone_cluster', 'sea_oats', 'reed', 'icy_iris', 'eyebulb')):
        for j, half in enumerate(('_top', '_bottom')):
            canvas.alpha_composite(read(key + half).crop((0, 0, size, size)), (i * size, j * size))
    for i, key in enumerate(('orange_sand', 'white_sand', 'brimstone', 'dried_salt', 'mossy_black_sand_top',
                             'fir_log', 'pine_planks', 'origin_grass_block_top', 'thermal_calcite', 'huge_lily_pad')):
        for j in range(4):
            if i < 9:
                image = read(key)
                if i < 5:
                    image = image.rotate(j * 90)
            else:
                image = read(key + ('_north', '_south')[j // 2] + ('_west', '_east')[j % 2])
            x, y = (i % 5 * 2 + j % 2) * size, (2 + i // 5 * 2 + j // 2) * size
            canvas.alpha_composite(image, (x, y))
    for i, species in enumerate(('dead', 'fir', 'mahogany', 'umbran', 'magic', 'jacaranda',
                                 'willow', 'redwood', 'palm', 'empyreal')):
        for j, half in enumerate(('_door_top', '_door_bottom')):
            canvas.alpha_composite(read(species + half), (i * size, (6 + j) * size))
    # Composite the biome-tinted foreground with its untinted overlay using a sample foliage tint.
    for i, name in enumerate(('pine_leaves', 'flowering_oak_leaves', 'willow_leaves_mossy', 'mossy_black_sand')):
        overlay = read(name + ('_side' if i == 3 else '_overlay'))
        tint = Image.new('RGBA', overlay.size, '#90bf64')
        ground = read(name)
        if i == 3:
            overlay = ImageChops.multiply(overlay, tint)
        else:
            ground = ImageChops.multiply(ground, tint)
        for j in range(4):
            pos = ((2 * i + j % 2) * size, (8 + j // 2) * size)
            canvas.alpha_composite(ground, pos)
            canvas.alpha_composite(overlay, pos)
    for i, name in enumerate(('high_grass', 'high_grass_plant', 'spanish_moss_plant', 'spanish_moss')):
        canvas.alpha_composite(read(name), ((8 + i // 2) * size, (8 + i % 2) * size))
    canvas.save(folder / ('bop-' + str(size) + '.png'))


def tracks(archives, folder, size, evidence):
    """Composite upward JSON faces at their model coordinates, with reversed UVs and rotations."""
    if not evidence:
        return
    factor = size / 16
    canvas = Image.new('RGBA', (size * 10, size * 3), '#595f62')
    for row, part in enumerate(['x_ortho', 'cross_ortho', 'teleport']):
        suffix = '/fir/' + part + '.json'
        prefix = 'assets/railways/models/block/track/compat/biomesoplenty'
        doc = json.loads(archives['railways'].read(prefix + suffix))
        parent = 'assets/create/models/' + doc['parent'].split(':')[1] + '.json'
        geometry = json.loads(archives['create'].read(parent))
        for element in sorted(geometry['elements'], key=lambda e: e['to'][1]):
            face = element['faces'].get('up')
            if not face:
                continue
            key = doc['textures'][face['texture'][1:]].split(':')[1]
            with Image.open(folder / 'png' / str(size) / PREFIX / (key + '.png')) as sprite:
                u, v, s, t = (round(n * sprite.width / 16) for n in face['uv'])
                front = sprite.convert('RGBA').crop((min(u, s), min(v, t), max(u, s), max(v, t)))
            if u > s:
                front = front.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
            if v > t:
                front = front.transpose(Image.Transpose.FLIP_TOP_BOTTOM)
            front = front.rotate(-face.get('rotation', 0), expand=True)
            left, _, top = element['from']
            right, _, bottom = element['to']
            x = round((left + 16) * factor)
            y = round((top + 16) * factor)
            width = round((right + 16) * factor) - x
            height = round((bottom + 16) * factor) - y
            image = front.resize((width, height), Image.Resampling.NEAREST)
            if row == 0:
                for repeat in range(4):
                    canvas.alpha_composite(image, (x + (repeat - 1) * size, y))
            else:
                canvas.alpha_composite(image, (x + (1 + row * 3) * size, y))
    canvas.save(evidence / ('tracks-' + str(size) + '.png'))


def inspect(folder, sources, regions, size, evidence):
    catalog = {item['key']: item for item in json.loads((folder / 'catalog.json').read_text())
               if item['ns'] == NS and item['key'].startswith('block/') and not item.get('skip')}
    require(catalog.keys() == sources.keys(), 'Selected paths differ from pinned BOP and compatibility files')
    path = folder / 'png' / str(size) / PREFIX
    digest = sha256()
    animations = frame_count = track_rects = 0

    def read(name):
        with Image.open(path / ('block/' + name + '.png')) as sprite:
            return sprite.convert('RGBA')

    for key, source in sorted(sources.items()):
        raw = (path / (key + '.png')).read_bytes()
        image = Image.open(BytesIO(raw)).convert('RGBA')
        meta = catalog[key].get('mcmeta')
        digest.update(key.encode() + b'\0' + sha256(raw).digest() + json.dumps(meta, sort_keys=True).encode())
        png = PREFIX + key + '.png'
        original = Image.open(BytesIO(source.read(png))).convert('RGBA')
        require(image.size == tuple(value * size // 16 for value in original.size), 'Wrong UV scale ' + key)
        expected = json.loads(source.read(png + '.mcmeta')) if png + '.mcmeta' in source.namelist() else None
        require(meta == expected, 'Timeline differs from source ' + key)
        if meta:
            animations += 1
            count = image.height // image.width
            frame_count += count
            animation = meta['animation']
            require(all(i < count for i in animation.get('frames', range(count))), 'Invalid frame ' + key)
            frames = [image.crop((0, y, image.width, y + image.width)) for y in range(0, image.height, image.width)]
            require(all(f.getbbox() for f in frames) and len({f.tobytes() for f in frames}) > 1, 'Animation ' + key)
        alpha = image.getchannel('A')
        require(alpha.getextrema() == original.getchannel('A').getextrema(), 'Alpha range ' + key)
        if key.startswith(('block/magic_door_', 'block/magic_trapdoor')):
            require({102, 163}.issubset(set(alpha.tobytes())), 'Missing tinted glazing ' + key)
        if 'null' in key:
            nearest = image.resize(original.size, Image.Resampling.NEAREST)
            compare_mask(original, nearest, key)
            diff = ImageChops.difference(nearest.convert('RGB'), original.convert('RGB'))
            diff.putalpha(original.getchannel('A'))
            black = Image.new('RGBA', diff.size, 'black')
            require(not Image.alpha_composite(black, diff).convert('RGB').getbbox(), 'Checker phase ' + key)
        if key[6:] in ['orange_sand', 'white_sand', 'black_sand', 'brimstone', 'dried_salt', 'mossy_black_sand_top']:
            check_rotations(image, key)
        if ((key.endswith('_stem') and key != 'block/waterlily_stem') or
                key in ['block/barnacles', 'block/brimstone_fumarole']):
            compare_mask(original.resize(image.size, Image.Resampling.NEAREST), image, 'UV island mismatch ' + key)
        if key in regions:
            reduced = alpha.resize(original.size, Image.Resampling.NEAREST)
            reduced = reduced.point(lambda value: 255 if value >= 128 else 0)
            expected = original.getchannel('A').point(lambda value: 255 if value >= 128 else 0)
            delta = ImageChops.difference(expected, reduced)
            for rect in regions[key]:
                rect = tuple(round(n) for n in rect)
                require(not delta.crop(rect).getbbox(), 'Track UV mismatch ' + key + ' ' + str(rect))
                track_rects += 1
    for base, head in [('high_grass_plant', 'high_grass'), ('spanish_moss', 'spanish_moss_plant'),
                       ('lumaloop_plant', 'lumaloop'), ('glowworm_silk', 'glowworm_silk_strand'),
                       ('flesh_tendons_alt', 'flesh_tendons_strand')]:
        bottom = read(base).crop((0, 0, size, 1)).getchannel('A')
        top = read(head).crop((0, size - 1, size, size)).getchannel('A')
        require(ImageStat.Stat(ImageChops.difference(bottom, top)).mean[0] < 5, 'Broken join ' + base)
    for stem in ['clover', 'wildflower', 'white_petals']:
        image = read(stem)
        for x in [0, size // 2]:
            for y in [0, size // 2]:
                require(image.crop((x, y, x + size // 2, y + size // 2)).getbbox(), 'Empty flowerbed ' + stem)
    print(size, len(catalog), 'sprites,', animations, 'animations,', frame_count, 'frames,',
          track_rects, 'track regions,', digest.hexdigest())
    proofs(evidence, read, size)


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('jars', type=Path)
    parser.add_argument('--evidence', type=Path)
    args = parser.parse_args()
    pins = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public']
    with ExitStack() as stack:
        archives = {}
        for ns, filename in JARS.items():
            jar = args.jars / filename
            require(sha256(jar.read_bytes()).hexdigest() == pins[filename][0], 'Unverified ' + filename)
            archives[ns] = stack.enter_context(ZipFile(jar))
        sources = {path[len(PREFIX):-4]: jar for jar in archives.values() for path in jar.namelist()
                   if path.startswith(PREFIX + 'block/') and path.endswith('.png')}
        regions = inspect_models(archives, set(sources))
        for resolution in [128, 64]:
            inspect(args.folder, sources, regions, resolution, args.evidence)
            tracks(archives, args.folder, resolution, args.evidence)
