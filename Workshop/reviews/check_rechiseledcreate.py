"""Audit standalone Rechiseled Create resources. Optionally project models with two pinned dependencies."""
from argparse import ArgumentParser
from collections import Counter
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from PIL import Image
from check_railways import ROOT, require

NS = 'rechiseledcreate'
BASE = f'assets/{NS}/'
PREFIX = BASE + 'textures/'
MODEL = NS + ':block/'
JAR = 'rechiseledcreate-1.1.1-neoforge-mc1.21.jar'
PINS = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public']
LOOSE = ['acacia_window_bars', 'birch_window_covered', 'crimson_window_diagonal', 'dark_oak_window_large',
         'jungle_window_slim', 'mangrove_window_rounded', 'oak_window_panes', 'warped_window_swirling']


def pinned(path):
    require(sha256(path.read_bytes()).hexdigest() == PINS[path.name][0], 'Unverified ' + path.name)
    return ZipFile(path)


def read_models(stock):
    def documents(folder):
        prefix = BASE + folder + '/'
        return {p[len(prefix):-5]: json.loads(stock.read(p)) for p in stock.namelist()
                if p.startswith(prefix) and p.endswith('.json')}

    states, models, items = map(documents, ['blockstates', 'models/block', 'models/item'])
    require(len(states) == 242 and states.keys() == items.keys() and len(models) == 510, 'Model census')
    refs, used, variants, loaders = set(), set(), 0, 0
    for block, state in states.items():
        choices = state['variants']
        variants += len(choices)
        if block == 'mechanical_chisel':
            require(len(choices) == 24, 'Mechanical chisel')
            for key, variant in choices.items():
                mode = 'vertical' if 'facing=up' in key or 'facing=down' in key else 'horizontal'
                require(variant['model'] == 'create:block/mechanical_saw/' + mode, key)
            continue
        for key, variant in choices.items():
            name = variant['model'].removeprefix(MODEL)
            require(name in models, block)
            refs.add(name)
            if '_window_' in block:
                horizontal = key in ['axis=x', 'axis=z']
                tag = '_horizontal' if horizontal and block.endswith('_connecting') else ''
                require(name == block + tag and variant.get('x', 0) == 90 * horizontal, block)
                require(variant.get('y', 0) == 90 * (key == 'axis=x'), block)
        require(items[block]['parent'].removeprefix(MODEL) in models, block)
    for name, model in models.items():
        parent = model['parent']
        if '_connecting' in name:
            require(model['loader'] == 'fusion:model' and model['type'] == 'fusion:connecting', name)
            require(model.get('connections'), 'Missing Fusion predicates at ' + name)
            loaders += 1
        if parent.startswith(MODEL):
            require(name.endswith('_horizontal'), name)
            require(model['connections']['all']['type'] == 'fusion:is_same_state', name)
            model = models[parent[len(MODEL):]]
        textures = model['textures']
        textures = {k: textures['side'] if v == '#side' else v for k, v in textures.items()}
        if '_window_' in name:
            stem = MODEL + name.split('_connecting')[0]
            for face in ['up', 'down', 'north', 'south', 'east', 'west', 'particle']:
                require(textures[face] == stem + ('_end' if face in ['up', 'down'] else '_side'), name)
        else:
            require(len(set(textures.values())) == 1, 'Mismatched stone ' + name)
        used.update(value.split(':')[1] for value in textures.values())
    require(refs == models.keys() and variants == 1705 and loaders == 432, 'Resolution count')
    print(len(states), 'blockstates,', variants, 'variants,', len(models), 'models,', loaders, 'Fusion models')
    return used


def cell(image, index, side):
    columns = image.width // side
    x, y = index % columns * side, index // columns * side
    return image.crop((x, y, x + side, y + side))


