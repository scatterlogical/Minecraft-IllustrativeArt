"""Check the installed texture contract against the pinned jars at both pack resolutions."""
from argparse import ArgumentParser
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageChops

from check_pilot import load, mask, require

SOURCES = {
    'industrialforegoing': ('industrialforegoing-1.21-3.6.39.jar', 222, 50),
    'titanium': ('titanium-1.21-4.0.51.jar', 6, 0)
}


def check_motion(key, source, packed, image, size):
    playback = json.loads(source.read(key + '.mcmeta'))['animation']
    metadata = json.loads(packed.read(key + '.mcmeta'))
    require(metadata['animation'] == playback, 'Changed playback ' + key)
    count = image.height // image.width
    require(count > 1 and image.height == image.width * count, 'Invalid strip ' + key)
    first = image.crop((0, 0, image.width, image.width))
    second = image.crop((0, image.width, image.width, 2 * image.width))
    require(first.tobytes() != second.tobytes(), 'Frozen animation ' + key)
    if 'conveyor_color' in key:
        # Original frames advance up V. The descending variant has reversed playback.
        step = size // (4 * count)
        expected = ImageChops.offset(first, 0, -step)
        require(expected.tobytes() == second.tobytes(), 'Wrong speed or direction ' + key)
        if 'inverted' in key:
            require(playback['frames'] == list(reversed(range(count))), 'Lost reversal ' + key)


def check(namespace, source, packed, size):
    prefix = f'assets/{namespace}/textures/block/'
    files = {p for p in source.namelist() if p.startswith(prefix) and p.endswith('.png')}
    outputs = {p for p in packed.namelist() if p.startswith(prefix) and p.endswith('.png')}
    require(files == outputs, str(files ^ outputs))
    motion = 0
    for path in sorted(files):
        name = path[len(prefix):-4]
        original = load(BytesIO(source.read(path)))
        final = load(BytesIO(packed.read(path)))
        # Mycelial is sampled over a 2.5-block custom effect, outside the conventional tile atlas.
        ratio = size // (32 if name in ('mycelial', 'mycelial_clean') else 16)
        dimensions = tuple(n * ratio for n in original.size)
        require(final.size == dimensions, 'Bad frame size ' + name)
        if name == 'mycelial_clean':
            low, high = final.getchannel('A').getextrema()
            require(low == 0 and 90 <= high <= 108, 'Too much glow in ' + name)
        elif name.startswith('dark_glass'):
            low, high = final.getchannel('A').getextrema()
            require(abs(low - 150) <= 2 and high == 255, 'Wrong glass opacity')
        elif original.getchannel('A').getextrema() == (0, 255):
            expected = mask(original).resize(final.size, Image.Resampling.NEAREST)
            require(mask(final).tobytes() == expected.tobytes(), 'UV island changed ' + path)
        else:
            require(final.getchannel('A').getextrema() == original.getchannel('A').getextrema(), 'Alpha ' + path)
        if path + '.mcmeta' in source.namelist():
            if name == 'dark_glass':
                ctm = json.loads(packed.read(path + '.mcmeta'))['ctm']
                require(ctm['textures'] == [namespace + ':block/dark_glass_ctm'], 'Unresolved dark glass')
                require(prefix + 'dark_glass_ctm.png' in files, 'Missing connection sheet')
                require(ctm['layer'] == 'TRANSLUCENT' and ctm['extra']['connect_inside'], 'Wrong glass layer')
            else:
                check_motion(path, source, packed, final, size)
                motion += 1
    require((len(files), motion) == SOURCES[namespace][1:], 'Unexpected scope ' + namespace)
    print(namespace, size, len(files), 'textures,', motion, 'animations')


if __name__ == '__main__':
    parser = ArgumentParser()
    parser.add_argument('mods', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    for ns, (filename, _, _) in SOURCES.items():
        for pixels in (128, 64):
            target = next((args.output / ns / 'dist').glob(f'*-{pixels}x.zip'))
            with ZipFile(args.mods / filename) as jar, ZipFile(target) as pack:
                check(ns, jar, pack, pixels)
