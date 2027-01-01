"""Verify rendered More Mekanism Machines faces against 1.4.1 and inspect the factory light joins."""
import argparse
import json
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

from check_pilot import load, mask, require

# Both are ModelPart sheets. The three OBJ quads consume only the screen sprites.
MODEL_IMAGES = {
    'block/large_machine/large_wind_generator/base': 'large_wind_generator',
    'block/large_machine/solar_heat_generator/solar_heat_generator': 'solar_heat_generator',
}


def check(render, archive, size, mechanism, proof):
    root = render / 'png' / str(size)
    rows = {row['key']: row for row in json.loads((render / 'catalog.json').read_text())
            if row['ns'] == 'mekmm' and row['key'].startswith('block/')}
    prefix = 'assets/mekmm/textures/'
    names = {path[len(prefix):-4] for path in archive.namelist()
             if path.startswith(prefix + 'block/') and path.endswith('.png')}
    require(names == rows.keys() and len(names) == 212, 'Missing block route')
    exact = 0
    animation_frames = []
    animations = 0

    def face(key):
        return load(root / (prefix + key + '.png'))

    for key, row in rows.items():
        path = prefix + key + '.png'
        if key in MODEL_IMAGES:
            path = 'assets/mekmm/render/' + MODEL_IMAGES[key] + '.png'
        original = load(BytesIO(archive.read(path)))
        result = face(key)
        meta = json.loads(archive.read(path + '.mcmeta')) if path + '.mcmeta' in archive.namelist() else {}
        require(meta == (row.get('mcmeta') or {}), 'Metadata changed on ' + key)
        width = size
        if key in MODEL_IMAGES or key.endswith('/base'):
            width = original.width * size // 64
        require(result.size == (width, original.height * width // original.width), 'Wrong dimensions on ' + key)
        if 'animation' in meta:
            animations += 1
            frames = [result.crop((0, top, width, top + width)) for top in range(0, result.height, width)]
            require(len(set(f.tobytes() for f in frames)) > 1, 'No motion on ' + key)
            animation_frames.extend(frames)
        source = mask(original.resize(result.size, Image.Resampling.NEAREST))
        diff = ImageChops.difference(mask(result), source)
        if not diff.getbbox():
            exact += 1
        elif key == 'block/planting_station/example_plant':
            u = size // 16
            left, top, right, bottom = result.getbbox()
            require(left < u and top < u and 7 * u < right <= 8 * u and bottom == 9 * u, 'Plant outside crossed UV')
            require(mask(result).histogram()[255] > 25 * u * u, 'Sparse plant')
        elif size == 64 and key.endswith('/screen_cmd'):
            require(diff.getbbox() == (0, 32, 48, 33), 'Difference outside half-pixel screen bleed on ' + key)
        else:
            raise ValueError('Unexpected occupied region on ' + key)
    require(animations == 13 and len(animation_frames) == 71, 'Animation counts changed')
    print(size, len(rows), 'paths,', exact, 'identical threshold masks,', animations, 'strips,',
          len(animation_frames), 'frames')
    if proof:
        proof.mkdir(parents=True, exist_ok=True)
        strip = Image.new('RGBA', (10 * size, 8 * size), '#434450')
        for i, frame in enumerate(animation_frames):
            strip.alpha_composite(frame, ((i % 10) * size, (i // 10) * size))
        strip.save(proof / f'mekmm-animation-{size}.png')
    if mechanism:
        lamps = load(mechanism / 'png' / str(size) / 'assets/mekanism/textures/block/factory/led.png')
        check_leds(face, rows, lamps, size, proof)


def check_leds(face, rows, lamps, size, proof):
    u = size // 16
    board = Image.new('RGBA', (8 * size, 6 * size), '#664559')
    keys = sorted(k[:-5] for k in rows if k.startswith('block/factory/') and k.endswith('_front'))
    require(len(keys) == 16, 'Missing factory')
    for i, base in enumerate(keys):
        offset = {'planting': 1, 'centrifuging': 2}.get(base.split('/')[2], 0)
        lid, front = ('top_2', 'front2') if offset else ('top', 'front')
        for name, row, y in [(lid, 0, 15), (front, 1, offset)]:
            panel = face(base + name)
            bounds = (5 * u, y * u, 11 * u, (y + 1) * u)
            require(not panel.crop(bounds).getbbox(), 'Obstructed lamp on ' + base + name)
            for tier in range(4):
                source = lamps.crop((0, tier * u, 6 * u, (tier + 1) * u))
                require(mask(source).getextrema() == (255, 255), 'Gap at tier ' + str(tier))
                if tier == i % 4:
                    panel.alpha_composite(source, bounds[:2])
            board.alpha_composite(panel, (i % 8 * size, (i // 8 * 3 + row) * size))
        lower = face(base + ('front' if offset else 'west' if 'oxidizing' in base else 'side'))
        board.alpha_composite(lower, (i % 8 * size, (i // 8 * 3 + 2) * size))
    print(size, '16 factory lamp pairs with four tiers')
    if proof:
        board.save(proof / f'mekmm-lamps-{size}.png')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('render', type=Path)
    parser.add_argument('mods', type=Path)
    parser.add_argument('--mekanism', type=Path, help='Mekanism render folder for factory LEDs')
    parser.add_argument('--proof', type=Path)
    args = parser.parse_args()
    with ZipFile(args.mods / 'mekmm-1.21.1-1.4.1.jar') as jar:
        for resolution in (128, 64):
            check(args.render, jar, resolution, args.mekanism, args.proof)
