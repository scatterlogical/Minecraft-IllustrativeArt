"""Check both exported Bits 'n' Bobs archives against the pinned 2.3.5 JAR."""
from argparse import ArgumentParser
from collections import defaultdict
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image

from check_railways import ROOT, mask, require

JAR = 'bits_n_bobs-2.3.5.jar'
PREFIX = 'assets/bits_n_bobs/textures/block/'


def image(archive, key):
    return Image.open(BytesIO(archive.read(PREFIX + key + '.png'))).convert('RGBA')


def cell(sprite, x, y, step):
    return sprite.crop((x * step, y * step, (x + 1) * step, (y + 1) * step))


def occupied(sprite, step):
    return {(x, y) for x in range(sprite.width // step) for y in range(sprite.height // step)
            if cell(sprite, x, y, step).getbbox()}


def sampled_faces(stock, keys):
    """Collect explicit local face regions from the mod's cuboid models including inherited ones."""
    models = {}
    for name in stock.namelist():
        if name.startswith('assets/bits_n_bobs/models/') and name.endswith('.json'):
            models['bits_n_bobs:' + name.split('/models/')[1][:-5]] = json.loads(stock.read(name))

    def resolve(model):
        parent = models.get(model.get('parent'))
        base = resolve(parent) if parent else {}
        return {**base, **model, 'textures': {**base.get('textures', {}), **model.get('textures', {})}}

    faces = defaultdict(set)
    for definition in models.values():
        model = resolve(definition)
        for element in model.get('elements', ()):
            for face in element.get('faces', {}).values():
                texture = face['texture']
                for _ in range(8):
                    if not texture.startswith('#'):
                        break
                    texture = model['textures'].get(texture[1:], texture)
                if texture.startswith('bits_n_bobs:block/') and face.get('uv'):
                    key = texture.split('block/')[1]
                    require(key in keys, 'Missing ' + key)
                    if face['uv'][0] != face['uv'][2] and face['uv'][1] != face['uv'][3]:
                        faces[key].add(tuple(face['uv']))
    return faces


def check_face(art, original, rect, key):
    def sample(sprite):
        u, v, s, t = rect
        w, h = sprite.width / 16, sprite.height / 16
        return sprite.crop((min(u, s) * w, min(v, t) * h, max(u, s) * w, max(v, t) * h))
    source = sample(original)
    result = sample(art)
    if source.getbbox():
        require(result.getbbox(), f'{key} {rect} empty model sample')
    if source.getchannel('A').getextrema() == (255, 255):
        require(max(result.getchannel('A').getextrema()) >= 128, f'{key} {rect} missing hardware')


def check_default(root, size):
    # The 23 original drawings moved to legacy/hydraulics must remain unchanged without a dye.
    references = {
        128: 'b111bb45d6039013f64b123de2fe4e9e0ab0543f774d720f28156d04aafb3900',
        64: 'f4bccf1d9ca6ed4839ca4e80928e2e10f7da5adf92b092b2abca8fa4d3271067'
    }
    keys = ['boiler_gauge', 'engine', 'fluid_valve', 'glass_fluid_pipe', 'pipes', 'pipes_connected',
            'pump', 'smart_pipe_1', 'smart_pipe_2', 'valve_closed', 'valve_open']
    for kind in ['fluid_tank', 'creative_fluid_tank']:
        keys.extend(kind + suffix for suffix in ['', '_connected', '_window', '_window_single'])
    keys.extend('fluid_tank_' + part + suffix for part in ['inner', 'top'] for suffix in ['', '_connected'])
    digest = sha256()
    for name in sorted(k + '.png' for k in keys):
        data = (root / 'png' / str(size) / 'assets/create/textures/block' / name).read_bytes()
        digest.update(name.encode() + bytes(1) + sha256(data).digest())
    require(digest.hexdigest() == references[size], 'Review Create hydraulics baseline')


def verify(stock, pack, output, size, proof):
    def inventory(archive):
        return {path[len(PREFIX):-4] for path in archive.namelist()
                if path.startswith(PREFIX) and path.endswith('.png')}

    keys = inventory(stock)
    require(keys == inventory(pack) and len(keys) == 403, 'Block inventory')
    faces = sampled_faces(stock, keys)
    fingerprint = sha256()
    colors = defaultdict(set)
    sheets = slots = 0
    dyes = 'light_blue light_gray red yellow blue white cyan lime brown gray orange pink black magenta purple green'
    dyes = dyes.split()
    repeats = Image.new('RGBA', (size * 6, size * 3), '#202738')
    materials = Image.new('RGBA', (16 * size // 2, len(dyes) * size // 2), '#303740')
    crops = {}
    for key in sorted(keys):
        path = PREFIX + key + '.png'
        data = pack.read(path)
        require(data == (output / 'png' / str(size) / path).read_bytes(), key + ' stale proof')
        fingerprint.update(('block/' + key + '.png').encode() + b'\0' + sha256(data).digest())
        art, source = image(pack, key), image(stock, key)
        require(art.size == tuple(n * size // 16 for n in source.size), key + ' size')
        for rect in faces.get(key, ()):
            check_face(art, source, rect, key)
        if key.startswith(('dyed_', 'chair/', 'headlight/')):
            dye = next((name for name in dyes if key.endswith('_' + name)), None)
            if dye:
                stem = key[:-len(dye)-1]
                colors[stem].add(sha256(art.tobytes()).digest())
                if key.startswith('dyed_'):
                    x = crops.setdefault(stem, len(crops))
                    source_crop = art.getbbox()
                    if 'tank_' in stem and 'connected' in stem:
                        source_crop = (0, size * 3, size, size * 4)
                    preview = art.crop(source_crop).resize((size // 2, size // 2), Image.Resampling.NEAREST)
                    materials.alpha_composite(preview, (x * size // 2, dyes.index(dye) * size // 2))
        if '_connected' in key or key == 'nixie/text_atlas':
            step = 8 if 'pipes_connected' in key else 16
            positions = occupied(art, size * step // 16)
            require(occupied(source, step) == positions, key + ' slot occupancy')
            slots += len(positions)
            if key == 'nixie/text_atlas':
                require(len(positions) == 84, 'Glyph count')
            else:
                sheets += 1
        if key.endswith('_scroll'):
            fixed = image(pack, key[:-7])
            for y in (0, 1):
                require(cell(art, 0, y, size).tobytes() == fixed.tobytes(), key + ' broken scroll')
            for i in range(size):
                band = art.crop((0, i, size, i + size))
                require(band.getbbox(), key + ' empty travel window')
        if key in ('chain', 'chain_pulley_coil'):
            start, end = (0, 6) if key == 'chain' else (1, 14)
            area = mask(art).crop((start * size // 16, 0, end * size // 16, size))
            require(all(area.getprojection()[1]), key + ' disconnected links')
        if key in ('industrial_grating_connected', 'chiseled_planks_connected'):
            tile = cell(art, 6, 6, size)
            x = 3 if key.startswith('chiseled') else 0
            for j in range(3):
                for i in range(3):
                    repeats.alpha_composite(tile, ((x + i) * size, j * size))
    require(sheets == 71, 'Connected sheets')
    require(len(colors) == 19 and all(len(v) == 16 for v in colors.values()), 'Lost dye variant')
    for dye in dyes:
        for left, right in [('headlight/headlight_off', 'headlight/headlight_on'),
                            ('dyed_valve/valve_open', 'dyed_valve/valve_closed')]:
            a, b = (image(pack, prefix + '_' + dye) for prefix in (left, right))
            require(a.tobytes() != b.tobytes(), left + ' lost state')
            if left.startswith('headlight'):
                require(a.getpixel((size // 4, size // 4))[3] < b.getpixel((size // 4, size // 4))[3],
                        'Lens brightness ' + dye)
    repeats.save(proof / f'repeats-{size}.png')
    materials.save(proof / f'enamels-{size}.png')
    print(size, len(keys), 'paths', len(faces), 'direct UV paths', sum(map(len, faces.values())), 'crops',
          sheets, 'connected sheets plus font', slots, 'occupied cells', fingerprint.hexdigest())


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    for arg in ['jars', 'output', 'proof']:
        parser.add_argument(arg, type=Path)
    parser.add_argument('--create', type=Path, help='Create output directory to check undyed materials')
    args = parser.parse_args()
    args.proof.mkdir(parents=True, exist_ok=True)
    source = args.jars / JAR
    pin = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public'][JAR][0]
    require(sha256(source.read_bytes()).hexdigest() == pin, 'Wrong JAR')
    with ZipFile(source) as stock:
        for size in [128, 64]:
            if args.create:
                check_default(args.create, size)
            with ZipFile(args.output / 'dist' / f'Illustrated-bits_n_bobs-{size}x.zip') as pack:
                verify(stock, pack, args.output, size, args.proof)
