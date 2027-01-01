"""Verify IE texture outputs against their original UV footprints, motion and linked states."""
from argparse import ArgumentParser
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import subprocess
from zipfile import ZipFile

from PIL import Image
from check_railways import ROOT, require
from immersive_obj import BLOCK, compare

ARCHIVE = 'ImmersiveEngineering-1.21.1-12.4.2-194.jar'
PACK = ROOT / 'Packs/immersiveengineering'


def states(names):
    groups = [[item.removeprefix('block/') for item in group]
              for group in json.loads((PACK / 'distinct.json').read_text()) if group[0].startswith('block/')]
    for key in names:
        if key.endswith('_none'):
            groups.append([key[:-4] + mode for mode in ('none', 'in', 'out')])
        if key.endswith('_on'):
            groups.append([key, key[:-3] if key[:-3] in names else key[:-3] + '_off'])
    for suffix in ('sorter_', 'fluid_sorter_'):
        groups.append(['wooden_device/' + suffix + str(number) for number in range(6)])
    groups.append(sorted(key for key in names if key.startswith('metal_device/capacitor_')))
    groups.append(sorted(key for key in names if key.startswith('metal_decoration/sign/icon_')))
    groups.append(['metal_device/furnace_heater', 'metal_device/furnace_heater_active'])
    return groups


def occupied(image):
    return image.getchannel('A').point(lambda v: 255 if v > 0 else 0).tobytes()


