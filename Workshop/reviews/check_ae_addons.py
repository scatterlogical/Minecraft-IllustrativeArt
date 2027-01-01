"""Verify the AE2 add-on model sheets against pinned JARs and save native flat assembly previews."""
import argparse
import json
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

from check_pilot import load, mask, require

PACKS = {
    'ae2addonlib': ('AdvancedAE-1.6.12-1.21.1.jar', 3),
    'arseng': ('arseng-2.1.1-beta.jar', 3),
    'merequester': ('merequester-neoforge-1.21.1-1.5.0.jar', 2),
    'expandedae': ('expandedae-2.1.1.jar', 61),
    'megacells': ('megacells-4.11.0.jar', 37),
}


def archive(mods, name):
    outer = mods / PACKS[name][0]
    if name == 'ae2addonlib':
        with ZipFile(outer) as advanced:
            return ZipFile(BytesIO(advanced.read('META-INF/jarjar/ae2addonlib-1.0.3-1.21.1.jar')))
    return ZipFile(outer)


def cells(jar, face, unit, output):
    # The second model layer must fill just the two missing columns of each of seven sleeves.
    sprites = {k: face('drive/cells/' + k) for k in ['standard_cell', 'standard_cell_tiers']}
    prefix = 'assets/megacells/models/block/drive/cells/'
    board = Image.new('RGBA', (35 * unit, 21 * unit), '#555266')
    pairs = set()
    for name in jar.namelist():
        if not name.startswith(prefix) or not name.endswith('.json'):
            continue
        model = json.loads(jar.read(name))
        if 'tier' not in model['textures']:
            continue
        occupied = []
        offsets = []
        for element in model['elements']:
            front = element['faces']['north']
            row = front['uv'][1]
            require(front['uv'] == [0, row, 6, row + 2], 'Incorrect sleeve UV')
            for side in ('up', 'down'):
                require(element['faces'][side]['uv'] == [6, row, 0, row + 2], 'Incorrect reverse UV')
            sprite = sprites[model['textures'][front['texture'][1:]].split('/')[-1]]
            occupied.append(sprite.crop(tuple(int(v * unit) for v in front['uv'])))
            offsets.append(int(row // 2))
        sleeve, tier = occupied
        require(not ImageChops.multiply(mask(sleeve), mask(tier)).getbbox(), 'Overlapping cartridge insert')
        sleeve.alpha_composite(tier)
        require(sleeve.getchannel('A').getextrema() == (255, 255), 'Gap in ' + name)
        y, x = offsets
        pairs.add((x, y))
        board.alpha_composite(sleeve, (x * 7 * unit, y * 3 * unit))
    require(len(pairs) == 35, 'Missing cell combination')
    if output:
        board.save(output / f'megacells-labels-{unit * 16}.png')


def processors(ns, face, rows, size, output):
    # CraftingCubeBakedModel takes the outer three units for open edges and the rest from the inner cube.
    edge = 3 * size // 16
    names = ['ring_corner', 'ring_side_hor', 'ring_side_ver']
    corner, horizontal, vertical = [face('crafting/' + name) for name in names]
    lights = [key for key in sorted(rows) if key.endswith('_light')]
    require(len(lights) == (6 if ns == 'megacells' else 20), 'Unexpected light count')
    board = Image.new('RGBA', (size * 5, size * ((len(lights) + 4) // 5)), '#544359')
    for i, name in enumerate(lights):
        sprite = face(name)
        layer = face('crafting/light_base')
        layer.alpha_composite(sprite.crop((0, 0, size, size)))
        for x in [0, size - edge]:
            for y in [0, size - edge]:
                tile = corner.crop((x, y, x + edge, y + edge))
                layer.paste(tile, (x, y))
            tile = vertical.crop((x, edge, x + edge, size - edge))
            layer.paste(tile, (x, edge))
            tile = horizontal.crop((edge, x, size - edge, x + edge))
            layer.paste(tile, (edge, x))
        require(layer.getchannel('A').getextrema() == (255, 255), 'Open seam on ' + name)
        board.alpha_composite(layer, ((i % 5) * size, (i // 5) * size))
    if output:
        board.save(output / f'{ns}-formed-{size}.png')


def check(render, jar, ns, size, output):
    folder = render / 'png' / str(size)
    catalogue = render / 'catalog.json'
    root = f'assets/{ns}/textures/block/'
    rows = {r['key'][6:]: r for r in json.loads(catalogue.read_text()) if r['ns'] == ns
            and r['key'].startswith('block/')}
    keys = {k[len(root):-4] for k in jar.namelist() if k.startswith(root) and k.endswith('.png')}
    require(len(rows) == PACKS[ns][1] and rows.keys() == keys, 'Incorrect scope for ' + ns)

    def face(key):
        return load(folder / (root + key + '.png'))

    frame_count = 0
    for key, row in rows.items():
        name = root + key + '.png'
        original = load(BytesIO(jar.read(name)))
        result = face(key)
        meta = json.loads(jar.read(name + '.mcmeta')) if name + '.mcmeta' in jar.namelist() else {}
        require(meta == (row.get('mcmeta') or {}), 'Incorrect playback on ' + name)
        width = size * (2 if key == 'water_flowing' else 1)
        require(result.size == (width, width * original.height // original.width), 'Wrong dimensions on ' + name)
        expected = original.resize(result.size, Image.Resampling.NEAREST)
        diff = ImageChops.difference(mask(result), mask(expected))
        require(not diff.getbbox(), 'Unexpected UV footprint on ' + name)
        if ns == 'ae2addonlib':
            require(result.getchannel('A').getextrema() == original.getchannel('A').getextrema(), 'Fluid opacity')
            for band in 'GB':
                require(not ImageChops.difference(result.getchannel('R'), result.getchannel(band)).getbbox(),
                        'Fluid acquired a baked tint')
        if 'animation' in meta:
            frame_count += result.height // width
    if ns == 'megacells':
        cells(jar, face, size // 16, output)
    if ns in ('megacells', 'expandedae'):
        processors(ns, face, rows, size, output)
    print(ns, size, len(rows), 'paths and threshold masks,', frame_count, 'animation frames')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('render', type=Path)
    parser.add_argument('mods', type=Path)
    parser.add_argument('--pack', choices=PACKS)
    parser.add_argument('--proof', type=Path)
    args = parser.parse_args()
    if args.proof:
        args.proof.mkdir(parents=True, exist_ok=True)
    for pack in [args.pack] if args.pack else PACKS:
        with archive(args.mods, pack) as source:
            for resolution in (128, 64):
                check(args.render, source, pack, resolution, args.proof)
