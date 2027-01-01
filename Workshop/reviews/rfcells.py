"""Check the glass mesh, four phases of every cell seam, gauge state and furnace overlays."""
import json
from collections import Counter
from io import BytesIO
from pathlib import Path
import sys
from zipfile import ZipFile
from PIL import Image

ROOT = 'assets/rftoolspower/'
GLASS = ROOT + 'models/block/dimcell/main.json'


def geometry(archive):
    model = json.loads(archive.read(GLASS))
    shapes = Counter(json.dumps(p, sort_keys=True) for p in model.pop('elements'))
    return model, shapes


def inspect(jar, pack, size):
    before, old = geometry(jar)
    after, new = geometry(pack)
    assert before == after
    assert set(old.values()) == {4} and set(new.values()) == {1}
    assert len(new) == 13 and old.keys() == new.keys()

    def read(name):
        return Image.open(BytesIO(pack.read(ROOT + 'textures/block/' + name + '.png'))).convert('RGBA')

    def band(key, i, lower):
        v = (i + lower) * size - lower
        return read(key).crop((0, v, size, v + 1)).tobytes()

    for tier in range(1, 4):
        for i in range(4):
            for a in ['upper', 'middle']:
                for b in ['middle', 'lower']:
                    top = band(f'powercell/cell{a}_t{tier}', i, 1)
                    bottom = band(f'powercell/cell{b}_t{tier}', i, 0)
                    assert top == bottom, (tier, i, a, b)
    for i in range(6):
        meter = read('monitor/power_monitor' + str(i))
        for j in range(5):
            assert (meter.getpixel((size // 2, (94 - 15 * j) * size // 128))[0] > 150) == (j < i)
    glow = read('coalgenerator_glow')
    base = read('coalgenerator')
    for y in range(4 * size):
        for x in range(size):
            if glow.getpixel((x, y))[-1] > 127:
                assert base.getpixel((x, y % size))[0] < 60
    print(size, '13 unique glass elements, 48 coupled edges, six levels and four glow masks')


if __name__ == '__main__':
    with ZipFile(sys.argv[1]) as stock:
        for side in [64, 128]:
            with ZipFile(Path(sys.argv[2]) / f'Illustrated-rftoolspower-{side}x.zip') as output:
                inspect(stock, output, side)
