"""Validate Refurbished Furniture UVs and state regions against the pinned 1.0.22 archive."""
from argparse import ArgumentParser
from collections import Counter, defaultdict
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parents[2]
JAR = 'refurbished_furniture-neoforge-1.21.1-1.0.22.jar'
NS = 'refurbished_furniture'
ASSETS = 'assets/' + NS + '/'
TEXTURES = ASSETS + 'textures/'
PREFIX = NS + ':block/'


def require(condition, message):
    if not condition:
        raise ValueError(message)


def references(entry):
    if isinstance(entry, dict):
        for key, value in entry.items():
            if key == 'model':
                yield value
            else:
                yield from references(value)
    elif isinstance(entry, list):
        for element in entry:
            yield from references(element)


def inventory(archive, sizes):
    def documents(folder):
        prefix = ASSETS + folder + '/'
        return {p[len(prefix):-5]: json.loads(archive.read(p))
                for p in archive.namelist() if p.startswith(prefix) and p.endswith('.json')}

    states = documents('blockstates')
    blocks = documents('models/block')
    extra = documents('models/extra')
    refs = list(references(states))
    require((len(states), len(blocks), len(extra), len(refs)) == (449, 2129, 24, 5277), 'State inventory')
    require(all(r.startswith(PREFIX) and r[len(PREFIX):] in blocks for r in refs), 'Missing model')
    uv = defaultdict(set)
    bound = set()
    count = 0

    def read(model):
        parent = model.get('parent', '')
        base, parts = read(blocks[parent[len(PREFIX):]]) if parent.startswith(PREFIX) else ({}, [])
        return base | model.get('textures', {}), model.get('elements', model.get('components', parts))

    for model in [*blocks.values(), *extra.values()]:
        textures, elements = read(model)

        def resolve(name):
            while name.startswith('#'):
                name = textures.get(name[1:], '')
            return name.split(':')[1] if name.startswith(PREFIX) else None

        bound.update(filter(None, map(resolve, textures.values())))
        for element in elements:
            for face in element.get('faces', {}).values():
                key = resolve(face['texture'])
                if not key:
                    continue
                count += 1
                x, y, u, v = [round(value * sizes[key][i % 2] / 16, 3) for i, value in enumerate(face['uv'])]
                uv[key].add((min(x, u), min(y, v), max(x, u), max(y, v)))
    particles = {key for key in sizes if key.endswith('_particle')}
    require(count == 46422 and len(uv) == 442 and sum(map(len, uv.values())) == 14991, 'UV inventory')
    require(set(uv) | particles == bound == set(sizes) - {'block/plate'}, 'Texture binding')
    return uv


def apertures(key):
    if key.endswith('_microwave'):
        yield 16, 11, 6, 5
    elif key.endswith('_stove'):
        yield 35, 5, 10, 5
        yield 35, 18, 10, 5
    elif key.endswith('_storage_jar'):
        for i in range(4):
            yield 1 + 8 * i, 1, 6, 7
    elif key.endswith('_lattice_fence'):
        yield 16, 1, 12, 8
    elif key.endswith('_lattice_fence_gate'):
        yield 0, 17, 10, 10


def state_regions(key):
    if key.endswith('_lamp'):
        yield [(10, 18, 4, 9), (14, 18, 4, 9)]
    if key.endswith('_ceiling_light'):
        yield [(0, 0, 6, 6), (6, 6, 6, 6)]
    if key.endswith('_ceiling_fan'):
        yield [(22, 11, 5, 5), (27, 11, 5, 5)]
    if key.endswith('_lightswitch') or key == 'block/doorbell':
        yield [(6, 0, 6, 8), (10, 8, 6, 8)]
    if key.endswith('_range_hood'):
        yield [(0, 1, 16, 4), (16, 20, 16, 4)]
    if key.endswith('_fridge'):
        yield [(0, 0, 16, 16), (0, 16, 16, 16)]
        yield [(0, 32, 16, 16), (32, 0, 16, 16)]
    if key.endswith('_storage_cabinet'):
        x = 40 if '_kitchen_' in key else 44
        yield [(x, 0, 16, 16), (0, 32, 16, 16), (0, 16, 16, 16)]
    if key.endswith('_electricity_generator'):
        yield [(32, 24, 4, 4), (32, 28, 4, 4)]
    if key == 'block/electric_node':
        yield [(8 * i, 0, 8, 8) for i in range(4)]
    if key == 'block/television':
        yield [(12, 0, 12, 12), (46, 0, 12, 12)]
    if key == 'block/frying_pan':
        yield [(11, 3, 9, 9), (20, 7, 9, 9)]


OVERLAYS = {'misc/electricity_nodes', 'misc/powerable_area', 'misc/unpowerable_area'}


