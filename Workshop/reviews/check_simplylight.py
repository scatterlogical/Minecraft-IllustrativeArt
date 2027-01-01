"""Check packaged lamp faces and generate comparisons using the pinned model UVs."""
import hashlib
import io
import json
import sys
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageStat

ROOT = 'assets/simplylight/'
BLOCK = ROOT + 'textures/block/'


def read(archive, name):
    return json.loads(archive.read(name).decode('utf-8-sig'))


def image(archive, name):
    return Image.open(io.BytesIO(archive.read(name))).convert('RGBA')


def bindings(stock):
    seen = set()
    result = set()

    def model(name, inherited):
        if not name.startswith('simplylight:'):
            return {}
        data = read(stock, ROOT + 'models/' + name.split(':')[1] + '.json')
        textures = {**data.get('textures', {}), **inherited}
        for child in data.get('children', {}).values():
            model(child['parent'], textures)
        if 'elements' not in data:
            if 'parent' in data:
                model(data['parent'], textures)
            return
        for element in data['elements']:
            for face in element['faces'].values():
                key = face['texture']
                while key.startswith('#'):
                    key = textures[key[1:]]
                assert key.startswith('simplylight:block/')
                uv = tuple(face.get('uv', [0, 0, 16, 16]))
                result.add((ROOT + 'textures/' + key.split(':')[1] + '.png', uv))

    def visit(data):
        if isinstance(data, list):
            for item in data:
                visit(item)
        if isinstance(data, dict):
            if 'model' in data and data['model'] not in seen:
                seen.add(data['model'])
                model(data['model'], {})
            for value in data.values():
                visit(value)

    states = [n for n in stock.namelist() if n.startswith(ROOT + 'blockstates/') and n.endswith('.json')]
    for name in states:
        visit(read(stock, name))
    assert (len(states), len(seen), len(result)) == (160, 162, 447)
    print(len(states), 'states', len(seen), 'models', len(result), 'distinct texture and UV pairs')
    return sorted(result)


def crop(im, uv):
    return im.crop(tuple(int(v * im.width / 16) for v in uv))


def check(stock, old, new, size, faces, proof):
    files = {n for n in stock.namelist() if n.startswith(BLOCK) and n.endswith('.png')}
    assert len(files) == 150 and files == {n for n in new.namelist() if n.startswith(BLOCK) and n.endswith('.png')}
    for name in old.namelist():
        if not name.startswith(BLOCK) and not name.endswith('/'):
            assert old.read(name) == new.read(name), name
    used = {name for name, uv in faces}
    metadata = [n for n in stock.namelist() if n.startswith(BLOCK) and n.endswith('.mcmeta')]
    assert len(metadata) == 33
    for name in metadata:
        assert read(stock, name) == read(new, name), name
        assert name[:-7] in used
        companion = name[:-11] + '_ctm.png'
        used.add(companion)
        im = image(new, companion)
        assert im.size == (2 * size, 2 * size)
        for x, y, rails in [(0, 0, ''), (1, 0, 'x'), (0, 1, 'y'), (1, 1, 'corner')]:
            cell = im.crop((x * size, y * size, (x + 1) * size, (y + 1) * size))
            base = image(new, name[:-7])
            # Every interchangeable tile uses the same interior at the quadrant boundary.
            margin = size // 4
            inner = (margin, margin, size - margin, size - margin)
            assert cell.crop(inner).tobytes() == base.crop(inner).tobytes()
            for axis in 'xy':
                for edge in [0, size - 1]:
                    for i in range(size // 4, size * 3 // 4):
                        point = (edge, i) if axis == 'x' else (i, edge)
                        ref = base if axis in rails else im
                        assert cell.getpixel(point) == ref.getpixel(point), (name, rails, point)
    print('Unbound', sorted(files - used))
    assert files - used == {BLOCK + 'glow.png'}
    for name in sorted(files):
        src, dst = image(stock, name), image(new, name)
        assert dst.size == tuple(v * size // 16 for v in src.size)
        alpha = src.getchannel('A').resize(dst.size, Image.Resampling.NEAREST)
        assert max(abs(a - b) for a, b in zip(alpha.tobytes(), dst.getchannel('A').tobytes())) <= 1, name
        if name.endswith('_block_on.png'):
            mean = lambda im: ImageStat.Stat(crop(im, [4, 4, 12, 12]).convert('L')).mean[0]
            assert mean(dst) > mean(image(new, name[:-7] + '.png')) * 2, name
    if proof:
        proof.mkdir(exist_ok=True, parents=True)
        for first in range(0, len(faces), 80):
            page = Image.new('RGB', (1000, 800), '#24252c')
            for i, (key, uv) in enumerate(faces[first:first + 80]):
                for j, archive in enumerate([stock, new]):
                    part = crop(image(archive, key), uv)
                    assert part.getbbox(), (key, uv)
                    scale = min(48 / part.width, 96 / part.height)
                    part = part.resize(tuple(max(1, round(v * scale)) for v in part.size), Image.Resampling.NEAREST)
                    page.paste(part, (100 * (i % 10) + j * 49, 100 * (i // 10)), part)
            page.save(proof / f'faces-{size}-{first}.png')
    print(size, hashlib.sha256(Path(new.filename).read_bytes()).hexdigest())


if __name__ == '__main__':
    with ZipFile(sys.argv[1]) as original:
        pairs = bindings(original)
        for side in (128, 64):
            filename = f'Illustrated-simplylight-{side}x.zip'
            target = Path('out/simplylight/dist') / filename
            with ZipFile(Path(sys.argv[2]) / filename) as previous, ZipFile(target) as pack:
                check(original, previous, pack, side, pairs, Path(sys.argv[3]) if len(sys.argv) > 3 else None)
