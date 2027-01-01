"""Confirm Chisel's CTM slot mapping and test the rails in every frame of two live scenes."""
import argparse
from hashlib import sha256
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
            if state.get('athena:loader') == 'athena:giant':
                slots = state['ctm_textures']
                if (state['width'], state['height']) != (2, 2):
                    raise ValueError('Unexpected assembled grid ' + name)
                for index in range(4):
                    if not slots[str(index + 1)].endswith('/' + str(index)):
                        raise ValueError('Unexpected assembled slot ' + name)
                yield slots
                continue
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
    if len(blocks) != 439 or sum('1' in slots for slots in blocks) != 133:
        raise ValueError('Unexpected number of connected block definitions')
    for size in (64, 128):
        with ZipFile(args.release / f'{size}x/Illustrated-chisel-{size}x.zip') as pack:
            for tiles in blocks:
                distinct = set()
                for location in tiles.values():
                    key = 'assets/' + location.replace(':', '/textures/') + '.png'
                    with Image.open(BytesIO(pack.read(key))) as image:
                        if image.width != size or image.height % size:
                            raise ValueError('Invalid geometry ' + key)
                        first = image.convert('RGBA').crop((0, 0, size, size))
                        distinct.add(sha256(first.tobytes()).digest())
                if 'empty' in tiles and len(distinct) != 5:
                    raise ValueError('Connected roles have collapsed in ' + tiles['particle'])
            frames = sum(check(pack, size, style, number)
                         for style in ['bubble/glass', 'log_bordered/crimson_planks'] for number in range(5))
            print(f'{size}x checked {len(blocks)} connected and giant sets and {frames} rail frames')


if __name__ == '__main__':
    main()
