"""Check slope orientation against the shipped masks, independently of the procedural brace shape."""
from io import BytesIO
from sys import argv
from zipfile import ZipFile

from PIL import Image


def alpha(pack, name):
    path = 'assets/copycats/textures/block/copycat_' + name + '.png'
    return Image.open(BytesIO(pack.read(path))).convert('RGBA').getchannel('A')


for path in argv[1:]:
    with ZipFile(path) as archive:
        frame = alpha(archive, 'base_0')
        for suffix in ('1', '2'):
            assert alpha(archive, 'base_' + suffix).tobytes() == frame.tobytes()
        for key, factor in [('slope', 1), ('slope_layer', 4)]:
            slope = alpha(archive, key)
            size = slope.width
            base = frame.resize(slope.size, Image.Resampling.NEAREST)
            for y in range(size):
                intercept = (size - y) * factor
                for x in range(size):
                    value = slope.getpixel((x, y))
                    limit = base.getpixel((x, y))
                    if x + 1 < intercept - factor:
                        assert value == 0, (key, x, y, value)
                    if x > intercept:
                        assert abs(value - limit) <= 1, (key, x, y, value, limit)
            print(key, size, 'frame and half-plane agree outside boundary pixels')