def overlays(folder, archive, scale):
    root = folder / 'png' / str(scale) / TEXTURES
    digest = sha256()
    for key in sorted(OVERLAYS):
        name = key + '.png'
        data = (root / name).read_bytes()
        digest.update(name.encode() + b'\0' + sha256(data).digest())
        original = Image.open(BytesIO(archive.read(TEXTURES + name))).convert('RGBA')
        image = Image.open(BytesIO(data)).convert('RGBA')
        alpha = original.getchannel('A').resize(image.size, Image.Resampling.NEAREST)
        require(alpha.tobytes() == image.getchannel('A').tobytes(), key + ' opacity')
        if key == 'misc/electricity_nodes':
            require(image.size == (scale * 2,) * 2, key + ' dimensions')
            model = Image.open(root / 'block/electric_node.png').convert('RGBA')
            row = (0, 0, image.width, scale // 2)
            require(image.crop(row).tobytes() == model.crop(row).tobytes(), 'Node UV mismatch')
            field = image.crop((0, scale // 2, image.width, image.height))
            require(field.getextrema() == ((255, 255),) * 4, 'Vertex tint field')
        else:
            require(image.size == (scale, scale), key + ' size')
            top = image.crop((0, 0, scale, scale // 2))
            lower = image.crop((0, scale // 2, scale, scale))
            require(top.tobytes() == lower.tobytes(), key + ' vertical repeat')
            left = image.crop((0, 0, 1, scale))
            right = image.crop((scale - 1, 0, scale, scale))
            require(left.tobytes() == right.tobytes(), key + ' horizontal repeat')
    print(scale, 'link overlays', digest.hexdigest())


def inspect(folder, archive, scale, sizes, uv):
    counts = Counter()
    seen = set()
    digest = sha256()
    unit = scale // 16

    def bounds(x, y, w, h):
        return x * unit, y * unit, (x + w) * unit, (y + h) * unit

    for key in sorted(sizes):
        name = key + '.png'
        data = (folder / 'png' / str(scale) / TEXTURES / name).read_bytes()
        digest.update(name.encode() + b'\0' + sha256(data).digest())
        original = Image.open(BytesIO(archive.read(TEXTURES + name))).convert('RGBA')
        image = Image.open(BytesIO(data)).convert('RGBA')
        seen.add(sha256(image.tobytes()).digest())
        require(image.size == tuple(unit * n for n in original.size), key + ' scale')
        actual = image.getchannel('A')
        target = original.getchannel('A').resize(image.size, Image.Resampling.NEAREST)
        delta = ImageChops.difference(target, actual)
        for rect in apertures(key):
            area = bounds(*rect)
            cut = actual.crop(area)
            lo, hi = cut.getextrema()
            coverage = cut.histogram()[255] / (cut.width * cut.height)
            require(lo == 0 and hi == 255 and .01 < coverage < .91, key + ' aperture')
            delta.paste(0, area)
            counts['apertures'] += 1
        require(not delta.getbbox(), key + ' unexpected opacity')
        counts['masks'] += 1
        for a, b, c, d in uv.get(key, ()):
            if a == c or b == d:
                require(key.endswith('_lattice_fence'), key + ' zero UV')
                counts['degenerate'] += 1
                continue
            if c > original.width or d > original.height:
                require(key.endswith('_trampoline') and a == 32 and c == 35 and b in (20, 23), key + ' overflow')
                counts['outside'] += 1
                continue
            area = tuple(round(unit * n) for n in (a, b, c, d))
            require(actual.crop(area).getbbox(), f'{key} lost face {area}')
            counts['regions'] += 1
        for group in state_regions(key):
            require(len({image.crop(bounds(*r)).tobytes() for r in group}) == len(group), key + ' repeated state')
            counts['state groups'] += 1
        if key.endswith('_table'):
            centres = [image.crop(bounds(x, y, 16, 16)) for x, y in [
                (1, 1), (1, 19), (1, 35), (19, 1), (35, 1), (19, 17), (35, 17), (19, 35),
                (35, 35), (52, 1), (52, 19), (52, 35), (69, 0), (86, 0), (69, 16), (68, 32)]]
            for top in centres:
                delta = ImageChops.difference(centres[0].convert('RGB'), top.convert('RGB'))
                require(max(hi for _, hi in delta.getextrema()) <= 2, key + ' mismatched centre')
                counts['table centres'] += 1
    require(len(seen) == len(sizes), 'Repeated drawings')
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
    meta = {r['key']: r.get('mcmeta') for r in catalog if r['ns'] == NS and r['key'].startswith('block/')}
    require({r['key'] for r in catalog if r['ns'] == NS and r['key'].startswith('misc/')} == OVERLAYS,
            'Electric overlay inventory changed')
    with ZipFile(jar) as archive:
        sizes = {p[len(TEXTURES):-4]: Image.open(BytesIO(archive.read(p))).size
                 for p in archive.namelist() if p.startswith(TEXTURES + 'block/') and p.endswith('.png')}
        require(set(sizes) == set(meta) and len(meta) == 472 and not any(meta.values()), 'Sprite inventory changed')
        regions = inventory(archive, sizes)
        for resolution in (128, 64):
            inspect(args.folder, archive, resolution, sizes, regions)
            overlays(args.folder, archive, resolution)
