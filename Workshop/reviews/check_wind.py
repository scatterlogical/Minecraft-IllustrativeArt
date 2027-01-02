"""Compare only the sampled belt for each wind direction and all pixels on static parts."""
from io import BytesIO
import json
import sys
from zipfile import ZipFile
from PIL import Image

with ZipFile(sys.argv[1]) as jar:
    for path in sys.argv[2:]:
        with ZipFile(path) as pack:
            names = [s for s in pack.namelist() if '/textures/block/' in s and s.endswith('.png')]
            assert len(names) == 5
            for name in names:
                stock = Image.open(BytesIO(jar.read(name))).convert('RGBA').getchannel('A')
                output = Image.open(BytesIO(pack.read(name))).convert('RGBA').getchannel('A')
                if '/wind' not in name:
                    assert stock.resize(output.size, Image.Resampling.NEAREST).tobytes() == output.tobytes()
                    continue
                meta = name + '.mcmeta'
                assert json.loads(jar.read(meta)) == json.loads(pack.read(meta))
                span = 48 if 'vertical' in name else 64
                width = output.width
                assert output.height == width * 11 and width in (512, 256)
                for step in range(11):
                    top = step * 64
                    source = stock.crop((0, top + 16, span, top + 32))
                    frame = output.crop((0, step * width, width, (step+1)*width))
                    assert bool(source.getbbox()) == bool(frame.getbbox())
                    if frame.getbbox():
                        x, y, right, low = frame.getbbox()
                        assert right <= width * span / 64 and y >= width / 4 and low <= width / 2
