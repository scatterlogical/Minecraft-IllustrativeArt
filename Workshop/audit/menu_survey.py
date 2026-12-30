"""Find likely displaced controls on stock GUI, screen and recipe sheets at both release resolutions.

Optional survey only. Install SciPy for connected component analysis (tested with scipy==1.17.0,
numpy==2.3.5, Pillow==13.0.0). From production run after the compatibility audit:
    python Workshop/audit/menu_survey.py --audit out/audit --mods path/to/mods --release out/all
Add --outside-plan to exclude the frozen probe/gui_cases.tsv. Default output is audit/menu-survey.jsonl.
The output records missing slot-edge contrast, alpha component bounds and the fraction of newly blank
8x8 cells at native scale. These are review leads, including legitimate silhouette changes in individual
icons. Use guiart/test_crops.py for fixed regression checks at known control and slot locations.
"""

import argparse
import csv
from importlib.util import find_spec
from collections import defaultdict
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

import numpy as np
from PIL import Image

from art import source_pixels, write
from parents import archive_bytes, records


def stock_slots(image):
    """Find aligned inset edges of typical 18x18 slots. Ignore hidden RGB in transparent margins."""
    gray = np.asarray(image.convert('L'), dtype=np.int16)
    if min(gray.shape) < 18:
        return []

    def strong(view):
        edges = np.abs(np.diff(view, axis=0)) >= 6
        sums = np.cumsum(np.pad(edges, ((0, 0), (1, 0))), axis=1, dtype=np.int32)
        lines = sums[:, 17:-1] - sums[:, 1:-17] >= 15
        return lines[16:] & lines[:-16]

    hits = strong(gray) & strong(gray.T).T
    visible = np.asarray(image.getchannel('A')) > 31
    slots = []
    for y, x in zip(*np.where(hits)):
        if not hits[y, x] or not visible[y + 1:y + 17, x + 1:x + 17].all():
            continue
        y, x = int(y), int(x)
        inside = gray[y + 1:y + 17, x + 1:x + 17]
        above = gray[y, x + 2:x + 16]
        below = gray[y + 17, x + 2:x + 16]
        if inside.std() > 25 or abs(above.mean() - below.mean()) < 18 or above.std() > 7 or below.std() > 7:
            continue
        slots.append((x, y))
        hits[y:y + 18, max(0, x - 17):x + 18] = False
    return slots


def missing_slots(image, slots):
    if not slots:
        return []
    gray = np.asarray(image.convert('L'), dtype=np.int16)
    visible = np.asarray(image.getchannel('A')) > 25

    def border(view):
        strip = view[:, 3:-3]
        inner = strip[5:13].mean()
        top = np.abs(strip[:3] - inner).mean(axis=1).max()
        bottom = np.abs(strip[-3:] - inner).mean(axis=1).max()
        return min(top, bottom)

    failed = []
    for x, y in slots:
        box = gray[y:y + 18, x:x + 18]
        if min(border(box), border(box.T)) < 6 or not visible[y + 9, x + 9]:
            failed.append((x, y))
    return failed


def components(mask):
    from scipy import ndimage

    labels, _ = ndimage.label(mask, structure=np.ones((3, 3)))
    areas = np.bincount(labels.ravel())
    for index, (sy, sx) in enumerate(ndimage.find_objects(labels), 1):
        if areas[index] >= 12 and min(sy.stop - sy.start, sx.stop - sx.start) >= 2:
            yield sx.start, sy.start, sx.stop, sy.stop, int(areas[index])


def blank_cells(original, target):
    height, width = (dimension // 8 * 8 for dimension in original.shape)
    if not height or not width:
        return 0.0

    def cells(data):
        return data[:height, :width].reshape(height // 8, 8, width // 8, 8).sum(axis=(1, 3))

    before = cells(original) > 20
    after = cells(target) >= 2
    return round(float((before & ~after).sum()) / max(1, int(before.sum())), 3)


def inspect(archive, packs, key):
    name = 'assets/' + key.replace(':', '/textures/') + '.png'
    def rgba(blob):
        with Image.open(BytesIO(blob)) as source:
            return source.convert('RGBA')

    flags = set()
    try:
        image = source_pixels(archive.read(name), flags, rgba)
    except (ValueError, OSError) as error:
        return dict(id=key, unreadable=str(error))
    original = np.asarray(image.getchannel('A')) > 31
    boxes = list(components(original))
    slots = stock_slots(image)
    result = dict(id=key, size=image.size, components=len(boxes), slots=len(slots), flags=sorted(flags))
    for density, pack in zip(('64', '128'), packs):
        with Image.open(BytesIO(pack.read(name))) as png:
            current = png.convert('RGBA').resize(image.size, Image.Resampling.NEAREST)
        target = np.asarray(current.getchannel('A')) > 25
        dropped = [(x, y, a, b) for x, y, a, b, count in boxes if target[y:b, x:a].sum() < .08 * count]
        retention = float((original & target).sum()) / max(1, int(original.sum()))
        result[density] = dict(lost=dropped, slots=missing_slots(current, slots), retention=round(retention, 3),
                               blank=blank_cells(original, target))
    return result


def survey(args):
    excluded = set()
    if args.outside_plan:
        table = Path(__file__).resolve().parents[1] / 'probe/gui_cases.tsv'
        with table.open(encoding='utf8') as stream:
            excluded.update(row['id'] for row in csv.DictReader(stream, delimiter='\t'))
    embedded = {r['file']: r for r in records(args.audit / 'embedded.jsonl')}
    groups = defaultdict(list)
    for row in records(args.audit / 'images.jsonl'):
        key = row['id']
        path = key.partition(':')[2]
        if key in excluded or not path.startswith(('gui', 'screen/', 'jei/', 'xei/', 'wtlib/guis/')):
            continue
        if not row['jars']:
            yield dict(id=key, unreadable='no provider')
        else:
            groups[row['jars'][0]].append(key)
    with ZipFile(args.release / 'Illustrated-All-64x.zip') as small, \
            ZipFile(args.release / 'Illustrated-All-128x.zip') as large:
        for jar, keys in sorted(groups.items()):
            source = args.mods / jar
            if not source.exists():
                source = BytesIO(archive_bytes(jar, args.mods, embedded))
            with ZipFile(source) as archive:
                for key in keys:
                    yield inspect(archive, (small, large), key)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ('audit', 'mods', 'release'):
        parser.add_argument('--' + name, type=Path, required=True)
    parser.add_argument('--outside-plan', action='store_true')
    parser.add_argument('--output', type=Path)
    args = parser.parse_args()

    if not find_spec("scipy"):
        parser.error('This optional survey requires SciPy. Install with python -m pip install scipy==1.17.0')
    output = args.output or args.audit / 'menu-survey.jsonl'
    write(output, survey(args))
    rows = list(records(output))
    print(f'{len(rows)} sheets, {sum("unreadable" in row for row in rows)} unreadable')
    for density in ('64', '128'):
        count = sum(bool(row[density]['slots']) for row in rows if density in row)
        print(f'{density}x potential missing slot edges on {count} sheets. See {output} for manual review.')


if __name__ == '__main__':
    main()
