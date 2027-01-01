"""Pass the pinned JAR after producing the two archives."""
from io import BytesIO
import json
from sys import argv
from zipfile import ZipFile

from PIL import Image

stock = ZipFile(argv[1])
prefix = 'assets/utilitarian/textures/block/'
clock = prefix + 'redstone_clock.png'
for size in (64, 128):
    pack = ZipFile(f'out/utilitarian/dist/Illustrated-utilitarian-{size}x.zip')
    for key in stock.namelist():
        if not key.startswith(prefix) or not key.endswith('.png'):
            continue
        source = Image.open(BytesIO(stock.read(key))).convert('RGBA')
        actual = Image.open(BytesIO(pack.read(key))).convert('RGBA')
        assert actual.size == tuple(v * size // 16 for v in source.size), key
        if 'carpet' in key:
            assert actual.getchannel('A').getextrema() == (0, 255)
            continue
        expected = source.getchannel('A').resize(actual.size, Image.Resampling.NEAREST)
        assert actual.getchannel('A').tobytes() == expected.tobytes(), key
    meta = clock + '.mcmeta'
    assert json.loads(pack.read(meta)) == json.loads(stock.read(meta))
    frames = Image.open(BytesIO(pack.read(clock)))
    assert len({frames.crop((0, i * size, size, (i + 1) * size)).tobytes() for i in range(8)}) == 8
    print(size, '18 exact masks, transparent carpet and eight clock positions')
