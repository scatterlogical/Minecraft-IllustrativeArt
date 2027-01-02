"""Compare block and declared placed exports against the matching source JAR and previous production directory."""
import json
from io import BytesIO
from pathlib import Path
from sys import argv
from zipfile import ZipFile
from PIL import Image


def check(namespace, source, previous, size):
    filename = f'Illustrated-{namespace}-{size}x.zip'
    old = ZipFile(Path(previous) / filename)
    new = ZipFile(Path('out') / namespace / 'dist' / filename)
    assert set(old.namelist()) == set(new.namelist())
    count = 0
    roots = tuple(f"assets/{namespace}/textures/{part}/" for part in ("block", "blocks"))
    manifest = Path('Packs') / namespace / 'placed-textures.json'
    placed = {f'assets/{namespace}/textures/{key}.png' for key in json.loads(manifest.read_text())} if (
        manifest.exists()) else set()
    assert placed.issubset(new.namelist())
    for key in new.namelist():
        if (key not in placed and not key.startswith(roots)) or not key.endswith('.png'):
            assert old.read(key) == new.read(key), key
            continue
        stock = Image.open(BytesIO(source.read(key))).convert('RGBA')
        out = Image.open(BytesIO(new.read(key))).convert('RGBA')
        assert out.size == tuple(v * size // 16 for v in stock.size), key
        mask = stock.getchannel('A').resize(out.size, Image.Resampling.NEAREST)
        assert mask.tobytes() == out.getchannel('A').tobytes(), key
        count += 1
    assert count
    print(namespace, size, count, 'exact masks and unchanged non-block assets')


if __name__ == '__main__':
    with ZipFile(argv[2]) as jar:
        for resolution in (128, 64):
            check(argv[1], jar, argv[3], resolution)
