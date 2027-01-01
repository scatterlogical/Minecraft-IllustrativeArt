"""Supply pinned JAR, previous dist and an evidence folder after rebuilding Compact Machines."""
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import sys
from zipfile import ZipFile

from PIL import Image, ImageChops

ROOT = 'assets/compactmachines/'
PREFIX = ROOT + 'textures/block/'


def sprite(archive, name):
    return Image.open(BytesIO(archive.read(PREFIX + name + '.png'))).convert('RGBA')


def check(stock, old, pack, size, dest):
    keys = {n for n in stock.namelist() if n.startswith(PREFIX) and n.endswith('.png')}
    assert len(keys) == 21 and keys == {n for n in pack.namelist() if n.startswith(PREFIX) and n.endswith('.png')}
    assert set(old.namelist()) == set(pack.namelist())
    assert all(old.read(n) == pack.read(n) for n in old.namelist() if n not in keys)
    maps = {}
    for name in sorted(keys):
        key = name[len(PREFIX):-4]
        src, out = sprite(stock, key), sprite(pack, key)
        assert out.size == tuple(v * size // 16 for v in src.size), name
        alpha = src.getchannel('A').resize(out.size, Image.Resampling.NEAREST)
        assert alpha.point(lambda v: 255 if v >= 128 else 0).tobytes() == out.getchannel('A').tobytes(), name
        maps[key] = out
    model = json.loads(stock.read(ROOT + 'models/block/machine/machine.json'))
    images = []
    for direction in ['north', 'south', 'east', 'west', 'up', 'down']:
        faces = [e['faces'][direction] for e in model['elements']]
        assert [(f['texture'], f.get('tintindex')) for f in faces] == [('#border', None), ('#tint', 0), ('#overlay', 1)]
        assert all(f.get('uv', [0, 0, 16, 16]) == [0, 0, 16, 16] for f in faces)
    for hue in ['#ffffff', '#f8a84f', '#5984cf', '#45baa8', '#252239', '#bd78c5']:
        face = Image.new('RGBA', (size * 2, size * 2))
        for layer in faces:
            key = model['textures'][layer['texture'][1:]].split('block/')[1]
            tile = maps[key]
            if layer.get('tintindex') == 0:
                red, green, blue, _ = tile.split()
                assert red.tobytes() == green.tobytes() == blue.tobytes()
                tile = ImageChops.multiply(tile, Image.new('RGBA', tile.size, hue))
            face.alpha_composite(tile)
        assert face.getchannel('A').getextrema() == (255, 255)
        images.append(face)
    for index, direction in enumerate(['up', 'north', 'west', 'east', 'down', 'south', 'none']):
        tunnel = maps['tunnels/' + direction].copy()
        tunnel.alpha_composite(maps['tunnels/tunnel'])
        tunnel.alpha_composite(maps['tunnels/indicator'])
        assert tunnel.getchannel('A').getextrema() == (255, 255)
        images.append(tunnel)
    images += [v for key, v in maps.items() if key.startswith(('upgrades/', 'workbench/'))]
    page = Image.new('RGB', (8 * size, 12 * size), '#273038')
    for i, im in enumerate(images):
        page.paste(im, ((i % 4) * size * 2, (i // 4) * size * 2))
    for i in range(4):
        page.paste(maps['wall'], ((2 + i % 2) * size, (10 + i // 2) * size))
    page.save(dest / f'compact-{size}.png')
    print(size, sha256(Path(pack.filename).read_bytes()).hexdigest())


if __name__ == '__main__':
    proof = Path(sys.argv[3])
    proof.mkdir(exist_ok=True, parents=True)
    with ZipFile(sys.argv[1]) as source:
        for side in [128, 64]:
            path = next(Path('out/compactmachines/dist').glob(f'*-{side}x.zip'))
            with ZipFile(path) as current, ZipFile(Path(sys.argv[2]) / path.name) as previous:
                check(source, previous, current, side, proof)
