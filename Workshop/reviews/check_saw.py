"""Check that tapered teeth stay on the correct side of the spine on both strokes."""
from io import BytesIO
from sys import argv
from zipfile import ZipFile
from PIL import Image, ImageChops

with ZipFile(argv[1]) as jar:
    for path in argv[2:]:
        with ZipFile(path) as pack:
            keys = [key for key in pack.namelist() if '/textures/block/' in key and key.endswith('.png')]
            assert len(keys) == 11
            for key in keys:
                art = Image.open(BytesIO(pack.read(key))).convert('RGBA').getchannel('A')
                stock = Image.open(BytesIO(jar.read(key))).convert('RGBA').getchannel('A')
                mask = stock.resize(art.size, Image.Resampling.NEAREST)
                if key.endswith('saw_blade.png'):
                    assert not ImageChops.subtract(art, mask).getbbox()
                    scale = art.width // 16
                    for frame in range(2):
                        for row in range(7):
                            y = (frame*16+2+row)*scale
                            assert art.crop((8*scale, y, 9*scale, y+scale)).getextrema() == (255, 255)
                            tooth = art.crop((7*scale, y, 8*scale, y+scale))
                            assert bool(tooth.getbbox()) == (row%2 == frame)
                else:
                    assert mask.tobytes() == art.tobytes()
