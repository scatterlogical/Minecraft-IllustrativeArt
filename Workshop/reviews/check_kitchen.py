"""Verify Central Kitchen cutouts, heat pairs and scrolling sprites against both delivered ZIPs."""
from io import BytesIO
from pathlib import Path
from sys import argv
from zipfile import ZipFile

from PIL import Image

prefix = 'assets/create_central_kitchen/textures/block/'
stock = ZipFile(argv[1])
names = {key for key in stock.namelist() if key.startswith(prefix) and key.endswith('.png')}
assert len(names) == 15
for size in (128, 64):
    archive = ZipFile(Path('out/create_central_kitchen/dist') / f'Illustrated-create_central_kitchen-{size}x.zip')
    masks = []
    for key in sorted(names):
        original = Image.open(BytesIO(stock.read(key))).convert('RGBA')
        texture = Image.open(BytesIO(archive.read(key))).convert('RGBA')
        assert texture.size == tuple(v * size // 16 for v in original.size)
        if 'scroll' in key:
            quarters = [texture.crop((x, y, x + size, y + size)) for x in (0, size) for y in (0, size)]
            assert len({part.tobytes() for part in quarters}) == 1, (size, key)
            masks.append(texture.getchannel('A').point(lambda a: 255 if a >= 128 else 0).tobytes())
        else:
            target = original.getchannel('A').resize(texture.size, Image.Resampling.NEAREST)
            assert texture.getchannel('A').tobytes() == target.tobytes(), (size, key)
    assert len(set(masks)) == 1 and len(masks) == 2
    for pair in [('active', 'idle'), ('super_active', 'super')]:
        files = [prefix + 'dungeon_blaze_' + state + '.png' for state in pair]
        a, b = [Image.open(BytesIO(archive.read(key))).convert('RGBA') for key in files]
        assert a.crop((0, 0, size // 2, size)).tobytes() == b.crop((0, 0, size // 2, size)).tobytes()
        assert a.tobytes() != b.tobytes()
    print(size, '13 exact masks, two periodic scroll sheets, two distinct active faces')
