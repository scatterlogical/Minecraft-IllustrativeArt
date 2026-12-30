"""Keep all 32 Chipped glass styles readable at both resolutions and distinct across dyes."""
import argparse
from hashlib import sha256
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import Image

DYES = 'black blue brown cyan gray green light_blue light_gray lime magenta orange pink purple red white yellow'


def check(pack, size):
    seen = set()
    for dye in DYES.split():
        for pattern in ('large_diamond', 'vertical_stiped'):
            key = f'assets/chipped/textures/block/{dye}_stained_glass/{pattern}_{dye}_stained_glass.png'
            with Image.open(BytesIO(pack.read(key))) as image:
                rgba = image.convert('RGBA')
            if rgba.size != (size, size):
                raise ValueError('Incorrect dimensions ' + key)
            mask = rgba.getchannel('A')
            diamond = pattern == 'large_diamond'
            for x, y, solid in [(64, 64, False), (34, 34, diamond), (30, 64, not diamond), (65, 3, True)]:
                value = mask.getpixel((x * size // 128, y * size // 128))
                if (value < 220 if solid else not 60 <= value < 128):
                    raise ValueError(f'Unexpected opacity {value} for {key} at {x},{y}')
            seen.add(sha256(rgba.tobytes()).digest())
    if len(seen) != 32:
        raise ValueError('Dye or pattern collision')
    print(f'{size}x verified 32 distinct glass designs')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('release', type=Path)
    args = parser.parse_args()
    for size in (64, 128):
        with ZipFile(args.release / f'{size}x/Illustrated-chipped-{size}x.zip') as archive:
            check(archive, size)
