"""Validate mapped faces at both densities and reject any newly empty region in a complete audit."""
import argparse
from collections import Counter
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image
from regions import occupancy

REPAIRED = {
    'industrialforegoing:item/infinity_sword',
    'ars_technica:block/arcane_cannon',
    'rftoolspower:block/dimcell/dimensionalcellwindows',
}


def check(folder, release):
    rows = list(map(json.loads, (folder / 'regions.jsonl').read_text().splitlines()))
    if not rows:
        raise ValueError('Missing face data')
    seen = Counter()
    for size in (64, 128):
        masks = {}
        for key in REPAIRED:
            ns, path = key.split(':')
            with ZipFile(release / f'{size}x/Illustrated-{ns}-{size}x.zip') as pack:
                data = pack.read(f'assets/{ns}/textures/{path}.png')
                with Image.open(BytesIO(data)) as image:
                    masks[key] = image.convert('RGBA').getchannel('A')
        for row in rows:
            key = row['id']
            if key in masks:
                value = occupancy(masks[key], row['uv'])
                if abs(value - row['coverage'][0]) >= .5:
                    raise ValueError(f"Mapped face differs at {size}x in {key} {row['uv']}")
                seen[key] += 1
            elif row['result'] == 'region-empty':
                raise ValueError(f"Empty region in {key} {row['uv']}")
    if set(seen) != REPAIRED:
        raise ValueError('Missing face checks')
    print(len(rows), 'regions audited,', sum(seen.values()), 'density-specific mapped faces verified')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('audit', type=Path)
    parser.add_argument('release', type=Path)
    args = parser.parse_args()
    check(args.audit, args.release)
