"""Verify Macaw's Holidays against the pinned NeoForge JAR."""
from argparse import ArgumentParser
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageStat

from holiday_models import Models, check, inspect, region, views


MOD = 'mcwholidays'
JAR = 'mcw-holidays-1.1.2-mc1.21.1neoforge.jar'
HASH = 'f972b8d62ce77539129015732eb2e2d2d600cc036bf2cfbd7491b9d66e199350'
CHRISTMAS = 'christmas/'
SAMPLES = [(CHRISTMAS + model, side) for model in [
    'red_present', 'big_green_present', 'couple_blue_presents',
    'red_ornament', 'single_bell', 'couple_bells', 'garland_straight', 'garland_inner',
    'colorful_string_lights', 'colorful_string_lights_on', 'colorful_tiny_string_lights_on', 'snowman',
    'snowman_grinch', 'red_decorated_christmas_tree_top', 'red_decorated_christmas_tree_bottom'
] for side in ('north', 'up')] + [(key, side) for key in [
    'single_potion', 'three_potions', 'bat_awake', 'bat_sleeping', 'medium_pumpkin', 'ghost'
] for side in ('north', 'south')]


def verify(models, images, animations):
    check(len(animations) == 7 and len(images) == 203, 'Inventory')
    check(len(models.models) == 488 and len(models.states) == 334, 'Unexpected models')
    for uv in ((6, 7, 10, 11), (6, 12, 10, 16)):
        check(region(images['green_potion'], uv).getchannel('A').getextrema() == (255, 255), 'Potion end caps')
    for key, frames in animations.items():
        check(len(frames) == 2, key + ' frames')
        plain = images[key[:-3]]
        wire = (12, 0, 16, 16)
        for frame in frames:
            check(region(plain, wire).tobytes() == region(frame, wire).tobytes(), key + ' lead')
        for x in range(3):
            for y in range(2):
                box = (x * 4, y * 8, x * 4 + 4, y * 8 + 5)
                first, second = [ImageStat.Stat(region(f.convert('L'), box)).mean[0] for f in frames]
                sign = 0 if key == 'christmas_lights_on' and x == 1 else 1 if x == 2 else -1
                check((first - second) * sign > 10 if sign else first == second, key + ' twinkle')
    lights = {k: v for k, v in models.states.items() if k.endswith('_string_lights')}
    check(len(lights) == 21, 'String light count')
    for name, state in lights.items():
        for predicate, part in state['variants'].items():
            check(('twinkle=true' in predicate) == part['model'].endswith('_on'), name)
    for kind in ('grass', 'fern'):
        top, bottom = [images['snowy_' + kind + '_' + part] for part in ['top', 'bottom']]
        edge = top.height - 1
        check(any(top.getpixel((x, edge))[3] > 128 and bottom.getpixel((x, 0))[3] > 128
                  for x in range(top.width)), kind + ' split stem')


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
                source, images, animations = inspect(archive, MOD, pack, models, size, [])
                verify(models, images, animations)
                if args.evidence:
                    args.evidence.mkdir(exist_ok=True, parents=True)
                    views(models, SAMPLES, images, size, args.evidence / f'h-model-{size}.png')
                    if size == 128:
                        views(models, SAMPLES, source, size, args.evidence / 'h-model-stock.png')
                    cycles = Image.new('RGB', (size * 7, size * 3), '#69676a')
                    for x, (key, frames) in enumerate(sorted(animations.items())):
                        for y, sprite in enumerate([images[key[:-3]], *frames]):
                            cycles.paste(sprite, (x * size, y * size), sprite)
                    cycles.save(args.evidence / f'h-twinkle-{size}.png')


if __name__ == '__main__':
    main()
