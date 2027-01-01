"""Verify the Railways path set, model-scale footprints, animation halves and CT sheet occupancy."""
from argparse import ArgumentParser
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
FILENAME = 'railways-0.2.1+neoforge-mc1.21.1.jar'
PREFIX = 'assets/railways/textures/'


def require(condition, key):
    if not condition:
        raise ValueError(key)


def mask(sprite):
    return sprite.convert('RGBA').getchannel('A').point(lambda v: 255 if v >= 128 else 0)


def inspect(directory, archive, size, evidence):
    pack = json.loads((ROOT / 'Packs/railways/pack.json').read_text())
    backlog = json.loads((ROOT / 'Backlog/wave4d.json').read_text())['railways']
    keys = sorted(key for key in backlog if key.startswith('block/') and key not in pack['native'])
    require(len(keys) == 699, 'Review the updated block list')
    base = directory / 'png' / str(size) / PREFIX
    fingerprint = sha256()
    footprints = connected = phantom = 0
    for key in keys:
        name = key + '.png'
        source = Image.open(BytesIO(archive.read(PREFIX + name)))
        data = (base / name).read_bytes()
        result = Image.open(BytesIO(data))
        fingerprint.update(name.encode() + b'\0' + sha256(data).digest())
        require(result.size == tuple(length * size // 16 for length in source.size), key + ' UV scale')
        original = mask(source)
        reduced = mask(result.resize(source.size, Image.Resampling.NEAREST))
        if original.tobytes() == reduced.tobytes():
            footprints += 1
        elif key.startswith(('block/bogeys/', 'block/track/', 'block/fuel_tank', 'block/palettes/')):
            # Circular heads and diagonal flanges replace low resolution stair steps.
            require(key.endswith(('smokebox_door', 'boiler_gullet')) or
                    key.startswith('block/track/'), key + ' UV footprint')
        if key.endswith('_connected'):
            connected += 1
            for x in range(0, source.width, 16):
                for y in range(0, source.height, 16):
                    rect = (x, y, x + 16, y + 16)
                    require(bool(original.crop(rect).getbbox()) == bool(reduced.crop(rect).getbbox()),
                            key + ' slot ' + str(rect))
        if key.startswith('block/track/phantom/'):
            phantom += 1
            require(result.width == 2 * result.height, key + ' frame size')
            require(not result.crop((result.height, 0, result.width, result.height)).getbbox(), key + ' hidden frame')
    for group in ('track_switch_indicator_', 'coupler_box_', 'track_coupler_indicator_'):
        states = [file.read_bytes() for file in (base / 'block').glob(group + '*.png')]
        require(len(states) > 1 and len(states) == len(set(states)), 'Indistinguishable ' + group)
    print(size, len(keys), 'paths', footprints, 'matching centre masks', connected, 'CT sheets', phantom,
          'phantom pairs', fingerprint.hexdigest())
    if not evidence:
        return
    evidence.mkdir(exist_ok=True, parents=True)
    examples = Image.new('RGBA', (size * 9, size * 4), '#393946')
    for column, (key, width, cells) in enumerate([
            ('palettes/red/wrapped_slashed', 8, [[21, 58, 13], [42, 54, 34], [20, 50, 12]]),
            ('fuel_tank', 4, [[1, 2, 3], [5, 6, 7], [9, 10, 11]]),
            ('palettes/blue/riveted', 8, [[21, 58, 13], [42, 54, 34], [20, 50, 12]])]):
        image = Image.open(base / ('block/' + key + '_connected.png')).convert('RGBA')
        for y, row in enumerate(cells):
            for x, index in enumerate(row):
                u, v = index % width * size, index // width * size
                tile = image.crop((u, v, u + size, v + size))
                require(tile.getbbox(), 'Missing assembled tile ' + key)
                examples.alpha_composite(tile, ((3 * column + x) * size, y * size))
    for column, paint in enumerate(('red', 'netherite', 'green')):
        image = Image.open(base / ('block/palettes/' + paint + '/wrapped_boiler_side_connected.png'))
        for x, index in enumerate([2, 1, 3]):
            u, v = index % 2 * size, index // 2 * size
            tile = image.crop((u, v, u + 13 * size // 16, v + size)).transpose(Image.Transpose.ROTATE_270)
            examples.alpha_composite(tile, ((column * 3 + x) * size, 3 * size))
    examples.save(evidence / ('railways-' + str(size) + '.png'))


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('jars', type=Path)
    parser.add_argument('--evidence', type=Path)
    options = parser.parse_args()
    jar = options.jars / FILENAME
    pins = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())['public']
    require(sha256(jar.read_bytes()).hexdigest() == pins[FILENAME][0], 'Unverified Railways JAR')
    with ZipFile(jar) as archive:
        for size in (128, 64):
            inspect(options.folder, archive, size, options.evidence)
