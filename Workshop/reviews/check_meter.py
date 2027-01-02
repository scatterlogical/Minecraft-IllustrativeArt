"""Run with the pinned Energy Meter JAR and a proof directory after packaging."""
from io import BytesIO
from itertools import product
import json
from pathlib import Path
import sys
from zipfile import ZipFile

from PIL import Image, ImageChops

root = 'assets/energymeter/'
jar = ZipFile(sys.argv[1])
folder = Path(sys.argv[2])
folder.mkdir(exist_ok=True, parents=True)
variants = json.loads(jar.read(root + 'blockstates/monitor.json'))['variants']
for key, variant in variants.items():
    state = dict(entry.split('=') for entry in key.split(','))
    assert variant['model'] == 'energymeter:block/' + state['multiblock_type'], key


def slot(x, y, w, h):
    vertical = 'u' * (y == 0) + 'd' * (y == h - 1)
    horizontal = 'l' * (x == 0) + 'r' * (x == w - 1)
    edges = vertical + horizontal
    if not edges:
        return 'middle'
    if len(edges) == 4:
        return 'normal'
    if len(edges) == 1:
        return 'side_' + edges
    if vertical == 'ud':
        return 'corner_' + horizontal if horizontal else 'horizontal'
    if horizontal == 'lr':
        return 'corner_' + vertical if vertical else 'vertical'
    return 'corner_' + edges


def border(image, edge):
    n = image.width
    return image.crop({'l': (0, 0, 1, n), 'r': (n-1, 0, n, n), 'u': (0, 0, n, 1), 'd': (0, n-1, n, n)}[edge])


for size in (128, 64):
    pack = ZipFile(f'out/energymeter/dist/Illustrated-energymeter-{size}x.zip')
    seen = set()
    for suffix in ('_front', ''):
        tiles = {}
        for w, h in product(range(1, 5), repeat=2):
            canvas = Image.new('RGB', (w * size, h * size))
            for x, y in product(range(w), range(h)):
                name = slot(x, y, w, h)
                model = json.loads(jar.read(root + 'models/block/' + name + '.json'))
                binding = model['textures']['front' if suffix else 'particle']
                assert binding == 'energymeter:block/' + name + suffix
                if name not in tiles:
                    path = root + 'textures/block/' + name + suffix + '.png'
                    tiles[name] = Image.open(BytesIO(pack.read(path))).convert('RGB')
                canvas.paste(tiles[name], (x * size, y * size))
                for dx, dy, a, b in [(1, 0, 'r', 'l'), (0, 1, 'd', 'u')]:
                    if x < dx or y < dy:
                        continue
                    before = slot(x-dx, y-dy, w, h)
                    seen.add((suffix, before, name, a))
                    diff = ImageChops.difference(border(tiles[before], a), border(tiles[name], b))
                    assert max(v for _, v in diff.getextrema()) <= 9, (size, before, name, diff.getextrema())
            if w in (1, 3) and h in (1, 3):
                canvas.save(folder / f'{size}{suffix}-{w}x{h}.png')
        assert len(tiles) == 16
    print(size, len(variants), 'variants, distinct joins', len(seen))
