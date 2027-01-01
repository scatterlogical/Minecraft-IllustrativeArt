"""Compare real Merrymaking UVs, animation envelopes, mounted item masks and present wraps."""
from argparse import ArgumentParser
from collections import Counter
from hashlib import sha256
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageStat

from holiday_models import Models, check, inspect, region

MOD = 'merrymaking'
JAR = 'merrymaking-1.21.1-17.jar'
HASH = '2621f14d0eaddc3d58b025d807941136920921142739a6d6f3bbc575dbdd1064'
ITEMS = ['item/' + name for name in [
    'apple', 'potato_carrots', 'berry_string', 'mug', 'mint_cocoa', 'gift_bow', 'gift_bow_magenta',
    'gift_bow_green', 'gift_bow_yellow', 'gift_bow_white', 'gift_bow_cyan'
]]
SAMPLES = [('lights/' + family + '/' + family + '_multi_' + suffix, 'north') for family, suffixes in [
    ('classic', ['horizontal', 'cap', 'horizontal_corner_left', 'vertical_left', 'diagonal_left_1']),
    ('mini', ['horizontal', 'cap', 'corner_left', 'vertical_left', 'diagonal_left'])
] for suffix in suffixes]
SAMPLES += [(name, 'north') for name in [
    'lights/icicle/icicle_multi_horizontal', 'lights/twinkling/twinkling_icicle_multi_cap',
    'lights/twinkling/twinkling_icicle_lights_horizontal', 'garland/garland_horizontal',
    'garland/multi/garland_horizontal_multi', 'garland/multi/garland_multi_corner_left',
    'garland/multi/garland_multi_diagonal_left', 'garland/multi/garland_vertical_multi_left',
    'wreath/wreath_multi_lights', 'lamp_post/lamp_post', 'lamp_post/lamp_post_on'
]]
SAMPLES += [('doors/oak/wreath_multi_oak_door_top_left', 'east'), ('mantel_deco/mantel_deco_joy', 'south'),
            ('mantel_deco/mantel_deco_gingerbread_house', 'south')]
SAMPLES += [(name, 'up') for name in [
    'tray/harvest_tray', 'tray/cookie_tray', 'tray/chicken_dinner', 'tray/ham_dinner', 'mug/mug_pepp_cocoa_block',
    'kwanzaa/mkeka/mkeka', 'stand/christmas_tree_stand', 'fireplace/fireplace_logs', 'fireplace/fireplace_logs_burned',
    'fireplace/fireplace_logs_on', 'desserts/fruitcake/fruitcake', 'desserts/fruitcake/fruitcake_4'
]]
SAMPLES += [('hanukkah/dreidel', side) for side in ('north', 'east', 'south', 'west')]
SAMPLES += [('desserts/fruitcake/fruitcake' + part, 'north') for part in ('', '_4')]
SAMPLES += [('present/present_' + str(i), side) for side in ('north', 'up') for i in range(1, 13)]
SAMPLES += [(name, 'south') for name, side in SAMPLES[:18]]
SAMPLES += [(name, 'up') for name in ['tray/harvest_tray7', 'tray/ham_dinner8', 'tray/cookie_tray7',
                                      'tray/chicken_dinner8', 'tray/quartz_platter', 'desserts/fruitcake/fruitcake_6']]


