"""Check the actual six-way multipart definition, UV selectors and levels in both standalone ZIPs."""
from itertools import product
from io import BytesIO
import json
from pathlib import Path
import sys
from zipfile import ZipFile
from PIL import Image

ROOT = 'assets/rftoolsstorage/'
STATES = ROOT + 'blockstates/modular_storage.json'


def select(parts, state):
    return [p['apply'] for p in parts if p['when'].items() <= state.items()]


def check(jar, pack, size):
    def get(key):
        return json.loads((pack if key in pack.NameToInfo else jar).read(key))

    def texture(key):
        png = ROOT + 'textures/' + key.split(':')[1] + '.png'
        return Image.open(BytesIO(pack.read(png))).convert('RGBA')

    stock = json.loads(jar.read(STATES))['multipart']
    parts = get(STATES)['multipart']
    assert len(parts) == 126
    axes = [p['when']['facing'] for p in stock if 'facing' in p['when']]
    levels = ['none'] + [p['when']['amount'] for p in stock if 'amount' in p['when']]
    cases = list(product(axes, ['none', 'generic', 'ore'], levels))
    assert len(set(cases)) == 324
    for facing, kind, amount in cases:
        state = dict(facing=facing, type=kind, amount=amount)
        original = select(stock, state)
        applied = select(parts, state)
        assert [m['model'] for m in applied] == [m['model'] for m in original]
        for model in applied:
            assert all(model.get(axis, 0) == original[0].get(axis, 0) for axis in ['x', 'y'])
    for amount in levels[1:]:
        state = dict(facing='north', type='generic', amount=amount)
        name = select(parts, state)[-1]['model']
        model = get(ROOT + 'models/' + name.split(':')[1] + '.json')
        layer = model['elements'][0]
        assert layer['from'] == [12, 5, -0.2] and layer['to'] == [13, 13, 16]
        x, y, u, v = layer['faces']['north']['uv']
        assert u - x == 1 and v - y == 8
        meter = texture(model['textures']['overlaya'])
        assert meter.size == (size, size)
        seen = []
        for row in range(8):
            r, g, b, a = meter.getpixel((int((x + 0.5) * size / 16), int((y + row + 0.5) * size / 16)))
            assert a == 255
            if g > 128:
                assert (r > 160) == amount.startswith('r')
                seen.append(row)
        expected = 0 if amount == 'empty' else int(amount[1]) + 1
        assert seen == list(range(8 - expected, 8)), (size, amount, seen)
    for kind in ['generic', 'ore']:
        model = get(ROOT + 'models/block/storage/overlay' + kind + '.json')
        assert model['render_type'] == 'minecraft:cutout'
        assert model['elements'][0]['from'][2] < 0
        assert texture(model['textures']['overlay']).getbbox() == tuple(p * size // 128 for p in (56, 80, 104, 88))
    print(size, len(cases), 'states and 17 active meter selectors passed')


if __name__ == '__main__':
    with ZipFile(sys.argv[1]) as stock_jar:
        for resolution in (64, 128):
            with ZipFile(Path(sys.argv[2]) / f'Illustrated-rftoolsstorage-{resolution}x.zip') as bundle:
                check(stock_jar, bundle, resolution)
