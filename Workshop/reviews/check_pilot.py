"""Check already rendered pilot outputs and optionally save flat assemblies for visual inspection.

Run with Python, Pillow, a workshop render directory and the folder holding the matching mod JARs.
The --proof directory receives native-resolution PNGs. These are 2D checks, not client screenshots.
"""
import argparse
import json
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops, ImageOps


def require(result, message):
    if not result:
        raise ValueError(message)


def load(png):
    with Image.open(png) as image:
        return image.convert('RGBA')


def mask(image):
    return image.getchannel('A').point(lambda opacity: 255 if opacity >= 128 else 0)


def union(layers):
    result = mask(layers[0])
    for layer in layers[1:]:
        result = ImageChops.lighter(result, mask(layer))
    return result


def check(size, folder, ae, dyes, proof):
    root = folder / 'png' / str(size) / 'assets'

    def face(name, namespace='ae2'):
        return load(root / namespace / 'textures/block' / (name + '.png'))

    def frame(name, index=0):
        return face(name).crop((0, size * index, size, size * (index + 1)))

    def check_shape(namespace, key, archive):
        path = f'assets/{namespace}/textures/block/{key}.png'
        original = load(BytesIO(archive.read(path)))
        generated = face(key, namespace)
        if namespace == 'dyenamicsandfriends' and key.endswith(('_open_top', '_open_bottom')):
            # Free edges can run between texel centres. Preserve the opening at every original cell.
            sampled = generated.resize(original.size, Image.Resampling.BOX)
            require(mask(sampled).tobytes() == mask(original).tobytes(), f'{path} changed opening at {size}')
            return
        target = original.resize(generated.size, Image.Resampling.NEAREST)
        require(mask(target).tobytes() == mask(generated).tobytes(), f'{path} changed UV footprint at {size}')

    catalogue = folder / 'catalog.json'
    if not catalogue.exists():
        catalogue = folder / 'ae2.json'
    require(catalogue.exists(), 'No render catalogue with animation metadata')
    catalogue_rows = json.loads(catalogue.read_text())
    checked = 0
    for record in catalogue_rows:
        if record['ns'] != 'ae2' or not record['key'].startswith('block/'):
            continue
        path = 'assets/ae2/textures/' + record['key'] + '.png'
        if path + '.mcmeta' not in ae.namelist():
            continue
        expected = json.loads(ae.read(path + '.mcmeta'))['animation']
        require(record['mcmeta']['animation'] == expected, 'Timeline mismatch on ' + path)
        stock = load(BytesIO(ae.read(path)))
        generated = load(root.parent / path)
        require(stock.height * size == generated.height * stock.width, 'Frame count changed on ' + path)
        for i in range(stock.height // stock.width):
            def used(image):
                unit = image.width
                return bool(image.crop((0, i * unit, unit, i * unit + unit)).getbbox())
            require(used(stock) == used(generated), 'Flash phase mismatch on ' + path)

        checked += 1
    require(checked == 23, 'Incomplete animation evidence')
    for name in ['charger', 'crank', 'crg', 'drive/drive_cells', 'inscriber', 'quartz_fixture', 'tiny_tnt',
                 'skychest', 'skyblockchest', 'chest/details', 'chest/front', 'chest/top', 'chest/lights_off',
                 'chest/lights_on_bright', 'chest/lights_on_medium', 'chest/lights_on_dark']:
        check_shape('ae2', name, ae)
    for bits in range(1, 16):
        check_shape('ae2', f'glass/quartz_glass_frame{bits:04b}', ae)
    for name in ['controller', 'controller_column', 'controller_inside_a', 'controller_inside_b']:
        casing = face(name + '_powered')
        wire = name.split('_inside')[0]
        require(mask(casing).getextrema() == (0, 255), f'{name} would occlude its first pass')
        overlays = [face(wire + '_conflict')] + [frame(wire + '_lights', i) for i in range(12)]
        for overlay in overlays:
            require(union([casing, overlay]).getextrema() == (255, 255), f'{name} uncovered conductor')
    for kind in ['chest', 'crafting/monitor']:
        prefix = 'chest/lights_on_' if kind == 'chest' else 'crafting/monitor_light_'
        masks = [face(prefix + k) for k in ['bright', 'medium', 'dark']]
        occupied = union(masks).histogram()[255]
        side = 10 if kind == 'chest' else 8
        require(occupied == (size * side // 16) ** 2, f'{kind} incomplete tint')
        require(sum(mask(image).histogram()[255] for image in masks) == occupied, f'{kind} tint overlap')
    for suffix in ['', '_end', '_spanned']:
        prefix = 'spatial_pylon/'
        for light in ['dim', 'red']:
            masks = [face(prefix + kind + suffix) for kind in ['base', light]]
            require(union(masks).getextrema() == (255, 255), 'Pylon gap')
            require(sum(mask(image).histogram()[255] for image in masks) == size ** 2, 'Pylon overlap')

    names = [Path(path).stem for path in dyes.namelist()
             if path.startswith('assets/another_furniture/textures/block/curtain/') and path.endswith('.png')]
    require(len(names) == 18, 'Unexpected curtain palette')
    for dye in names:
        check_shape('another_furniture', 'curtain/' + dye, dyes)
        for part in ['closed_top', 'closed_bottom', 'open_top', 'open_bottom', 'middle']:
            check_shape('dyenamicsandfriends', 'another_furniture/curtain/' + dye + '_' + part, dyes)
        prefix = 'another_furniture/curtain/' + dye + '_open_'
        top = mask(face(prefix + 'top', 'dyenamicsandfriends'))
        lower = mask(face(prefix + 'bottom', 'dyenamicsandfriends'))
        require(top.crop((0, size-1, size, size)).tobytes() == lower.crop((0, 0, size, 1)).tobytes(),
                f'Gap at gathered seam for {dye} at {size}')

    if not proof:
        return
    proof.mkdir(parents=True, exist_ok=True)
    board = Image.new('RGBA', (size * 8, size * 4), '#343443')

    def paste(x, y, *layers):
        for layer in layers:
            board.alpha_composite(layer, (x * size, y * size))

    for i, shape in enumerate(['', '_column', '_inside_a', '_inside_b']):
        key = 'controller' + shape
        wire = key.split('_inside')[0]
        paste(i, 0, frame(wire + '_lights', 7), face(key + '_powered'))
        if i >= 2:
            paste(i, 1, face(wire + '_conflict'), face(key + '_powered'))
    for i, bits in enumerate([9, 3, 12, 6]):
        paste(4 + i % 2, i // 2, face('glass/quartz_glass_' + 'abcd'[i]), face(f'glass/quartz_glass_frame{bits:04b}'))
    for i, mode in enumerate(['closed', 'open']):
        for j, part in enumerate(['top', 'bottom']):
            key = f'another_furniture/curtain/cherenkov_{mode}_{part}'
            panel = face(key, 'dyenamicsandfriends')
            paste(6, i * 2 + j, panel)
            paste(7, i * 2 + j, ImageOps.mirror(panel))
    for x, light in enumerate(['dim', 'red']):
        for y, suffix in enumerate(['_end', '_spanned', '_end']):
            for component in ['base', light]:
                layer = face('spatial_pylon/' + component + suffix)
                paste(x, y + 1, ImageOps.flip(layer) if y == 0 else layer)
    for x, name in enumerate(['quantum_ring_light', 'quantum_ring_light_corner']):
        paste(2 + x, 2, face('quantum_ring'), frame(name, 8))
    for x, part in enumerate(['side', 'bottom', 'top']):
        paste(2 + x, 3, frame('mysterious_cube_core', 1), frame('mysterious_cube_' + part, 11))
    paste(4, 2, face('crafting/light_base'), face('crafting/16k_storage_light'))
    paste(5, 2, face('worm_farm_top', 'aquaculture'), face('worm_farm_compost', 'aquaculture'))
    paste(5, 3, face('flint_block', 'allthecompressed'), face('layer_6', 'allthecompressed'))
    board.save(proof / f'pilot-{size}.png')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('render', type=Path)
    parser.add_argument('mods', type=Path)
    parser.add_argument('--proof', type=Path)
    args = parser.parse_args()
    with ZipFile(args.mods / 'appliedenergistics2-19.2.17.jar') as ae, \
            ZipFile(args.mods / 'dyenamicsandfriends-1.21.1-2.2.2.jar') as dyes:
        for size in [64, 128]:
            check(size, args.render, ae, dyes, args.proof)
            print('Pilot UV and overlay checks passed at', size)


if __name__ == '__main__':
    main()
