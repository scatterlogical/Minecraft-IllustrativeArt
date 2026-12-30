"""Package local client comparisons into an offline HTML viewer, without distributing game binaries."""
import argparse
from base64 import b64encode
from collections import defaultdict
import csv
from hashlib import sha256
from html import escape
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
SIZES = ['stock', '64x', '128x']


def picture(path, label, digest=None):
    data = path.read_bytes()
    if not data.startswith(b'\x89PNG\r\n\x1a\n') or (digest and sha256(data).hexdigest() != digest):
        raise ValueError('Changed client capture ' + str(path))
    image = b64encode(data).decode('ascii')
    return (f'<figure data-size="{label}"><figcaption>{label}</figcaption>'
            f'<img loading="lazy" alt="{label} client capture" src="data:image/png;base64,{image}"></figure>')


def worlds(reports):
    for report in reports:
        for row in json.loads((report / 'frames.json').read_text(encoding='utf8')):
            heading = row['group'].replace('_', ' ').title()
            heading += f" / {row['page'] + 1:02d} / take {row['sample'] + 1}"
            names = [subject.replace('single=', '') for subject in row['subjects']]
            views = ''.join(picture(report / row['images'][size], size, row['digests'][size]) for size in SIZES)
            category = 'Inventory' if row['group'] == 'inventory' else 'World'
            yield category, heading, names, views


def menus(folders):
    groups = []
    for folder in folders:
        ids = defaultdict(list)
        seen = set()
        with (folder / 'probe/gui-review.tsv').open(encoding='utf8') as stream:
            for row in csv.DictReader(stream, delimiter='\t'):
                name = row['page']
                if not re.fullmatch(r'gui-[0-9]+\.png', name):
                    raise ValueError('Unexpected page ' + name)
                key = row['id'], row['variant']
                if row['status'] != 'ok' or key in seen:
                    raise ValueError('Failed or duplicate draw ' + str(key))
                seen.add(key)
                ids[name].append((key, row['x'], row['y'], row['width'], row['height']))
        groups.append(ids)
    if not groups[0] or groups[0] != groups[1]:
        raise ValueError('Unmatched GUI draws')
    for index, (page, rows) in enumerate(groups[0].items()):
        pictures = ''.join(picture(path / 'probe' / page, size) for path, size in zip(folders, SIZES[1:]))
        names = list(dict.fromkeys(row[0][0] for row in rows))
        yield 'Interfaces', f"Sheet {index + 1:03d} / {len(rows)} draws", names, pictures


def pages(args):
    if args.items:
        inventory = defaultdict(list)
        with args.items.with_name('cells.tsv').open(encoding='utf8') as stream:
            for row in csv.DictReader(stream, delimiter='\t'):
                inventory[row['item']].append(row['condition'])
        if not inventory or any(sorted(sizes) != sorted(SIZES) for sizes in inventory.values()):
            raise ValueError('Incomplete inventory comparison')
        names = ['Read down each column of triplets. From left to right each row shows stock, 64x and 128x.']
        names.extend(f'{i + 1}. {name}' for i, name in enumerate(inventory))
        yield 'Inventory', 'Default stacks', names, picture(args.items, 'Inventory')
    yield from worlds(args.reports)
    if args.gui:
        yield from menus(args.gui)


def build(args):
    template = (ROOT / 'gallery.template').read_text(encoding='utf8')
    before, after = template.split('<!-- screens -->')
    count = 0
    with args.output.open('x', encoding='utf8') as stream:
        stream.write(before)
        for category, title, names, pictures in pages(args):
            label = escape(title)
            tags = ''.join(f'<li>{escape(s)}</li>' for s in names)
            stream.write(f'<article data-group="{category}" hidden><h2>{label}</h2>')
            stream.write(f'<ul>{tags}</ul>{pictures}</article>\n')
            count += 1
        stream.write(after)
    print('Embedded', count, 'comparison pages')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path)
    parser.add_argument('reports', type=Path, nargs='+')
    parser.add_argument('--gui', type=Path, nargs=2, metavar=('GUI64', 'GUI128'))
    parser.add_argument('--items', type=Path, help='Comparison sheet from review_items.cjs')
    build(parser.parse_args())
