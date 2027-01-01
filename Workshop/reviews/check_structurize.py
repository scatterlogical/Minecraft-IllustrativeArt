"""Check Structurize's registered substitution faces and the historical textures in the same JAR."""
from argparse import ArgumentParser
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
NS = 'structurize'
BASE = 'assets/structurize/'
PREFIX = BASE + 'textures/'
JAR = 'structurize-1.0.832-1.21.1.jar'
LIVE = ['block' + kind + 'substitution' for kind in ['', 'fluid', 'solid', 'tag']]


def require(condition, message):
    if not condition:
        raise ValueError(message)


def source(archive, key):
    data = archive.read(PREFIX + key + '.png')
    if key == 'block/blocktagsubstitution':
        # The tag PNG has ancillary chunks which some Pillow versions reject. Keep the original
        # palette, transparency, data and image structure intact including their CRCs.
        buffer = bytearray(data[:8])
        position = 8
        while position < len(data):
            end = position + 12 + int.from_bytes(data[position:position + 4], 'big')
            if data[position + 4:position + 8] in (b'IHDR', b'PLTE', b'tRNS', b'IDAT', b'IEND'):
                buffer.extend(data[position:end])
            position = end
        data = bytes(buffer)
    return Image.open(BytesIO(data)).convert('RGBA')


def check_models(archive, keys):
    def documents(name):
        folder = BASE + name + '/'
        return {k[len(folder):-5]: json.loads(archive.read(k)) for k in archive.namelist()
                if k.startswith(folder) and k.endswith('.json')}

    blocks = documents('models/block')
    items = documents('models/item')
    states = documents('blockstates')
    for key in LIVE:
        target = NS + ':block/' + key
        require(states[key]['variants']['']['model'] == target and items[key]['parent'] == target, target)
    references = {tex.split(':')[1] for m in blocks.values() for tex in m.get('textures', {}).values()
                  if tex.startswith('structurize:block/')}
    require(set(keys) & references == {'block/' + k for k in LIVE}, 'Live texture inventory has changed')
    for key in LIVE[1:3]:
        for side in ('north', 'south', 'east', 'west', 'up', 'down'):
            require(blocks[key]['textures'][side] == NS + ':block/' + key, key + ' ' + side)
    require(blocks[LIVE[3]]['loader'] == 'structurize:overlaid', 'Tag overlay loader')
    small = blocks[LIVE[0]]['elements'][0]
    require(small['from'] == [5, 5, 5] and small['to'] == [11, 11, 11], 'Substitution cube scale')
    for key in (LIVE[0], LIVE[3] + 'overlay'):
        faces = [face for element in blocks[key]['elements'] for face in element['faces'].values()]
        require(len(faces) == 6 and all(f['uv'] == [0, 0, 16, 16] for f in faces), key + ' UV')
    print(len(blocks), 'models,', len(states), 'blockstate files,', len(references & set(keys)), 'bound sprites')


