"""Check all Chipped resource references and sample the rails for every bordered stone."""
import argparse
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

ROLES = ['empty', 'vertical', 'horizontal', 'center', 'particle']


def key(location):
    return 'assets/' + location.replace(':', '/textures/') + '.png'


def check_tiles(archive, tiles, size):
    def read(role):
        with Image.open(BytesIO(archive.read(key(tiles[role])))) as image:
            if image.size != (size, size):
                raise ValueError('Unexpected size ' + tiles[role])
            return image.convert('RGB')

    empty = read('empty')
    for role in ROLES[1:]:
        current = read(role)
        changed = ImageChops.difference(current, empty)
        end = size // 13
        middle = size // 2
        side = changed.crop((0, middle - 2, end, middle + 2)).getbbox()
        top = changed.crop((middle - 2, 0, middle + 2, end)).getbbox()
        corner = changed.crop((0, 0, end, end)).getbbox()
        expected = (role in ('vertical', 'particle'), role in ('horizontal', 'particle'), True)
        if (bool(side), bool(top), bool(corner)) != expected:
            raise ValueError(f'{size}x invalid {role} trim in {tiles[role]}')
        if changed.crop((size // 4, size // 4, 3 * size // 4, 3 * size // 4)).getbbox():
            raise ValueError('CTM interior changed ' + tiles[role])


def check(source, archive, size):
    bordered = total = 0
    for path in source.namelist():
        if not path.startswith('assets/chipped/blockstates/') or not path.endswith('.json'):
            continue
        state = json.loads(source.read(path))
        if state.get('athena:loader') not in ('athena:ctm', 'athena:pane_ctm'):
            continue
        total += 1
        tiles = state['ctm_textures']
        for role in ROLES:
            archive.getinfo(key(tiles[role]))
        if Path(path).name.startswith('bordered_'):
            check_tiles(archive, tiles, size)
            bordered += 1
    if bordered != 48:
        raise ValueError('Unexpected bordered family count')
    print(f'{size}x verified {total} slot sets and {bordered} bordered families')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('jar', type=Path)
    parser.add_argument('release', type=Path)
    args = parser.parse_args()
    with ZipFile(args.jar) as source:
        for size in (64, 128):
            with ZipFile(args.release / f'{size}x/Illustrated-chipped-{size}x.zip') as archive:
                check(source, archive, size)
