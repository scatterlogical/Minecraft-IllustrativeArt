"""Confirm the Fusion piece layout survives the cutout-mipped threshold on untinted clear glass."""
import argparse
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import Image


def verify(release, size):
    filename = release / f'{size}x/Illustrated-connectedglass-{size}x.zip'
    with ZipFile(filename) as archive:
        key = 'assets/connectedglass/textures/clear_glass/clear_glass.png'
        with Image.open(BytesIO(archive.read(key))) as sheet:
            alpha = sheet.convert('RGBA').getchannel('A')
    if alpha.size != (size * 5, size):
        raise ValueError('Expected five Fusion pieces')
    expected = [(True, True), (False, False), (False, True), (True, False), (False, False)]
    for i, edges in enumerate(expected):
        tile = alpha.crop((i * size, 0, (i + 1) * size, size))
        middle = size // 2
        top = tile.getpixel((middle, 1))
        left = tile.getpixel((1, middle))
        if (top >= 128, left >= 128) != edges or tile.getpixel((middle, middle)) >= 128:
            raise ValueError(f'Broken border or filled glass in piece {i} at {size}x')
        if i == 4 and tile.getpixel((0, 0)) < 128:
            raise ValueError('Missing inside corner')
    print(size, 'five untinted glass pieces pass')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('release', type=Path)
    args = parser.parse_args()
    for density in (64, 128):
        verify(args.release, density)
