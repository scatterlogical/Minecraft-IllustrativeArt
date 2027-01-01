"""State selection tests. Supply a directory of pinned JARs, the out tree and one or both namespaces."""
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile
import json
import sys

from PIL import Image


def inspect(root, out, namespace, side):
    prefix = f'assets/{namespace}/textures/block/'
    file = out / namespace / 'dist' / f'Illustrated-{namespace}-{side}x.zip'
    with ZipFile(next(root.glob(namespace + '-*.jar'))) as original, ZipFile(file) as pack:
        keys = [k for k in pack.namelist() if k.startswith(prefix) and k.endswith('.png')]
        for png in keys:
            assert png in original.NameToInfo
            meta = png + '.mcmeta'
            if meta in original.NameToInfo:
                assert json.loads(original.read(meta))['animation'] == json.loads(pack.read(meta))['animation']

        def image(key, archive=pack):
            return Image.open(BytesIO(archive.read(prefix + key + '.png'))).convert('RGBA')

        def pixel(im, x, y):
            return im.getpixel((int(x * side / 128), int(y * side / 128)))

        utility = namespace == 'rftoolsutility'
        digits = 'logic/machineoutput_' if utility else 'monitor/powerlevel_'
        count = 16 if utility else 10
        signals = set()
        for i in range(count):
            key = digits + format(i, 'x')
            stock = image(key, original)
            art = image(key)
            # UV order in the raw sprite, independent of the drawing's rotation and glyph encoding.
            stock_points = [(16, 10), (19, 13), (19, 19), (16, 22), (13, 19), (13, 13), (16, 16)]
            centres = [(64, 39), (77, 51), (77, 77), (64, 89), (51, 77), (51, 51), (64, 64)]
            before = tuple(stock.getpixel(p)[3] > 127 for p in stock_points)
            after = tuple(pixel(art, *p)[3] > 127 for p in centres)
            assert before == after, (key, before, after)
            signals.add(after)
        assert len(signals) == count
        if utility:
            for level in range(9):
                front = image('tank' + str(level))
                for n in range(8):
                    assert (pixel(front, 99, 81 - 8 * n)[2] > 170) == (n < level)
                # Fluid overlay bounds come from TankBakedModel.
                bounds = (int(side * 0.25), round(side * 0.19), round(side * 0.56), round(side * 0.495))
                assert len(front.crop(bounds).getcolors() or []) == 1
            for key in ['machineteleporter', 'machineteleporterwarn', 'machineteleporterunknown']:
                beam = image(key)
                assert beam.height == 10 * side
                for y in range(beam.height):
                    a = beam.getpixel((0, y))
                    b = beam.getpixel((side - 1, y))
                    assert max(abs(u - v) for u, v in zip(a, b)) < 72
        print(namespace, side, len(keys), 'paths and', count, 'readouts passed')


if __name__ == '__main__':
    for name in sys.argv[3:]:
        for resolution in [64, 128]:
            inspect(Path(sys.argv[1]), Path(sys.argv[2]), name, resolution)
