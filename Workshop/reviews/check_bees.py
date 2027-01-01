"""Check rendered Productive Bees sprites and optionally assemble flat tint and join proofs."""
import argparse
import json
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

from check_pilot import load, mask, require


def check(size, folder, archive, output):
    prefix = 'assets/productivebees/textures/block/'
    root = folder / 'png' / str(size) / prefix
    catalogue = folder / 'catalog.json'
    if not catalogue.exists():
        catalogue = folder / 'productivebees.json'
    records = {row['key'][6:]: row for row in json.loads(catalogue.read_text())
               if row['ns'] == 'productivebees' and row['key'].startswith('block/')}
    require(len(records) == 679, 'Incomplete recipe set')

    def face(key, index=0, color=None):
        source = load(root / (key + '.png')).crop((0, index * size, size, (index + 1) * size))
        if color:
            source = ImageChops.multiply(source, Image.new('RGBA', source.size, color))
        return source

    checks = {'comb/ghostly': 128, 'honey/still': 180, 'honey/flow': 180, 'honey/overlay': 179}
    tint = 'advanced_beehive/tinted/'
    timelines = 0
    for key, record in records.items():
        name = prefix + key + '.png'
        sprite = load(root / (key + '.png'))
        if name + '.mcmeta' in archive.namelist():
            original = json.loads(archive.read(name + '.mcmeta'))['animation']
            require(record['mcmeta']['animation'] == original, key + ' changed playback')
            stock = load(BytesIO(archive.read(name)))
            require(stock.height * size == sprite.height * stock.width, key + ' changed frame count')
            frames = [face(key, i).tobytes() for i in range(sprite.height // size)]
            require(all(a != b for a, b in zip(frames, frames[1:] + frames[:1])), key + ' stalled animation')
            timelines += 1

        if key.startswith('petrified_honey/'):
            checks[key] = {'bottom': 192, 'side': 222, 'top': 223}[key.split('_')[-1]]
        if key in checks:
            require(sprite.getchannel('A').getextrema() == (checks[key], checks[key]), key + ' changed opacity')
        if key in ['centrifuge/top', 'centrifuge/bottom', 'centrifuge/grindstone_side']:
            expected = load(BytesIO(archive.read(name))).resize(sprite.size, Image.Resampling.NEAREST)
            require(mask(expected).tobytes() == mask(sprite).tobytes(), key + ' changed wheel footprint')
        base = key.startswith(tint) and not key.endswith(('honey', 'overlay'))
        if base or key.startswith('honey/') or key == 'comb/base':
            red, green, blue, _ = sprite.split()
            # End-grain bark has one warm shadow underneath the rim.
            tolerance = 10 if base and '/end' in key else 0
            for pair in [(red, blue), (red, green), (green, blue)]:
                require(ImageChops.difference(*pair).getextrema()[1] <= tolerance, key + ' no longer neutral')
    require(timelines == 3, 'Missing animation checks')
    if not output:
        return
    board = Image.new('RGBA', (8 * size, 6 * size), '#373849')

    def paste(x, y, *layers):
        for layer in layers:
            board.alpha_composite(layer, (x * size, y * size))

    for row, (wood, tint_color) in enumerate([('oak', '#d4ac72'), ('aspen', '#dde1b9'), ('spruce', '#957252'),
                                               ('dark_oak', '#715242'), ('crimson', '#a7456a'),
                                               ('warped', '#338592')]):
        base = tint + wood + '/'
        for i, part in enumerate(['front_left', 'front_right', 'end_left', 'end_right', 'side_up', 'side_down']):
            key = base + part
            paste(i, row, face(key, color=tint_color))
            if key + '_overlay' in records:
                paste(i, row, face(key + '_overlay'))
            if i == 1:
                paste(i, row, face(base + 'honey'))
    for i in range(4):
        paste(6 + i % 2, i // 2, face('comb/glowing'))
        paste(6 + i % 2, 2 + i // 2, face('centrifuge/grindstone_side', i))
    for i, state in enumerate(['', '_full', '_on']):
        paste(6 + i % 2, 4 + i // 2, face('honey_generator/front' + state))
    paste(7, 5, face('honey/still', 12, '#ffc916'))
    output.mkdir(parents=True, exist_ok=True)
    board.save(output / f'bees-{size}.png')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('render', type=Path)
    parser.add_argument('mods', type=Path)
    parser.add_argument('--proof', type=Path)
    args = parser.parse_args()
    with ZipFile(args.mods / 'productivebees-1.21.1-13.14.0.jar') as jar:
        for resolution in [128, 64]:
            check(resolution, args.render, jar, args.proof)
            print('Hive, tint, centrifuge and timeline checks passed at', resolution)