def inspect(directory, stock, size, timeline):
    backlog = json.loads((ROOT / 'Backlog/wave6b.json').read_text())['immersiveengineering']
    keys = sorted(key[6:] for key in backlog if key.startswith('block/'))
    require(len(keys) == 538, 'Update IE inventory')
    masks = set(json.loads((PACK / 'apertures.json').read_text()))
    require(len(masks) == 89 and masks <= set(keys), 'Missing UV cutouts')
    directory = directory / 'png' / str(size) / BLOCK
    digests = {}
    fingerprint = sha256()
    animated = {}
    frames = matching = 0
    for key in keys:
        name = key + '.png'
        source = Image.open(BytesIO(stock.read(BLOCK + name))).convert('RGBA')
        data = (directory / name).read_bytes()
        image = Image.open(BytesIO(data)).convert('RGBA')
        digests[key] = sha256(image.tobytes()).digest()
        fingerprint.update(('block/' + name).encode() + b'\0' + sha256(data).digest())
        require(image.size == tuple(n * size // 16 for n in source.size), key + ' UV scale')
        actual = image.resize(source.size, Image.Resampling.NEAREST)
        equal = occupied(source) == occupied(actual)
        matching += int(equal)
        if key in masks:
            require(equal, key + ' model aperture')
        if BLOCK + name + '.mcmeta' in stock.NameToInfo:
            lookup = 'block/' + key
            animated[lookup] = json.loads(stock.read(BLOCK + name + '.mcmeta'))['animation']
            require(image.height % image.width == 0, key + ' strip layout')
            strip = [image.crop((0, y, image.width, y + image.width))
                     for y in range(0, image.height, image.width)]
            require(all(frame.getbbox() for frame in strip), key + ' missing frame')
            distinct = len({frame.tobytes() for frame in strip})
            # Resonance brightness rises then falls symmetrically.
            require(distinct == (5 if key.endswith('/resonanz_engineering') else len(strip)), key + ' animation')
            sequence = animated[lookup].get('frames', range(len(strip)))
            require(set(sequence) == set(range(len(strip))), key + ' playback')
            frames += len(strip)
            if key.startswith('conveyor/'):
                pause = 'off' if key == 'conveyor/conveyor' else key[9:] + '_off'
                idle = Image.open(directory / ('conveyor/' + pause + '.png')).convert('RGBA')
                require(idle.tobytes() == strip[len(strip) // 2].tobytes(), key + ' idle geometry')
    require(len(animated) == 29 and animated == timeline, 'Animation metadata')
    groups = states(keys)
    for group in groups:
        require(len({digests[name] for name in group}) == len(group), 'Indistinguishable ' + group[0])
    verify_regions(directory, size)
    verify_mixes(directory, size)
    print(size, len(keys), 'outputs', matching, 'matching centre masks', len(masks), 'model footprints',
          len(groups), 'state groups', len(animated), 'animations', frames, 'frames',
          '6 mixed finishes and 4 running bonds', fingerprint.hexdigest())


def verify_mixes(directory, size):
    ends = [(0, 0, size, 1), (0, 0, 1, size), (size - 1, 0, size, size), (0, size - 1, size, size)]
    for finish in ('grit_sand', 'slag_gravel', 'concrete', 'hempcrete', 'clinker_brick_top', 'slag_brick_top'):
        edges, tiles = set(), set()
        for index in range(8):
            name = finish + str(index) + '.png'
            with Image.open(directory / 'stone_decoration' / finish.removesuffix('_top') / name) as image:
                art = image.convert('RGBA')
                edges.add(tuple(art.crop(box).tobytes() for box in ends))
                tiles.add(art.tobytes())
        require(len(tiles) == 8 and len(edges) == 1, 'Incompatible random variants of ' + finish)
    for finish in ('clinker_brick', 'slag_brick', 'concrete_brick', 'hempcrete_brick'):
        # Every half brick in an odd course must match the adjacent block's continuation.
        rows = 2 if 'crete' in finish else 4
        unit = size // rows
        wrapped = [(x, y, x + unit, y + unit) for x in (0, size - unit) for y in range(unit, size, 2 * unit)]
        halves, tiles = set(), set()
        for index in range(8):
            with Image.open(directory / 'stone_decoration' / finish / (finish + str(index) + '.png')) as image:
                art = image.convert('RGBA')
                halves.add(tuple(art.crop(box).tobytes() for box in wrapped))
                tiles.add(art.tobytes())
        require(len(tiles) == 8 and len(halves) == 1, 'Mismatched half bricks in ' + finish)


def verify_regions(directory, size):
    def pixel(name, x, y):
        with Image.open(directory / (name + '.png')) as image:
            return image.convert('RGBA').getpixel((int(x * size / 16), int(y * size / 16)))

    for key, x, y in [('metal_device/cloche', 3, 4), ('multiblocks/chunk_loader', 13, 13),
                      ('connector/metal2_floodlight_glass', 7, 7), ('window_glass', 9, 8),
                      ('stone_decoration/insulating_glass', 9, 8), ('panzerglass', 9, 8)]:
        require(0 < pixel(key, x, y)[3] < 255, key + ' glass')
    for x in [5, 8, 11]:
        require(pixel('hemp/bottom4', x, 0)[3] and pixel('hemp/top0', x, 15.9)[3], 'Hemp stem')
    for key, x, y in [('multiblocks/arc_furnace', 122, 47), ('multiblocks/arc_furnace', 121, 3.75),
                      ('metal_device/blast_furnace_preheater', 14.8, 40)]:
        red, green, blue, _ = pixel(key, x, y)
        require(red > blue + 40, key + ' warm UV')
    for y in (36, 39, 42):
        red, green, blue, alpha = pixel('metal_device/blast_furnace_preheater', 24, y + 0.5)
        require(alpha == 255 and red > 180 and red > blue + 65, 'Preheater glow')
    for start, y in ((32, 104), (16, 120)):
        for x in range(16):
            base = pixel('multiblocks/multiblock_base', start + 0.5 + x, y + 0.5)
            component = pixel('multiblocks/multiblock_components', 48.5 + x, 40.5)
            require(base == component, 'Socket joint ' + str((x, y)))


def assemble(directory, evidence, size):
    directory = directory / 'png' / str(size) / BLOCK
    proof = Image.new('RGBA', (12 * size, 10 * size), '#3f424a')

    def tile(key, frame=0):
        with Image.open(directory / (key + '.png')) as image:
            return image.convert('RGBA').crop((0, size * frame, size, (frame + 1) * size))

    def place(x, y, key, frame=0):
        proof.alpha_composite(tile(key, frame), (x * size, y * size))

    for x in range(12):
        for y in range(3):
            group = ['clinker_brick', 'concrete_brick', 'slag_gravel', 'hempcrete'][x // 3]
            place(x, y, 'stone_decoration/' + group + '/' + group + str((x + 3 * y) % 8))
            if x in (0, 2):
                place(x, y, 'stone_decoration/clinker_brick/quoin_overlay' + ('_reversed' if not x else ''))
    for x, key in enumerate(['wooden_decoration/treated_door', 'wooden_decoration/treated_door_framed',
                             'metal_decoration/steel_door']):
        place(x, 3, key + '_top')
        place(x, 4, key + '_bottom')
    for x in range(3, 12):
        for y in (3, 4):
            if x < 6:
                place(x, y, 'hemp/' + ('top0' if y == 3 else 'bottom4'))
            elif x < 9:
                place(x, y, 'metal_decoration/steel_scaffolding_top_standard')
            else:
                place(x, y, 'metal/' + ('deepslate_' if y == 4 else '') + 'ore_uranium')
    for x, key in enumerate(['conveyor/conveyor', 'conveyor/vertical', 'conveyor/dropper', 'conveyor/split',
                             'fluid/hot_metal_flow', 'fluid/hot_metal_still', 'fluid/resin_still',
                             'shaders/greyscale_fire', 'metal_decoration/resonanz_engineering',
                             'multiblocks/chunk_loader_paper', 'fluid/potion_still', 'fluid/redstone_acid_still']):
        for y in range(5):
            place(x, y + 5, key, y)
    proof.save(evidence / ('materials-' + str(size) + '.png'))
    proof = Image.new('RGBA', (8 * size, 10 * size), '#3f424a')
    for y, finish in enumerate(('grit_sand', 'slag_gravel', 'concrete', 'hempcrete', 'clinker_brick_top',
                                'slag_brick_top', 'clinker_brick', 'slag_brick', 'concrete_brick', 'hempcrete_brick')):
        for x in range(8):
            place(x, y, 'stone_decoration/' + finish.removesuffix('_top') + '/' + finish + str(x))
    proof.save(evidence / ('mixed-' + str(size) + '.png'))


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('jars', type=Path)
    parser.add_argument('--evidence', type=Path)
    parser.add_argument('--angles', type=float, nargs='+', default=[34])
    args = parser.parse_args()
    pins = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public']
    archive = args.jars / ARCHIVE
    require(sha256(archive.read_bytes()).hexdigest() == pins[ARCHIVE][0], 'Unverified IE archive')
    command = """
    const {recipes}=require('./Workshop/blocks/recipes.cjs');
    const records=recipes('immersiveengineering',undefined,'plan');
    console.log(JSON.stringify(Object.fromEntries([...records].map(([key,v])=>[key,v.trace.checks.animation]))));
    """
    playback = json.loads(subprocess.check_output(['node', '-e', command], cwd=ROOT))
    with ZipFile(archive) as original:
        for resolution in (128, 64):
            inspect(args.folder, original, resolution, playback)
        if args.evidence:
            args.evidence.mkdir(parents=True, exist_ok=True)
            for resolution in (128, 64):
                assemble(args.folder, args.evidence, resolution)
            compare(original, args.folder, args.evidence, args.angles)
