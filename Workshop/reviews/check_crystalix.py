"""Compare Crystalix source and packaged Fusion sheets, including non-Fusion square fallback and tint."""
from io import BytesIO
from pathlib import Path
from sys import argv
from zipfile import ZipFile
import json

from PIL import Image


base = 'assets/crystalix/'
source = ZipFile(argv[1])
root = base + 'textures/block/'
prefix = json.loads(source.read('pack.mcmeta'))['fusion']['overrides_folder'] + '/'
bindings = set()
for name in source.namelist():
    if not name.startswith(base + 'blockstates/') or not name.endswith('.json'):
        continue
    for variant in json.loads(source.read(name))['variants'].values():
        key = base + 'models/' + variant['model'].split(':')[1] + '.json'
        for folder in ('', prefix):
            data = json.loads(source.read(folder + key))
            parent = folder + base + 'models/' + data['parent'].split(':')[1] + '.json'
            for face in json.loads(source.read(parent))['elements'][0]['faces'].values():
                assert face['tintindex'] == 0 and face.get('uv') == (None if folder else [0, 0, 2, 2])
            bindings.add(data['textures']['all'])
assert len(bindings) == 6

for size in (128, 64):
    file = Path(f'out/crystalix/dist/Illustrated-crystalix-{size}x.zip')
    pack, old = ZipFile(file), ZipFile(Path(argv[2]) / file.name)
    assert set(pack.namelist()) == set(old.namelist())
    count = 0
    for name in pack.namelist():
        if not name.startswith(root) or not name.endswith('.png'):
            assert pack.read(name) == old.read(name), name
            continue
        stock = Image.open(BytesIO(source.read(name))).convert('RGBA')
        image = Image.open(BytesIO(pack.read(name))).convert('RGBA')
        assert image.size == tuple(v * size // 16 for v in stock.size), name
        if image.width < size * 8:
            if stock.getchannel('A').getextrema()[0] == stock.getchannel('A').getextrema()[1]:
                assert image.getchannel('A').getextrema() == stock.getchannel('A').getextrema(), name
            continue
        count += 1
        meta = name + '.mcmeta'
        assert json.loads(pack.read(meta)) == json.loads(source.read(meta))
        assert not image.crop((0, size * 6, size * 8, size * 8)).getbbox()
        for i in range(48):
            x, y = i % 8, i // 8
            def sample(tile, span, u, v):
                return tile.getpixel((x * span + (2*u+1) * span // 32, y * span + (2*v+1) * span // 32))[3]
            if i == 41:
                assert not image.crop((x * size, y * size, (x+1) * size, (y+1) * size)).getbbox()
                continue
            for u, v in [(0, 8), (15, 8), (8, 0), (8, 15), (8, 8)]:
                a = sample(stock, 16, u, v)
                b = sample(image, size, u, v)
                assert (a > 160) == (b > 160) and bool(a) == bool(b), (name, i, u, v, a, b)
    assert count == 10
    print(size, '10 square sheets, 470 active slots, 6 live bindings')
