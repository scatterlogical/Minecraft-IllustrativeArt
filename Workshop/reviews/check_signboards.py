"""Inspect sign UVs and compare packaged outputs with pre-change standalone ZIPs."""
from argparse import ArgumentParser
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image

from check_pilot import require
from placed_models import reference


ROOT = Path(__file__).resolve().parents[2]
TREES = 'productivetrees'


def check_bindings(source, species):
    base = 'assets/productivetrees/'
    count = 0
    for name in species:
        for kind in ['sign', 'wall_sign', 'hanging_sign', 'wall_hanging_sign']:
            state = base + 'blockstates/' + name + '_' + kind + '.json'
            if name == 'acacia':
                require(state not in source.namelist(), 'Recheck acacia registration')
                continue
            hanging = 'hanging' in kind
            # Bay leaf shares the particle model with bay. WoodType still selects the placed sheet.
            particle = 'bay' if name == 'bay_leaf' else name
            key = 'block/sign/' + ('hanging_' if hanging else '') + particle
            expected = 'productivetrees:' + key
            actual = json.loads(source.read(state))['variants']['']['model']
            require(actual == expected, state)
            model = json.loads(source.read(base + 'models/' + key + '.json'))
            translucent = {'brown_amber', 'foggy_blast', 'slimy_delight', 'soul_tree', 'water_wonder'}
            base_sign = 'translucent_base_sign' if name in translucent else 'base_sign'
            require(model['parent'] == 'productivetrees:block/sign/' + base_sign, actual)
            part = 'stripped' if hanging else 'planks'
            require(model['textures']['particle'] == f'productivetrees:block/{part}/{particle}', actual)
            count += 1
    require(count == 652, 'Sign registry changed')


def check_atlas(pack, path, size, source):
    sprite = Image.open(BytesIO(pack.read(path))).convert('RGBA')
    require(sprite.size == (size * 2, size), path)
    scale = size // 32
    hanging = '/hanging/' in path
    original = Image.open(BytesIO(source.read(path))).convert('RGBA').getchannel('A')
    reduced = sprite.getchannel('A').resize((64, 32), Image.Resampling.NEAREST)
    slug = Path(path).stem

    def region(x, y, w, h):
        return sprite.crop((x*scale, y*scale, (x+w)*scale, (y+h)*scale))

    def solid(*box):
        x, y, w, h = box
        rect = x, y, x+w, y+h
        reference_mask = original.crop(rect).point(lambda a: 255 if a >= 128 else 0)
        sample = reduced.crop(rect).point(lambda a: 255 if a >= 128 else 0)
        require(reference_mask.tobytes() == sample.tobytes(), (path, box))
        if slug != 'soul_tree':
            require(region(*box).getchannel('A').getextrema()[0] >= 127, (path, box))

    if hanging:
        solid(4, 0, 32, 4)
        solid(0, 4, 40, 2)
        solid(2, 12, 28, 2)
        solid(0, 14, 32, 10)
        for x, width in [(0, 3), (6, 3), (14, 6), (20, 6)]:
            chain = region(x, 6, width, 6).getchannel('A')
            require(chain.getextrema() == (0, 255), (path, x))
        front = region(2, 14, 14, 10)
        back = region(18, 14, 14, 10)
    else:
        solid(2, 0, 48, 2)
        solid(0, 2, 52, 12)
        solid(2, 14, 4, 2)
        solid(0, 16, 8, 14)
        front = region(2, 2, 24, 12)
        back = region(28, 2, 24, 12)
    if slug in {'water_wonder', 'foggy_blast', 'slimy_delight', 'brown_amber'}:
        expected = original.getpixel((7, 17) if hanging else (8, 7))
        low, high = front.getchannel('A').getextrema()
        require(abs(low - expected) <= 1 and abs(high - expected) <= 1, (path, low, high, expected))
    require(front.tobytes() != back.tobytes(), path)
    return front


def run(args, ns, previous):
    tree = ns == TREES
    name = 'productivetrees-1.21.1-1.1.1.jar' if tree else 'deeperdarker-neoforge-1.21.1-1.4.1.jar'
    digest = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public'][name][0]
    namespace = ns if tree else 'minecraft'
    prefix = f'assets/{namespace}/textures/entity/signs/'
    with reference(args.jars, name, digest) as source:
        paths = sorted(p for p in source.namelist() if p.startswith(prefix) and p.endswith('.png'))
        species = sorted({Path(p).stem for p in paths})
        require(len(species) == (164 if tree else 2), ns)
        require(len(paths) == 2 * len(species), ns)
        if tree:
            check_bindings(source, species)
        for size in (128, 64):
            file = f'Illustrated-{ns}-{size}x.zip'
            path = ROOT / 'out' / ns / 'dist' / file
            with ZipFile(path) as pack, ZipFile(previous / file) as old:
                require(sorted(pack.namelist()) == sorted(old.namelist()), file)
                changed = {p for p in pack.namelist() if pack.read(p) != old.read(p)}
                expected = set(paths)
                if not tree:
                    expected.update(p.replace('/minecraft/', '/deeperdarker/') for p in paths)
                require(changed == expected, (file, sorted(changed ^ expected)[:8]))
                fronts = [check_atlas(pack, p, size, source) for p in paths]
                require(len({im.tobytes() for im in fronts}) == len(paths), file)
                if args.proof:
                    args.proof.mkdir(parents=True, exist_ok=True)
                    for i in range(0, len(species), 80):
                        batch = species[i:i+80]
                        width, height = 32 * (size//32), 13 * (size//32)
                        cols = min(10, len(batch))
                        sheet = Image.new('RGB', (cols * width, ((len(batch)+cols-1)//cols)*2*height), '#273338')
                        for j, slug in enumerate(batch):
                            for row, folder in enumerate(['', 'hanging/']):
                                tile = fronts[paths.index(prefix + folder + slug + '.png')]
                                sheet.paste(tile, ((j % cols)*width, (2*(j//cols)+row)*height))
                        sheet.save(args.proof / f'{ns}-{size}-{i}.png')
                print(file, len(changed), 'changed sign paths', sha256(path.read_bytes()).hexdigest())


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    for arg in ['jars', 'previous_trees', 'previous_deeperdarker']:
        parser.add_argument(arg, type=Path)
    parser.add_argument('--proof', type=Path)
    args = parser.parse_args()
    run(args, 'deeperdarker', args.previous_deeperdarker)
    run(args, TREES, args.previous_trees)
