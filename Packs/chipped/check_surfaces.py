"""Compare functional transparency and playback with the Chipped 4.0.2 archive."""
import argparse
from collections import Counter
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image


def read(archive, key):
    with Image.open(BytesIO(archive.read(key))) as image:
        return image.convert('RGBA')


def check(source, archive, size):
    counts = Counter()
    for key in source.namelist():
        if not key.startswith('assets/chipped/textures/block/') or not key.endswith('.png'):
            continue
        folder = key.split('/')[4]
        if folder.endswith('door'):
            family = 'doors'
        elif folder in ('lantern', 'soul_lantern', 'special_lantern', 'special_soul_lantern'):
            family = 'lanterns'
        elif folder in ('torch', 'redstone_torch'):
            family = 'torches'
        elif folder in ('ice', 'workbench'):
            family = folder
        elif key + '.mcmeta' in source.NameToInfo:
            family = 'other animated'
        else:
            continue
        counts[family] += 1
        original = read(source, key)
        output = read(archive, key)
        source_alpha = original.getchannel('A').getextrema()
        mask = output.getchannel('A')
        alpha = mask.getextrema()
        if output.width != size or output.height * original.width != size * original.height:
            raise ValueError('Frame grid changed ' + key)
        if (alpha[0] < 128) != (source_alpha[0] < 128) or alpha[1] < 128:
            raise ValueError('Lost or invented opening ' + key)
        if family == 'ice' and alpha != source_alpha:
            raise ValueError('Ice opacity changed ' + key)
        if family == 'torches':
            middle = mask.crop((7 * size // 16, 6 * size // 16, 9 * size // 16, size))
            if middle.getextrema()[0] < 128:
                raise ValueError('Missing torch shaft ' + key)
        if 'iron_bowl_' in key:
            # The standing and hanging planes occupy opposite halves of the same frame.
            if mask.getpixel((size // 4, size // 8)) < 128 or mask.getpixel((3 * size // 4, size // 8)):
                raise ValueError('Lantern hanger on wrong plane ' + key)
        if key + '.mcmeta' in source.NameToInfo:
            counts['playback'] += 1
            source_meta = json.loads(source.read(key + '.mcmeta'))
            output_meta = json.loads(archive.read(key + '.mcmeta'))
            if output_meta['animation'] != source_meta['animation']:
                raise ValueError('Playback changed ' + key)
            frames = [output.crop((0, y, size, y + size)).tobytes() for y in range(0, output.height, size)]
            if len(set(frames)) != len(frames):
                raise ValueError('Repeated animation frame ' + key)
    if counts != Counter(doors=694, lanterns=34, torches=19, ice=122, workbench=7, playback=30,
                         **{'other animated': 9}):
        raise ValueError('Unexpected surface counts ' + str(counts))
    print(f'{size}x surface checks passed {dict(counts)}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('jar', type=Path)
    parser.add_argument('release', type=Path)
    args = parser.parse_args()
    with ZipFile(args.jar) as source:
        for size in (64, 128):
            with ZipFile(args.release / f'{size}x/Illustrated-chipped-{size}x.zip') as archive:
                check(source, archive, size)
