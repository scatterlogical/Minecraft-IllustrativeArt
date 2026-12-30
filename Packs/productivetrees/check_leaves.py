"""Verify species colours on the exported canopy sprites, including un-tinted fruit model faces."""
from argparse import ArgumentParser
from colorsys import rgb_to_hsv
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageStat

ROOT = Path(__file__).resolve().parent
PREFIX = 'assets/productivetrees/textures/block/leaves/'


def visible(image):
    rgba = image.convert('RGBA')
    alpha = rgba.getchannel('A').point(lambda value: 255 if value >= 128 else 0)
    if alpha.getbbox() is None:
        raise ValueError('Missing leaf coverage')
    return ImageStat.Stat(rgba.convert('RGB'), mask=alpha).mean


def check(folder, size):
    foliage = json.loads((ROOT / 'foliage.json').read_text(encoding='ascii'))
    checked = set()
    neutral = 0
    with ZipFile(folder / f'{size}x/Illustrated-productivetrees-{size}x.zip') as pack:
        for path in pack.namelist():
            if not path.startswith(PREFIX) or not path.endswith('.png') or path + '.mcmeta' in pack.NameToInfo:
                continue
            species = Path(path).stem
            with Image.open(BytesIO(pack.read(path))) as image:
                rgb = visible(image)
            if species not in foliage:
                if max(rgb) - min(rgb) > 1:
                    raise ValueError('Non-neutral tint mask ' + path)
                neutral += 1
                continue
            hue, saturation, _ = rgb_to_hsv(*bytes.fromhex(foliage[species]))
            observed, chroma, _ = rgb_to_hsv(*rgb)
            diff = abs(observed - hue)
            if chroma < saturation * .4 or (saturation > .3 and min(diff, 1 - diff) > .08):
                raise ValueError(f'Lost species colour at {size}x for {species}: {rgb}')
            checked.add(species)
    if checked != foliage.keys() or neutral != 10:
        raise ValueError(f'Unexpected species coverage at {size}x')
    print(f'{size}x checked {len(checked)} canopy palettes and {neutral} neutral masks')


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('release', type=Path)
    args = parser.parse_args()
    for density in (64, 128):
        check(args.release, density)
