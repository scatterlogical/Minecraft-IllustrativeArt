"""Check the actual Everything Copper archives at both scales."""
from argparse import ArgumentParser
from io import BytesIO
import json
from zipfile import ZipFile

from PIL import Image


def check(archive, size, expected):
    prefix = 'assets/everythingcopper/'
    images = {p[len(prefix + 'textures/block/'):-4] for p in archive.namelist()
              if p.startswith(prefix + 'textures/block/') and p.endswith('.png')}
    assert expected == images and len(images) == 97

    def load(name):
        with Image.open(BytesIO(archive.read(prefix + 'textures/block/' + name + '.png'))) as source:
            return source.convert('RGBA')

    def solid(image, uv):
        x, y, u, v = (round(t * size / 16) for t in uv)
        cut = image.crop((min(x, u), min(y, v), max(x, u), max(y, v)))
        assert cut.getchannel('A').getextrema() == (255, 255), uv

    for stage in ['', 'exposed_', 'weathered_', 'oxidized_']:
        base = stage + 'copper_'
        for name in ['ladder', 'bars_post']:
            model = json.loads(archive.read(prefix + 'models/block/' + base + name + '.json'))
            source = load(model['textures']['metal'].split(':block/')[1])
            assert len(model['elements']) == (6 if name == 'ladder' else 1)
            for element in model['elements']:
                for face in element['faces'].values():
                    solid(source, face['uv'])
        for kind in ('lantern', 'soul_lantern'):
            key = base + kind
            sheet = load(key)
            meta = json.loads(archive.read(prefix + 'textures/block/' + key + '.png.mcmeta'))
            assert meta['animation'] == {'frametime': 8}
            assert sheet.size == (size, size * 3)
            frames = [sheet.crop((0, y * size, size, (y + 1) * size)) for y in range(3)]
            assert len({frame.tobytes() for frame in frames}) == 3
            for image in frames:
                for uv in [(0, 2, 6, 9), (0, 9, 6, 15), (1, 0, 5, 2), (12, 12, 16, 16)]:
                    solid(image, uv)
                assert image.getchannel('A').tobytes() == frames[0].getchannel('A').tobytes()
        line = load(base + 'rail').getchannel('A')
        bend = load(base + 'rail_corner').getchannel('A')
        for i in range(size):
            expected_rail = int(16 * i / size) in (2, 3, 12, 13)
            for image, point in [(line, (i, 0)), (line, (i, size-1)), (bend, (i, size-1)), (bend, (size-1, i))]:
                assert (image.getpixel(point) >= 128) == expected_rail, (base, point)
        lamps = 'copper_lamp/' + (stage[:-1] or 'unaffected')
        assert len({load(lamps + s).tobytes() for s in ('', '_on', '_powered', '_on_powered')}) == 4
        assert len({load(s + base + 'anvil_top').tobytes() for s in ('', 'chipped_', 'damaged_')}) == 3
    assert load('oxidized_copper_hopper_inside').tobytes() == load('oxidised_copper_hopper_inside').tobytes()
    print(size, '97 sprites, 8 fittings, 24 lantern cells, 4 rail pairs, 16 lamp states and 12 anvil tops OK')


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('jar')
    parser.add_argument('dist')
    args = parser.parse_args()
    start = 'assets/everythingcopper/textures/block/'
    with ZipFile(args.jar) as jar:
        keys = {p[len(start):-4] for p in jar.namelist() if p.startswith(start) and p.endswith('.png')}
    for resolution in (128, 64):
        with ZipFile(args.dist + f'/Illustrated-everythingcopper-{resolution}x.zip') as package:
            check(package, resolution, keys)