def inspect(archive, root, size, keys, evidence):
    folder = root / 'png' / str(size) / PREFIX
    digest = sha256()
    matches = 0
    images = {}

    def read(name):
        return images['block/' + name]

    for key in sorted(keys):
        data = (folder / (key + '.png')).read_bytes()
        digest.update(key.encode() + b'\0' + sha256(data).digest())
        result = Image.open(BytesIO(data)).convert('RGBA')
        images[key] = result
        original = source(archive, key)
        require(original.size == (16, 16) and result.size == (size, size), key + ' UV scale')
        expected = original.getchannel('A').resize(result.size, Image.Resampling.NEAREST)
        alpha = result.getchannel('A')
        require(alpha.getextrema() == expected.getextrema(), key + ' alpha limits')
        if alpha.tobytes() == expected.tobytes():
            matches += 1
        else:
            require(key in ['block/blocksubstitution', 'block/blocktagsubstitution', 'block/cactus/blockcactustrapdoor',
                            'block/cactus/blockcactusdoor_upper'], key + ' changed alpha map')
    require(matches == 190, 'Historical sheet occupancy changed')
    for name in ('clay', 'blackstone', 'blue_slate', 'moss_slate'):
        parts = {read('shingle/' + name + '_shingle_' + str(n)).tobytes() for n in (1, 2, 3)}
        require(len(parts) == 3, 'Missing roof variant ' + name)
    for slot in range(1, 4):
        tile = 'clay_shingle_' + str(slot)
        require(read('shingle/' + tile).tobytes() == read('shingle_slab/' + tile).tobytes(), tile)
    for species in ['acacia', 'birch', 'dark_oak', 'jungle', 'oak', 'spruce']:
        names = [key for key in keys if key.startswith('block/timberframe/' + species + '/')]
        require(len({images[key].tobytes() for key in names}) == 12, 'Lost a brace or cap on ' + species)
    for name in ('blocksubstitution', 'blocktagsubstitution'):
        alpha = read(name).getchannel('A')
        for x in (size // 4, size * 3 // 4):
            require((alpha.getpixel((x, size // 4)) == 0) == (name == 'blocksubstitution'), name + ' stencil')
    print(size, len(keys), 'paths,', matches, 'exact alpha maps,', digest.hexdigest())
    if not evidence:
        return
    evidence.mkdir(exist_ok=True, parents=True)
    canvas = Image.new('RGBA', (8 * size, 6 * size), '#61656d')
    for x, name in enumerate(LIVE + ['bricks/cream_bricks', 'bricks/cream_bricks',
                                     'bricks/brown_stone_bricks', 'bricks/brown_stone_bricks']):
        canvas.alpha_composite(read(name), (x * size, 0))
    for x, base in enumerate(['blocksolidsubstitution', 'bricks/brown_bricks', 'timber_frame_paper',
                              'blockfluidsubstitution']):
        canvas.alpha_composite(read(base), (x * size, size))
        canvas.alpha_composite(read('blocktagsubstitution'), (x * size, size))
    for x in range(4, 8):
        canvas.alpha_composite(read('bricks/' + ('cream_bricks' if x < 6 else 'brown_stone_bricks')), (x * size, size))
    for x, base in enumerate(['shingle/clay_shingle_1', 'shingle/blue_slate_shingle_1',
                              'shingle/moss_slate_shingle_1', 'paperwall/acacia_pane']):
        for i in range(4):
            canvas.alpha_composite(read(base), ((2 * x + i % 2) * size, (2 + i // 2) * size))
    for x, name in enumerate(['cactus/blockcactusdoor_', 'cactus/cactus_door_']):
        for i, half in enumerate(['upper', 'lower']):
            canvas.alpha_composite(read(name + half), (x * size, (4 + i) * size))
    shapes = ['gateframedside', 'onecrossedsidelr', 'doublecrossedside', 'onecrossedsiderl',
              'horizontalnocapside', 'sideframedside', 'downgateside', 'onecrossedsiderl', 'framedside',
              'onecrossedsidelr', 'horizontalplain', 'plainframeside']
    for i, name in enumerate(shapes):
        canvas.alpha_composite(read('timberframe/oak/block' + name), ((2 + i % 6) * size, (4 + i // 6) * size))
    canvas.save(evidence / ('structurize-' + str(size) + '.png'))


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('jars', type=Path)
    parser.add_argument('--evidence', type=Path)
    args = parser.parse_args()
    jar = args.jars / JAR
    pins = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public']
    require(sha256(jar.read_bytes()).hexdigest() == pins[JAR][0], 'JAR does not match pinned Structurize')
    with ZipFile(jar) as archive:
        keys = {p[len(PREFIX):-4] for p in archive.namelist() if p.startswith(PREFIX + 'block/') and p.endswith('.png')}
        catalog = json.loads((args.folder / 'catalog.json').read_text())
        selected = {row['key'] for row in catalog if row['ns'] == NS and row['key'].startswith('block/')}
        require(len(keys) == 194 and selected == keys, 'Selection differs from JAR')
        check_models(archive, keys)
        for resolution in (128, 64):
            inspect(archive, args.folder, resolution, keys, args.evidence)
