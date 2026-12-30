"""Check distinct inventory states in both release masters, or pass --packs to check individual ZIPs."""

import argparse
from io import BytesIO
from itertools import combinations
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops


# Use the assembled layers when the base PNG is intentionally shared between variants.
FAMILIES = {
    'actuallyadditions': [
        'drill_upgrade_five_by_five drill_upgrade_three_by_three',
        'palis_crystal palis_crystal_shard',
        'void_crystal void_crystal_shard',
    ],
    'waystones': ['attuned_shard crumbling_attuned_shard'],
    'crafting_on_a_stick': ['anvil chipped_anvil damaged_anvil'],
    'allthemodium': ['allthemodium_dust unobtainium_allthemodium_alloy_dust'],
    'iceandfire': [
        'dragon_sword hippocampus_slapper',
        'ambrosia jar_4',
        'cooked_rice_with_ice_dragon_meat ice_stew',
        'dragon_debug_stick dragon_stick',
        'dread_knight_sword dread_sword',
        'stymphalian_bird_feather stymphalian_bird_feather_bundle',
    ],
    'structurize': ['buildtoolplusplus sceptersteel'],
    'modularrouters': [
        'module/module_layer0+module/module_layer1 module/module_layer0+module/module_layer1+module/player_module',
    ],
    'sushigocrafting': ['ingredient/sesame_seed sesame_seeds'],
    'herbsandharvest': [
        'mayo ranch whipped_cream',
        'caravane caravane_wedge',
        'chevre chevre_wedge',
        'feta feta_wedge',
        'ricotta ricotta_wedge',
        'chicken_dumplings chicken_noodle_soup chicken_rice chicken_rice_soup',
        'egg_fried eggs_fried',
        'lemon_fruit_sapling peach_fruit_sapling orange_fruit_sapling plum_fruit_sapling',
        'oats oats_item rice rice_item',
        'pea_pot pea_soup_pot',
        'pear spiced_pears',
        'wellington wellington_plate_plain',
    ],
    'extended_industrialization': [
        'composted_manure_bucket manure_bucket',
        'electric_mining_drill ultimate_laser_drill',
        'nano_chestplate_overlay nano_gravichestplate_overlay nano_quantum_chestplate_overlay',
        'nano_helmet_overlay nano_quantum_helmet_overlay nyano_helmet_overlay nyano_quantum_helmet_overlay',
        'nano_quantum_helmet_quantum_overlay nyano_quantum_helmet_quantum_overlay',
        'nano_quantum_saber_overlay nano_saber_overlay',
        *[f'nano_{piece}+nano_{piece}_overlay nano_quantum_{piece}+nano_quantum_{piece}_overlay'
          for piece in ('leggings', 'boots', 'chestplate', 'helmet')],
    ],
}


def layers(archive, namespace, recipe, size):
    base = None
    for key in recipe.split('+'):
        path = f'assets/{namespace}/textures/item/{key}.png'
        with Image.open(BytesIO(archive.read(path))) as source:
            if source.size != (size, size):
                raise AssertionError(f'{path} dimensions {source.size} at {size}x')
            layer = source.convert('RGBA')
        if not layer.getchannel('A').getbbox():
            raise AssertionError(f'{path} is empty')
        base = layer if base is None else Image.alpha_composite(base, layer)
    return base.convert('RGBa')


def verify(archive, namespace, size):
    checked = 0
    for group in FAMILIES[namespace]:
        icons = {key: layers(archive, namespace, key, size) for key in group.split()}
        for left, right in combinations(icons, 2):
            delta = ImageChops.difference(icons[left], icons[right])
            # Reject changes limited to hidden RGB, encoder noise or a few individual pixels.
            count = max(sum(channel.histogram()[32:]) for channel in delta.split())
            if count < size * size / 200:
                raise AssertionError(f'{size}x {namespace}:{left} too similar to {right}, {count} pixels')
            checked += 1
    return checked


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('release', type=Path, nargs='?', default=Path(__file__).resolve().parents[1] / 'out/all')
    parser.add_argument('--packs', action='store_true', help='Read each standalone pack instead of the combined ZIP')
    args = parser.parse_args()
    for size in (64, 128):
        total = 0
        if args.packs:
            for namespace in FAMILIES:
                with ZipFile(args.release / f'{size}x/Illustrated-{namespace}-{size}x.zip') as archive:
                    total += verify(archive, namespace, size)
        else:
            with ZipFile(args.release / f'Illustrated-All-{size}x.zip') as archive:
                total = sum(verify(archive, namespace, size) for namespace in FAMILIES)
        print(f'{size}x verified {total} item comparisons across {len(FAMILIES)} namespaces')


if __name__ == '__main__':
    main()
