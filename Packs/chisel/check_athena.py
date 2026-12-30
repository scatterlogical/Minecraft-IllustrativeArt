"""Confirm Chisel's CTM slot mapping and test the rails in every frame of two live scenes."""
import argparse
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image

SLOTS = {'particle': 0, 'empty': 1, 'vertical': 2, 'horizontal': 3, 'center': 4}
# Athena 4.0.6 chooses the empty tile for a fully connected quadrant. A missing
# diagonal with both adjacent neighbours present chooses the center tile.
RAILS = [(True, True, True), (False, False, False), (False, True, True),
         (True, False, True), (False, False, True)]


def mappings(jar):
    with ZipFile(jar) as source:
        for name in source.namelist():
            if not name.startswith('assets/chisel/blockstates/') or not name.endswith('.json'):
                continue
            state = json.loads(source.read(name))
            if state.get('athena:loader') != 'athena:ctm':
                continue
            tiles = state['ctm_textures']
            if {k: int(v.split('/')[-1]) for k, v in tiles.items()} != SLOTS:
                raise ValueError('Unexpected Athena slots ' + name)
            yield tiles


def check(pack, size, style, number):
    key = f'assets/chisel/textures/block/ctm/{style}/{number}.png'
    with Image.open(BytesIO(pack.read(key))) as image:
        image = image.convert('RGBA')
    if image.width != size or image.height % size:
        raise ValueError('Invalid geometry ' + key)
    for top in range(0, image.height, size):
        def rail(x, y):
            r, g, b, a = image.getpixel((x * size // 128, top + y * size // 128))
            return a > 128 if style == 'bubble/glass' else g > b

        observed = rail(64, 2), rail(2, 64), rail(2, 2)
        if observed != RAILS[number]:
            raise ValueError(f'{key} at {size}x, offset {top}, actual rails {observed}')
    return image.height // size


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('jar', type=Path)
    parser.add_argument('release', type=Path)
    args = parser.parse_args()
    blocks = list(mappings(args.jar))
    if len(blocks) != 306:
        raise ValueError('Unexpected number of connected block definitions')
    for size in (64, 128):
        with ZipFile(args.release / f'{size}x/Illustrated-chisel-{size}x.zip') as pack:
            for tiles in blocks:
                for location in tiles.values():
                    key = 'assets/' + location.replace(':', '/textures/') + '.png'
                    pack.getinfo(key)
            frames = sum(check(pack, size, style, number)
                         for style in ['bubble/glass', 'log_bordered/crimson_planks'] for number in range(5))
            print(f'{size}x checked {len(blocks)} slot sets and {frames} rail frames')


if __name__ == '__main__':
    main()