def inspect_cycles(archive, animations):
    check(Counter(map(len, animations.values())) == {7: 14, 1: 9}, 'Animation cells')
    for name, frames in animations.items():
        if len(frames) == 1:
            continue
        sprite = Image.open(BytesIO(archive.read(f'assets/{MOD}/textures/block/{name}.png'))).convert('RGBA')
        original = [sprite.crop((0, 16 * i, 16, 16 * i + 16)) for i in range(7)]
        for frame in frames:
            check(frame.getchannel('A').getextrema() == (0, 255), name + ' alpha')
            if 'multi' in name:
                for i in range(7):
                    x, y = 5 * (i % 3), 5 * (i // 3)
                    check(region(frame, (x + 1, y + 1, x + 3, y + 3)).getbbox(), name + ' empty slot')

        def intensity(image):
            background = Image.new('RGB', image.size)
            background.paste(image, (0, 0), image)
            return ImageStat.Stat(background.convert('L')).mean[0]

        levels = [intensity(im) for im in original]
        actual = [intensity(im) for im in frames]
        for i in range(7):
            for j in range(7):
                if levels[i] - levels[j] > max(levels) * 0.21:
                    check(actual[i] > actual[j], (name, i, j, levels, actual))


def verify(models, source, images, animations):
    check(len(models.models) == 1403 and len(models.states) == 467, 'Model census')
    check(len(images) == 203 and len(animations) == 23, 'Inventory')
    mounts = {name for name in models.rectangles if name.startswith('item/')}
    check(mounts == set(ITEMS), 'Mounted props')
    for name in ITEMS + [k for k in images if k.startswith('food/') and k != 'food/sweet_potato_pie']:
        alpha = source[name].getchannel('A').resize(images[name].size, Image.Resampling.NEAREST)
        if name == 'food/gingerbread_cookie':
            # A quarter texel of extra crust covers the fractional side and underside UVs of the tray.
            unit = alpha.width // 16
            alpha.paste(255, (19 * unit // 4, unit // 2, 5 * unit, unit))
        check(alpha.point(lambda a: 255 if a else 0).tobytes() == images[name].getchannel('A').tobytes(), name)
    for name, box in [('wreath/wreath', (2, 2, 14, 4.9)), ('wreath/wreath', (2, 2, 4.9, 14)),
                      ('leaves/tree_leaves', (0, 0, 3, 3))]:
        check(region(images[name], box).getchannel('A').getextrema() == (255, 255), (name, box))
    check(len({images['present/present_' + str(i)].tobytes() for i in range(1, 21)}) == 20, 'Wrapping designs')
    variants = models.states['present']['variants']['']
    check(len(variants) == 11, 'Gift models')
    for variant in variants:
        model = models.resolve(variant['model'][len(models.prefix):])
        for element in model['elements']:
            for face in element['faces'].values():
                key = models.texture(model, face)
                if key.startswith('present/'):
                    check(region(images[key], face['uv']).getchannel('A').getextrema() == (255, 255), key)
    cord = images['lights/white_wire_flat']
    for x, y in [(3, 11), (6, 5), (10, 14), (13, 9)]:
        check(region(cord, (x - 0.65, y - 1, x + 0.65, y)).getbbox(), (x, y))


def evidence(models, textures, size, destination):
    pad = size // 4
    cell = size + 2 * pad
    proof = Image.new('RGB', (cell * 6, cell * ((len(SAMPLES) + 5) // 6)), '#777780')
    for i, (key, face) in enumerate(SAMPLES):
        sprite = models.view(key, face, textures, size, pad)
        check(sprite.getbbox(), key + ' ' + face)
        proof.paste(sprite, (i % 6 * cell, i // 6 * cell), sprite)
    proof.save(destination)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('render', type=Path)
    parser.add_argument('jars', type=Path)
    parser.add_argument('--evidence', type=Path)
    args = parser.parse_args()
    path = args.jars / JAR
    check(sha256(path.read_bytes()).hexdigest() == HASH, 'Unexpected input jar')
    with ZipFile(path) as archive:
        models = Models(archive, MOD)
        for size in (128, 64):
            with ZipFile(args.render / 'dist' / f'Illustrated-{MOD}-{size}x.zip') as pack:
                source, images, animations = inspect(archive, MOD, pack, models, size, ['blank', 'nullblocktex'], ITEMS)
                inspect_cycles(archive, animations)
                verify(models, source, images, animations)
                if args.evidence:
                    args.evidence.mkdir(exist_ok=True, parents=True)
                    evidence(models, images, size, args.evidence / f'm-model-{size}.png')
                    if size == 128:
                        evidence(models, source, size, args.evidence / 'm-model-stock.png')
                    cycles = Image.new('RGB', (size * 7, size * 14), '#69676a')
                    for y, frames in enumerate(fs for key, fs in sorted(animations.items()) if len(fs) > 1):
                        for x, sprite in enumerate(frames):
                            cycles.paste(sprite, (x * size, y * size), sprite)
                    cycles.save(args.evidence / f'm-twinkle-{size}.png')


if __name__ == '__main__':
    main()