def edge_pixels(image, bottom):
    width = image.width
    # Avoid the two neighbouring corner posts. Check the through bars, leading and spiral stem.
    y = width - 1 if bottom else 0
    return bytes(a >= 128 for a in image.getchannel('A').crop((width//4, y, 3*width//4, y+1)).tobytes())


def covered_panels(image, size, key):
    # Fusion Simple slot 0 is isolated. 1, 2 and 7 are through, lower join and upper join.
    # Test timber and paper where those rails change, away from the posts and highlights.
    for slot, expected in [(0, [False, True, True, True, False]), (1, [True, False, True, False, True]),
                           (2, [False, False, True, False, True]), (7, [True, False, True, False, False])]:
        tile = cell(image, slot, size)
        sample = [min(tile.getpixel((size//4, y*size//128))[:3]) > 163 for y in (10, 26, 60, 88, 116)]
        require(sample == expected, f'Paper rail positions on {key} in slot {slot}')


def assemblies(archive, size, proof):
    # Positions read independently from SimpleLayoutHandler and FullLayoutHandler.
    # Last column includes an isolated cell, a fully joined interior and a three-way return.
    simple = (10, 9, 11, 0, 8, 1, 13, 1, 14, 12, 15, 8)
    full = (9, 10, 11, 0, 17, 18, 19, 18, 25, 26, 27, 6)
    windows = ['spruce_window_' + k + '_side' for k in
               ['bars', 'covered', 'diagonal', 'large', 'panes', 'rounded', 'slim', 'swirling', 'tiles']]
    stone = ['andesite_cut_polished', 'granite_cut_small_brick', 'scoria_cut_small_brick']
    stone += ['rose_quartz_' + k for k in ['bricks', 'chiseled', 'crushed', 'polished_block', 'squares', 'tiles']]
    for label, names in [('windows', windows), ('stone', stone)]:
        side = max(size, 64)
        page = Image.new('RGBA', (side*12+8, side*9+8), '#353746')
        for index, name in enumerate(names):
            member = PREFIX + 'block/' + name + '.png'
            atlas = Image.open(BytesIO(archive.read(member))).convert('RGBA')
            slots = simple if atlas.width == 4*size else full
            for i, slot in enumerate(slots):
                x = index%3 * (4*side + 4) + i%4 * side
                y = index//3 * (3*side + 4) + i//4 * side
                view = cell(atlas, slot, size).resize((side, side), Image.Resampling.NEAREST)
                page.alpha_composite(view, (x, y))
        page.save(proof / f'{label}-{size}.png')


def verify(stock, pack, output, size, models):
    def keys(archive, suffix):
        return {k[len(PREFIX):-len(suffix)] for k in archive.namelist()
                if k.startswith(PREFIX + 'block/') and k.endswith(suffix)}

    native = {'block/' + k for k in ['template', 'template-simple', 'template_overlay', 'template_overlay-simple']}
    sprites = keys(pack, '.png')
    require(len(sprites) == 196 and sprites == keys(stock, '.png') - native, 'Unexpected inventory')
    require(sprites - models == {'block/' + k + part for k in LOOSE for part in ['_side', '_end']}, 'Inactive art')
    require(models <= sprites, 'Missing art')
    metadata = keys(stock, '.png.mcmeta')
    require(len(metadata) == 115 and metadata == keys(pack, '.png.mcmeta'), 'Missing Fusion metadata')
    digest = sha256()
    layouts = Counter()
    cells = 0
    patterns, ends = set(), {}
    for key in sorted(sprites):
        member = PREFIX + key + '.png'
        raw = pack.read(member)
        require(raw == (output / 'png' / str(size) / member).read_bytes(), member)
        digest.update((key + '.png').encode() + b'\0' + sha256(raw).digest())
        image = Image.open(BytesIO(raw)).convert('RGBA')
        if key not in metadata:
            require(key.endswith('_end') and image.size == (size, size), key)
            require(image.getchannel('A').getextrema() == (255, 255), key)
            require(ends.setdefault(key.split('_window_')[0], raw) == raw, key)
            continue
        original = Image.open(BytesIO(stock.read(member))).convert('RGBA')
        sidecar = member + '.mcmeta'
        meta = json.loads(stock.read(sidecar))
        require(meta == json.loads(pack.read(sidecar)), sidecar)
        simple = meta['fusion'].get('layout') == 'simple'
        cols, rows = (4, 4) if simple else (8, 6)
        layouts['Simple' if simple else 'Full'] += 1
        require(image.size == (cols*size, rows*size), member)
        require(original.width == cols*16 and not original.crop((0, 16*rows, cols*16, original.height)).getbbox(), key)
        patterns.add(sha256(cell(image, 0, size).tobytes()).digest())
        for slot in range(cols * rows):
            source = cell(original, slot, 16)
            exported = cell(image, slot, size)
            if not source.getbbox():
                require(not simple and slot == 41 and not exported.getbbox(), 'Blank cell ' + key)
                continue
            cells += 1
            if '_window_' in key and '_covered_' not in key:
                require(exported.getchannel('A').getextrema() == (0, 255), f'Glazing {key} {slot}')
            else:
                require(exported.getchannel('A').getextrema() == (255, 255), f'Hole {key} {slot}')
        if '_window_covered_side' in key:
            covered_panels(image, size, key)
        if '_window_' in key and simple:
            # Independent slot indices from the SimpleLayoutHandler in Fusion 1.3.15a.
            samples = [edge_pixels(cell(image, i, size), True) for i in (1, 2, 5, 8, 9, 10, 11, 13)]
            samples += [edge_pixels(cell(image, i, size), False) for i in (1, 5, 7, 8, 12, 13, 14, 15)]
            for sample in samples:
                delta = sum(a != b for a, b in zip(sample, samples[0]))
                require(delta <= 3, f'Disconnected vertical seam on {key} ({delta} pixels)')
    require(len(ends) == len(set(ends.values())) == 9 and len(patterns) == 115, 'Repeated material')
    require(layouts == {'Simple': 73, 'Full': 42} and cells == 3142, 'Sheet count')
    print(size, len(sprites), 'PNGs,', cells, 'used cells,', digest.hexdigest())


def prepare(stock, parent, create, output, root, stock_saw):
    for entry in stock.namelist():
        if entry.startswith((BASE+'models/block/', BASE+'blockstates/')) and entry.endswith('.json'):
            stock.extract(entry, root)
    for name in ('stairs_top', 'inner_stairs_top', 'outer_stairs_top'):
        parent.extract('assets/rechiseled/models/block/' + name + '.json', root)
    for mode in ('horizontal', 'vertical'):
        create.extract(f'assets/create/models/block/mechanical_saw/{mode}.json', root)
    for size in [16, 128, 64]:
        folder = root / str(size)
        for entry in stock.namelist():
            if not entry.startswith(PREFIX) or not entry.endswith('.png') or 'template' in entry:
                continue
            data = stock.read(entry) if size == 16 else (output/NS/'png'/str(size)/entry).read_bytes()
            image = Image.open(BytesIO(data)).convert('RGBA')
            target = folder / entry
            target.parent.mkdir(parents=True, exist_ok=True)
            cell(image, 0, size).save(target)
        for name in ['gearbox_top', 'gearbox', 'andesite_casing_short', 'mechanical_saw_top',
                     'mechanical_saw_top_no_slot', 'encased_chain_drive']:
            entry = f'assets/create/textures/block/{name}.png'
            supplied = output / 'create' / 'png' / str(size) / entry
            data = create.read(entry) if size == 16 or stock_saw else supplied.read_bytes()
            target = folder / entry
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path, help='Root containing rechiseledcreate and create standalone outputs')
    parser.add_argument('jars', type=Path)
    parser.add_argument('--stairs', type=Path, help='Rechiseled 1.2.6 JAR')
    parser.add_argument('--evidence', type=Path)
    parser.add_argument('--stock-saw', action='store_true', help='Keep the external Create housings at stock')
    args = parser.parse_args()
    if args.evidence and not args.stairs:
        parser.error('Supply --stairs when requesting model comparisons')
    directory = args.output / NS
    with pinned(args.jars / JAR) as source:
        used = read_models(source)
        if args.evidence:
            args.evidence.mkdir(parents=True, exist_ok=True)
            assemblies(source, 16, args.evidence)
        for resolution in [128, 64]:
            with ZipFile(directory / 'dist' / f'Illustrated-{NS}-{resolution}x.zip') as archive:
                verify(source, archive, directory, resolution, used)
                if args.evidence:
                    assemblies(archive, resolution, args.evidence)
        if args.evidence:
            with TemporaryDirectory() as tmp, pinned(args.stairs) as other:
                with pinned(args.jars / 'create-1.21.1-6.0.10.jar') as create_jar:
                    if args.stock_saw:
                        print('Both external Create saw housings use the same stock textures in all views.')
                    prepare(source, other, create_jar, args.output, Path(tmp), args.stock_saw)
                tool = Path(__file__).with_name('rechiseledcreate-models.cjs')
                subprocess.run(['node', tool, tmp, args.evidence], check=True)
