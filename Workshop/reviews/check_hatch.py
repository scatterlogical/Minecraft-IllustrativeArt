"""Check the sole fractional UV extension on the angled Dragons Plus hatch floor."""
from zipfile import ZipFile
from io import BytesIO
import sys
from PIL import Image, ImageDraw

with ZipFile(sys.argv[1]) as jar:
    for path in sys.argv[2:]:
        with ZipFile(path) as pack:
            keys = [name for name in pack.namelist() if '/textures/block/' in name and name.endswith('.png')]
            assert len(keys) == 6
            for name in keys:
                stock = Image.open(BytesIO(jar.read(name))).convert('RGBA').getchannel('A')
                actual = Image.open(BytesIO(pack.read(name))).convert('RGBA').getchannel('A')
                scale = actual.width // stock.width
                assert scale in (4, 8) and actual.height == stock.height * scale
                expected = stock.resize(actual.size, Image.Resampling.NEAREST)
                if name.endswith('/fluid_hatch.png'):
                    bottom = 30 * scale
                    rect = (3 * scale, bottom, 15 * scale - 1, bottom + scale // 4 - 1)
                    ImageDraw.Draw(expected).rectangle(rect, fill=255)
                assert expected.tobytes() == actual.tobytes(), name
