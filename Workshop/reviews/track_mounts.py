"""Inspect all standard and portal mount UVs in the eleven standalone ZIP pairs."""
from argparse import ArgumentParser
from hashlib import sha256
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from PIL import Image

EXPECTED = {
    'create': 2, 'railways': 32, 'twilightforest': 16, 'quark': 6, 'blue_skies': 12, 'byg': 56,
    'create_dd': 8, 'natures_spirit': 28, 'tfc': 40, 'biomesoplenty': 20, 'hexcasting': 2
}


def validate(output, namespace, size):
    path = output / namespace / 'dist' / f'Illustrated-{namespace}-{size}x.zip'
    edge = 2 * size
    digest = sha256()
    count = 0
    with ZipFile(path) as pack:
        for member in sorted(pack.namelist()):
            if not member.startswith(f'assets/{namespace}/textures/block/') or not member.endswith('.png'):
                continue
            if not Path(member).name.startswith(('standard_track', 'portal_track')):
                continue
            if 'crossing' in member or '_mip' in member:
                continue
            data = pack.read(member)
            digest.update(member.encode() + b'\0' + sha256(data).digest())
            image = Image.open(BytesIO(data)).convert('RGBA')
            phantom = 'phantom' in member
            frames = 4 if '/dusk/' in member else 1
            if image.size != (edge * (2 if phantom else 1), edge * frames):
                raise ValueError(f'Unexpected dimensions for {member}')
            if phantom and image.crop((edge, 0, 2 * edge, edge)).getbbox():
                raise ValueError(f'Visible phantom frame for {member}')
            for index in range(frames):
                offset = index * edge
                # The mount is three by four texels on the 32-unit source sheet.
                box = (22 * edge // 32, offset + edge // 8, 25 * edge // 32, offset + edge // 4)
                if image.crop(box).getchannel('A').getextrema() != (255, 255):
                    raise ValueError(f'Hole in mount at {member} {index}')
            count += 1
    if count != EXPECTED[namespace]:
        raise ValueError(f'Unexpected track count for {namespace} {count}')
    print(namespace, size, count, digest.hexdigest())


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    for name in EXPECTED:
        for resolution in (128, 64):
            validate(args.output, name, resolution)
