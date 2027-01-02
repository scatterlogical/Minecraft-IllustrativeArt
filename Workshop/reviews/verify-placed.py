"""Compare production ZIPs with a baseline and check stock frame layouts at both resolutions."""
import json
import subprocess
import sys
from argparse import ArgumentParser
from collections import Counter
from io import BytesIO
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from PIL import Image

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from packing import RENDER_TARGETS, check_render_targets


def connected(image, key, preview, size, data):
    assert image.width == image.height and image.width % 4 == 0
    name = key.split('/')[-1].removesuffix('_connected')
    output = preview / f'{name}-{size}.png'
    if name in {'wing', 'tempered_wing', 'platinum_casing', 'levitite', 'pearlescent_levitite'}:
        with TemporaryDirectory() as folder:
            Path(folder, name + '_connected.png').write_bytes(data)
            subprocess.run(['node', HERE / 'create-omni.cjs', folder, name, output], check=True)
        return
    assert image.getchannel('A').getextrema() == (255, 255), key
    tile = image.width // 4
    sample = Image.new('RGBA', (3 * tile, 3 * tile))
    for row in range(3):
        for column in range(3):
            x, y = (column + 1) * tile, row * tile
            sample.paste(image.crop((x, y, x + tile, y + tile)), (column * tile, row * tile))
    sample.save(output)


def verify_frames(image, layout, key, animation):
    width, height, columns, stock, masks = layout
    assert stock == animation, key
    rows, remainder = divmod(len(masks), columns)
    assert not remainder and image.width % columns == image.height % rows == 0, key
    w, h = image.width // columns, image.height // rows
    assert w * height == h * width, (key, image.size, width, height)
    if animation is not None:
        assert animation.get('width', min(image.size)) == w, key
        assert animation.get('height', min(image.size)) == h, key
    frames = []
    for index, mask in enumerate(masks):
        x, y = index % columns * w, index // columns * h
        frame = image.crop((x, y, x + w, y + h))
        assert (frame.getchannel('A').getbbox() is None) == (mask == []), (key, index)
        frames.append(frame)
    if animation is None:
        return
    duration = animation.get('frametime', 1)
    sequence = animation.get('frames', list(range(len(frames))))
    assert duration > 0 and sequence, key
    played = set()
    for entry in sequence:
        if isinstance(entry, dict):
            assert entry.get('time', duration) > 0, key
            entry = entry['index']
        assert 0 <= entry < len(frames), key
        played.add(entry)
    if len(played) > 1:
        first = frames[min(played)].tobytes()
        assert any(frames[index].tobytes() != first for index in played), ('static playback', key)


def inspect(ns, layouts, size, before, after, preview, dimensions, counts):
    relative = Path(ns, 'dist', f'Illustrated-{ns}-{size}x.zip')
    with ZipFile(before / relative) as old, ZipFile(after / relative) as new:
        check_render_targets(ns, new)
        assert len(set(new.namelist())) == len(new.namelist())
        assert set(old.namelist()) | set(RENDER_TARGETS.get(ns, {}).values()) == set(new.namelist()), ns
        prefix = f'assets/{ns}/textures/block/'
        expected = {prefix + key + '.png' for key in layouts}
        for path in old.namelist():
            if path not in expected:
                assert old.read(path) == new.read(path), path
        for key, layout in layouts.items():
            path = prefix + key + '.png'
            data = new.read(path)
            image = Image.open(BytesIO(data)).convert('RGBA')
            if size == 128:
                dimensions[key] = image.size
            else:
                assert dimensions[key] == (2 * image.width, 2 * image.height), path
            meta = path + '.mcmeta'
            animation = json.loads(new.read(meta)).get('animation') if meta in new.namelist() else None
            verify_frames(image, layout, path, animation)
            if key.endswith('_connected'):
                connected(image, key, preview, size, data)
            if size == 128:
                counts['paths'] += 1
                counts['connected'] += int(key.endswith('_connected'))
                if animation is not None:
                    counts['animations'] += 1
                    counts['animation frames'] += len(layout[4])
        counts['archives'] += 1


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('before', type=Path)
    parser.add_argument('after', type=Path)
    parser.add_argument('preview', type=Path)
    args = parser.parse_args()
    if not __debug__:
        parser.error('Assertions must be enabled')
    args.preview.mkdir(exist_ok=True, parents=True)
    totals = Counter()
    for source in sorted((HERE.parents[1] / 'Packs').glob('*/footprints.json')):
        dimensions = {}
        for size in (128, 64):
            inspect(source.parent.name, json.loads(source.read_text()), size, args.before, args.after,
                    args.preview, dimensions, totals)
    assert totals['archives']
    print(dict(totals))
