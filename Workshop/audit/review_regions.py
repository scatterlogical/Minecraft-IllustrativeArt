"""Gather the affected whole textures alongside their stock references for local visual review."""
import argparse
from collections import defaultdict
import json
from pathlib import Path
from zipfile import ZipFile

from io import BytesIO
from parents import archive_bytes, records


def gather(audit, mods, release, output):
    regions = defaultdict(list)
    for record in records(audit / 'regions.jsonl'):
        if record['result'] != 'similar':
            regions[record['id']].append([record['uv'], record['coverage']])
    cases = {row['id']: row['jars'][0] for row in records(audit / 'images.jsonl') if row['id'] in regions}
    output.mkdir(parents=True, exist_ok=False)
    embedded = {row["file"]: row for row in records(audit / "embedded.jsonl")}
    selected = {name: i for i, name in enumerate(sorted(cases))}
    by_source = defaultdict(list)
    for key, provider in cases.items():
        by_source[provider].append(key)
    for filename, keys in by_source.items():
        with ZipFile(BytesIO(archive_bytes(filename, mods, embedded))) as archive:
            for key in keys:
                path = 'assets/' + key.replace(':', '/textures/') + '.png'
                (output / f'{selected[key]}-stock.png').write_bytes(archive.read(path))
    for size in (64, 128):
        with ZipFile(release / f'Illustrated-All-{size}x.zip') as archive:
            for key, index in selected.items():
                path = 'assets/' + key.replace(':', '/textures/') + '.png'
                (output / f'{index}-{size}.png').write_bytes(archive.read(path))
    names = [{'id': key, 'regions': regions[key]} for key in selected]
    (output / 'index.json').write_text(json.dumps(names, indent=1) + '\n', encoding='utf8')
    print(len(names), 'texture triplets')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for field in ('audit', 'mods', 'release', 'output'):
        parser.add_argument(field, type=Path)
    gather(**vars(parser.parse_args()))
