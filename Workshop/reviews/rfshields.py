"""Check animated Builder fields against the JAR metadata and exercise all four neighbouring selectors."""
from pathlib import Path
from io import BytesIO
from zipfile import ZipFile
import json
import sys
from PIL import Image

ROOT = 'assets/rftoolsbuilder/textures/block/'


def inspect(source, pack, size):
    def read(key):
        return Image.open(BytesIO(pack.read(ROOT + key + '.png'))).convert('RGBA')

    for name in pack.namelist():
        if name.startswith(ROOT) and name.endswith('.png'):
            assert name in source.NameToInfo
            meta = name + '.mcmeta'
            if meta in source.NameToInfo:
                assert json.loads(source.read(meta)) == json.loads(pack.read(meta))
    assert read('effects/black').getcolors() == [(size * size, (0, 0, 0, 255))]
    for key in ['supportblock', 'supportyellowblock', 'supportredblock', 'shield/shieldfull',
                'shield/shieldtransparent']:
        stock = Image.open(BytesIO(source.read(ROOT + key + '.png'))).convert('RGBA')
        alpha = stock.getchannel('A').getextrema()
        assert read(key).getchannel('A').getextrema() == alpha
    for family, count in [('shield', 51), ('shieldstripes', 8)]:
        fields = [read(f'{family}/shield{i}') for i in range(4)]
        assert all(field.size == (size, count * size) for field in fields)
        for strip in fields:
            # The two side axes use y and x+z. One bottom quad transposes the top UV direction.
            # Test all four edges under either index change, retaining the normal within-tile slope.
            for coords in [(0, 0, 1, count * size), (size - 1, 0, size, count * size)]:
                assert fields[0].crop(coords).tobytes() == strip.crop(coords).tobytes()
            frames = set()
            for i in range(count):
                for y in (size * i, size * (i + 1) - 1):
                    line = (0, y, size, y + 1)
                    assert fields[0].crop(line).tobytes() == strip.crop(line).tobytes()
                frame = strip.crop((0, i * size, size, (i + 1) * size))
                frames.add(frame.tobytes())
                lo, hi = frame.getchannel('A').getextrema()
                if family == 'shield':
                    assert 70 <= lo <= 86 and 125 <= hi <= 196, (i, lo, hi)
                else:
                    assert lo == 0 and 70 <= hi <= 85, (i, lo, hi)
            assert len(frames) == count
        assert len({field.tobytes() for field in fields}) == 4
    print(size, '236 shield frames, all selector margins and support opacity passed')


if __name__ == '__main__':
    with ZipFile(sys.argv[1]) as original:
        for resolution in [64, 128]:
            with ZipFile(Path(sys.argv[2]) / f'Illustrated-rftoolsbuilder-{resolution}x.zip') as archive:
                inspect(original, archive, resolution)
