"""Check deployed Deeper and Darker atlas bindings, states and playback against the pinned JAR."""
from argparse import ArgumentParser
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from shutil import copyfile
import sys
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'Workshop'))
from build_all import combine

PREFIX = 'assets/deeperdarker/'
BASE = PREFIX + 'textures/'
MODELS = PREFIX + 'models/block/'
SIGNS = ('bloom', 'echo', 'hanging/bloom', 'hanging/echo')


def image(archive, name):
    return Image.open(BytesIO(archive.read(name))).convert('RGBA')


def opaque_region(sprite, bounds, scale=16):
    left, top, right, bottom = [round(value * sprite.width / scale) for value in bounds]
    alpha = sprite.getchannel('A').crop((min(left, right), min(top, bottom), max(left, right), max(top, bottom)))
    assert alpha.getextrema()[0] >= 128, bounds


def check_models(pack, stock):
    stem = 'potted_blooming_stem.json'
    original = json.loads(stock.read(MODELS + stem))['elements']
    model = json.loads(pack.read(MODELS + stem))
    assert model['textures']['stem'] == 'deeperdarker:block/blooming_stem_thin'
    sprite = image(pack, BASE + 'block/blooming_stem_thin.png')
    for old, part in zip(original, model['elements'], strict=True):
        for field in ('from', 'to'):
            assert part[field] == old[field]
        assert part['faces'].keys() == old['faces'].keys()
        for side, face in part['faces'].items():
            assert face.get('cullface') == old['faces'][side].get('cullface')
            assert face['texture'] == '#stem'
            opaque_region(sprite, face['uv'])
    amber = json.loads(pack.read(MODELS + 'crystallized_amber.json'))
    assert amber['render_type'] == 'minecraft:translucent'
    assert amber['textures']['particle'] == '#inner'
    for offset, role in enumerate(('outer', 'inner')):
        key = 'block/crystallized_amber_' + role
        assert amber['textures'][role] == 'deeperdarker:' + key
        layer = amber['elements'][offset]
        assert layer['from'] == [offset] * 3 and layer['to'] == [16 - offset] * 3
        assert len(layer['faces']) == 6
        for side, face in layer['faces'].items():
            assert face['texture'] == '#' + role
            assert face.get('cullface') == (None if offset else side)
        name = BASE + key + '.png'
        actual = image(pack, name).getchannel('A').getextrema()
        reference = image(stock, name).getchannel('A').getextrema()
        assert all(abs(a - b) <= 1 for a, b in zip(actual, reference)), (name, actual, reference)
    for key in SIGNS:
        filename = 'entity/signs/' + key + '.png'
        target = 'assets/minecraft/textures/' + filename
        assert target in stock.namelist() and pack.read(target) == pack.read(BASE + filename)
        board = image(pack, target)
        assert board.width == 2 * board.height
        if key.startswith('hanging/'):
            opaque_region(board, (0, 14, 32, 24), 64)
            opaque_region(board, (0, 4, 40, 6), 64)
        else:
            opaque_region(board, (0, 2, 52, 14), 64)
            opaque_region(board, (0, 16, 8, 30), 64)
    for name in stock.namelist():
        if name.startswith(BASE + 'entity/gloomslate_pot/') and name.endswith('.png'):
            pot = image(pack, name)
            if name.endswith('_base.png'):
                for region in [(8, 0, 24, 8), (0, 8, 32, 11), (0, 11, 24, 12), (0, 13, 28, 27)]:
                    opaque_region(pot, region, 32)
            else:
                opaque_region(pot, (1, 0, 15, 16))


def check_playback(pack, stock, size):
    masks = {}
    frames = 0
    for name in stock.namelist():
        if not name.startswith(BASE + 'block/') or not name.endswith('.png.mcmeta'):
            continue
        assert json.loads(pack.read(name)) == json.loads(stock.read(name))
        strip = image(pack, name[:-7])
        original = image(stock, name[:-7])
        assert strip.width == size and strip.height * original.width == size * original.height
        count = strip.height // size
        variants = [strip.crop((0, y, size, y + size)) for y in range(0, strip.height, size)]
        assert len({v.tobytes() for v in variants}) == count, name
        frames += count
        masks[Path(name).name.split('.')[0]] = variants
    assert len(masks) == 17
    for frame in (0, 1):
        def area(tile):
            pixels = tile.load()
            return sum(pixels[x, y][0] < 100 and pixels[x, y][1] < 105 for x in range(size) for y in range(size))
        levels = [masks['porous_sculk_gleam_' + str(i)][frame] for i in range(7)]
        holes = list(map(area, levels))
        assert all(a > b for a, b in zip(holes, holes[1:])) and holes[-1] == 0, holes
        assert levels[-1].tobytes() != masks['sculk_gleam'][frame].tobytes()
    for plant in ('glowing_roots', 'sculk_tendrils', 'glowing_vines', 'sculk_vines'):
        def stages(key):
            return masks[key] if key in masks else [image(pack, BASE + 'block/' + key + '.png')]
        for tip, middle in zip(stages(plant), stages(plant + '_plant'), strict=True):
            def ends(tile, row):
                return [tile.getpixel((x, row))[3] > 127 for x in range(size)]
            assert ends(middle, 0) == ends(middle, size - 1)
            assert ends(middle, 0) == ends(tip, size - 1 if plant == 'glowing_roots' else 0)
    return frames


def check_combination(archive, size):
    with TemporaryDirectory() as temp:
        release = Path(temp)
        target = release / f'{size}x' / archive.name
        target.parent.mkdir()
        copyfile(archive, target)
        assert combine(release, size, ['deeperdarker']) == [['deeperdarker', size, 276]]
        with ZipFile(release / f'Illustrated-All-{size}x.zip') as combined:
            for name in SIGNS:
                member = 'textures/entity/signs/' + name + '.png'
                assert combined.read('assets/minecraft/' + member) == combined.read(PREFIX + member)
        extra = 'assets/minecraft/textures/entity/signs/unrelated.png'
        with ZipFile(target, 'a') as copy:
            copy.writestr(extra, b'')
        try:
            combine(release, size, ['deeperdarker'])
        except ValueError as error:
            assert str(error) == 'Unexpected path ' + extra
        else:
            raise AssertionError('Accepted an unrelated binding')


def main():
    parser = ArgumentParser()
    parser.add_argument('jar', type=Path)
    parser.add_argument('--dist', type=Path, default=ROOT / 'out/deeperdarker/dist')
    parser.add_argument('--previous', type=Path)
    args = parser.parse_args()
    with ZipFile(args.jar) as stock:
        for size in (128, 64):
            path = args.dist / f'Illustrated-deeperdarker-{size}x.zip'
            with ZipFile(path) as pack:
                check_models(pack, stock)
                count = check_playback(pack, stock, size)
                if args.previous:
                    with ZipFile(args.previous / path.name) as previous:
                        assert set(previous.namelist()) <= set(pack.namelist())
                        unchanged = [name for name in previous.namelist() if name.endswith('.png')
                                     and '/textures/block/' not in name and '/entity/gloomslate_pot/' not in name]
                        assert len(unchanged) == 161
                        for name in unchanged:
                            assert previous.read(name) == pack.read(name), name
            check_combination(path, size)
            print(size, count, 'frames', sha256(path.read_bytes()).hexdigest())


if __name__ == '__main__':
    main()
