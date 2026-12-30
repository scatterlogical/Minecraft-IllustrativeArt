"""Regression checks for glass on the cutout layer. Supply a release directory or use --renders."""

import argparse
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import Image


COUNTS = dict(bibliocraft=2, chipped=105, excessive_utilities=59, oritech=5, railcraft=60, securitycraft=1,
              forbidden_arcanus=3, naturesaura=1)
CABINETS = {'display_case_glass': (0, 0, 10, 12), 'fancy_crafter_glass': (0, 0, 12, 6)}
CONNECTED = {
    'carved_glass', 'edged_glass', 'ethereal_glass', 'glass_bricks', 'golden_edged_glass', 'heart_glass',
    'ineffable_glass', 'inverted_ethereal_glass', 'inverted_ineffable_glass', 'obsidian_glass', 'patterned_glass',
    'redstone_glass', 'swirling_glass', 'thickened_glass',
}
SEPARATE_RECIPES = {
    'glass/fancy_leaded_glass', 'glass/large_diamond_leaded_glass', 'glass/lead_woven_glass',
    'glass/oak_snowflake_glass', 'glass/vertical_leaded_glass',
}


def selected(namespace, key):
    if namespace == 'bibliocraft':
        return key in CABINETS
    if namespace == 'chipped':
        return (key.startswith(('glass/', 'glass_pane/')) or '_door/glass_' in key) and key not in SEPARATE_RECIPES
    if namespace == 'excessive_utilities':
        kind, _, mode = key.partition('/')
        return key == 'square_glass' or (kind in CONNECTED and mode != 'empty')
    if namespace == 'forbidden_arcanus':
        return key in ('deorum_glass', 'runic_glass', 'dark_runic_glass')
    if namespace == 'naturesaura':
        return key == 'aura_timer_glass_top'
    if namespace == 'oritech':
        return key.startswith('industrial_glass_block/')
    if namespace == 'railcraft':
        return '_strengthened_glass_' in key and not key.startswith('white_')
    return key == 'reinforced_glass'


def check(namespace, key, image, size):
    if image.size != (size, size):
        raise ValueError(f'{namespace}:{key} unexpected dimensions {image.size}')
    alpha = image.convert('RGBA').getchannel('A')
    # At an alpha threshold of 0.1, a translucent sheet can become a fully opaque face.
    coverage = sum(alpha.histogram()[26:]) / (size * size)
    if not .002 < coverage < .95:
        raise ValueError(f'{namespace}:{key} has {coverage:.2%} coverage at {size}x')
    bounds = (1, 1, 15, 15) if key == 'aura_timer_glass_top' else CABINETS.get(key)
    if namespace == 'chipped' and key.startswith('glass_pane/'):
        bounds = (7, 0, 9, 16)
    if bounds and alpha.getbbox() != tuple(value * size // 16 for value in bounds):
        raise ValueError(f'{namespace}:{key} changed UV region to {alpha.getbbox()}')
    if namespace == 'oritech' or key.startswith('thickened_glass/'):
        mode = key.split('/')[-1]
        horizontal = alpha.getpixel((size // 2, 0)) >= 26
        vertical = alpha.getpixel((0, size // 2)) >= 26
        if horizontal != (mode in ('horizontal', 'particle')) or vertical != (mode in ('vertical', 'particle')):
            raise ValueError(f'{namespace}:{key} incorrect connected borders')


def check_group(namespace, size, names, read):
    prefix = f'assets/{namespace}/textures/block/'
    count = 0
    for name in names:
        if not name.startswith(prefix) or not name.endswith('.png'):
            continue
        key = name[len(prefix):-4]
        if not selected(namespace, key):
            continue
        with Image.open(BytesIO(read(name))) as image:
            check(namespace, key, image, size)
        count += 1
    if count != COUNTS[namespace]:
        raise ValueError(f'Expected {COUNTS[namespace]} cutouts for {namespace}, found {count}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('release', type=Path, nargs='?', default=Path(__file__).resolve().parents[1] / 'out/all')
    parser.add_argument('--renders', type=Path, help='Workshop render directory containing png/64 and png/128')
    args = parser.parse_args()
    for size in (64, 128):
        for namespace in COUNTS:
            if args.renders:
                root = args.renders / 'png' / str(size)
                files = (root / 'assets' / namespace / 'textures/block').rglob('*.png')
                names = (file.relative_to(root).as_posix() for file in files)
                check_group(namespace, size, names, lambda name: (root / name).read_bytes())
            else:
                with ZipFile(args.release / f'{size}x/Illustrated-{namespace}-{size}x.zip') as archive:
                    check_group(namespace, size, archive.namelist(), archive.read)
        print(f'{size}x verified {sum(COUNTS.values())} glass cutouts in {len(COUNTS)} packs')


if __name__ == '__main__':
    main()
