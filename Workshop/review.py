"""Pair the two rendered sizes and index every tile. Accept a build folder or an assembled release."""
import argparse
import csv
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageDraw

from packing import frame_size


def pairs(source):
    catalog = source / 'catalog.json'
    if catalog.is_file():
        for row in json.loads(catalog.read_text()):
            name = 'assets/' + row['ns'] + '/textures/' + row['key'] + '.png'
            paths = [source / 'png' / size / name for size in ('64', '128')]
            settings = row.get('mcmeta', {}).get('animation')
            with Image.open(paths[0]) as small, Image.open(paths[1]) as large:
                yield name, small, large, settings
    else:
        with ZipFile(source / 'Illustrated-All-64x.zip') as one, ZipFile(source / 'Illustrated-All-128x.zip') as two:
            names = {k for k in one.namelist() if '/textures/' in k and k.endswith('.png')}
            if names != {k for k in two.namelist() if '/textures/' in k and k.endswith('.png')}:
                raise ValueError('The two renders cover different assets')
            for name in sorted(names):
                key = name + '.mcmeta'
                settings = json.loads(two.read(key)).get('animation') if key in two.NameToInfo else None
                with Image.open(one.open(name)) as small, Image.open(two.open(name)) as large:
                    yield name, small, large, settings


def inspect(source, output, size, columns, rows, frames, selected):
    output.mkdir(exist_ok=True, parents=True)
    count = 0
    with (output / 'index.csv').open('w', newline='', encoding='utf8') as stream:
        index = csv.writer(stream)
        index.writerow(['page', 'row', 'column', 'image', 'frame', '64', '128'])
        for name, small, large, animation in pairs(source):
            if selected and name.split('/')[1] not in selected:
                continue
            a, b = small.convert('RGBA'), large.convert('RGBA')
            nx, ny = 1, 1
            if animation is not None:
                w, h = frame_size(*b.size, animation)
                nx, ny = b.width // w, b.height // h
            for frame in range(nx * ny if frames else 1):
                if not count % (columns * rows):
                    page = count // (columns * rows)
                    result = Image.new('RGB', (size * columns * 2, size * rows), '#474d58')
                    draw = ImageDraw.Draw(result)
                x, y = count % columns, count // columns % rows
                index.writerow([page, y, x, name, frame, a.size, b.size])
                if (x + y) % 2:
                    draw.rectangle((x*2*size, y*size, (x+1)*2*size-1, (y+1)*size-1), fill='#9e9382')
                for side, image in enumerate([a, b]):
                    w, h = image.width // nx, image.height // ny
                    u, v = frame % nx * w, frame // nx * h
                    tile = image.crop((u, v, u+w, v+h))
                    tile.thumbnail((size-1, size-1), Image.Resampling.LANCZOS)
                    result.paste(tile, ((2*x+side)*size+(size-tile.width)//2, y*size+(size-tile.height)//2), tile)
                count += 1
                if count % (columns * rows) == 0:
                    result.save(output / f'pair-{page}.png')
        if count % (columns * rows):
            height = (y + 1) * size
            result.crop((0, 0, result.width, height)).save(output / f'pair-{page}.png')
    if not count:
        raise ValueError('Empty selection')
    print(count, 'paired samples across', page + 1, 'pages')


if __name__ == '__main__':
    options = argparse.ArgumentParser(description=__doc__)
    options.add_argument('source', type=Path)
    options.add_argument('output', type=Path)
    options.add_argument('--size', type=int, default=48)
    options.add_argument('--columns', type=int, default=16)
    options.add_argument('--rows', type=int, default=20)
    options.add_argument('--frames', action='store_true', help='Include every animation cell')
    options.add_argument('--only', nargs='+', help='Limit to named namespaces')
    args = options.parse_args()
    inspect(args.source, args.output, args.size, args.columns, args.rows, args.frames, args.only)
