"""Package the seven illustrated Minecraft Java resource packs and the optional combined editions."""
import csv
import io
import json
from pathlib import Path
import struct
from zipfile import ZIP_DEFLATED, ZIP_STORED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / 'dist'
OUTPUT.mkdir(exist_ok=True)
PACKS = json.loads((ROOT / 'packs.json').read_text())
CATALOG = json.loads((ROOT / 'catalog.json').read_text())
SIZES = (128, 64)
LAYOUTS = {'pieced': (5, 1), 'full': (8, 6), 'simple': (4, 4), 'horizontal': (4, 1), 'vertical': (1, 4)}


def encode(value):
    return (json.dumps(value, ensure_ascii=True, separators=(',', ':')) + '\n').encode('ascii')


def asset(row):
    return 'assets/' + row['ns'] + '/textures/' + row['key']


def use_native(row):
    if row['ns'] == 'modern_industrialization' and row['key'].startswith('fluid/template/'):
        return 'SVG and exports available. Retain the small native generation strip in the atlas.'
    return row.get('skip', '')


def validate_image(row, data, size):
    if not data.startswith(b'\x89PNG\r\n\x1a\n'):
        raise ValueError(asset(row))
    width, height = struct.unpack('>II', data[16:24])
    if (width, height) != (row['width'] * size // 128, row['height'] * size // 128):
        raise ValueError('Unexpected dimensions for ' + asset(row))
    metadata = row.get('mcmeta', {})
    if 'fusion' in metadata:
        columns, rows = LAYOUTS[metadata['fusion']['layout']]
        if (width, height) != (size * columns, size * rows):
            raise ValueError('Invalid grid for ' + asset(row))
    if 'animation' in metadata:
        values = metadata['animation']
        if height % width or values.get('frametime', 1) <= 0:
            raise ValueError('Invalid animation for ' + asset(row))
        for index in values.get('frames', []):
            if isinstance(index, dict):
                if index.get('time', 1) <= 0:
                    raise ValueError('Invalid frame duration for ' + asset(row))
                index = index['index']
            if not 0 <= index < height // width:
                raise ValueError('Invalid frame for ' + asset(row))


def write_zip(path, files, compression=ZIP_DEFLATED):
    path.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(path, 'w') as archive:
        for key, value in sorted(files.items()):
            if key.startswith('/') or '\\' in key or '..' in key.split('/'):
                raise ValueError(key)
            entry = ZipInfo(key, (2026, 12, 30, 0, 0, 0))
            archive.writestr(entry, value, compress_type=compression)
    with ZipFile(path) as archive:
        if sorted(archive.namelist()) != sorted(files):
            raise ValueError('Archive path mismatch in ' + str(path))
        for key, expected in files.items():
            if archive.read(key) != expected:
                raise ValueError('Content mismatch in ' + key)


def package(name, size, textures, icon):
    title = Path(name).stem.removeprefix('Illustrated-').removesuffix(f'-{size}x').replace('-', ' ')
    validate_image({'width': 128, 'height': 128}, icon, size)
    description = f'Illustrated | {title} | {size}x | Minecraft 1.21.1'
    metadata = encode({'pack': {'pack_format': 34, 'description': description}})
    write_zip(OUTPUT / name, {'pack.mcmeta': metadata, 'pack.png': icon, **textures})


def report():
    keys = {asset(row) for row in CATALOG}
    if len(keys) != len(CATALOG) or len(keys) != sum(info[2] for info in PACKS.values()):
        raise ValueError('Missing or duplicate inventory paths')
    with (ROOT / 'coverage.csv').open('w', encoding='ascii', newline='') as handle:
        table = csv.writer(handle)
        table.writerow(['mod', 'texture', 'state', 'full_width', 'full_height', 'lite_width', 'lite_height',
                        'fusion', 'animation_frames', 'note'])
        for row in CATALOG:
            reason = use_native(row)
            state = 'native' if row.get('skip') else 'source only' if reason else 'included'
            width, height = row.get('width', 0), row.get('height', 0)
            metadata = row.get('mcmeta', {})
            layout = metadata.get('fusion', {}).get('layout', '')
            count = height // width if 'animation' in metadata else ''
            table.writerow([row['ns'], row['key'], state, width, height, width // 2, height // 2,
                            layout, count, reason])


def build():
    report()
    standalone = {}
    for size in SIZES:
        combined = {}
        for namespace, (title, version, expected, icon) in PACKS.items():
            rows = [row for row in CATALOG if row['ns'] == namespace]
            if len(rows) != expected:
                raise ValueError('Incomplete inventory for ' + namespace)
            textures = {}
            for row in rows:
                if row.get('skip'):
                    continue
                key = asset(row) + '.png'
                data = (ROOT / 'png' / str(size) / key).read_bytes()
                validate_image(row, data, size)
                if use_native(row):
                    continue
                textures[key] = data
                if row.get('mcmeta'):
                    textures[key + '.mcmeta'] = encode(row['mcmeta'])
            picture = textures[f'assets/{namespace}/textures/{icon}.png']
            name = f'{size}x/Illustrated-{title.replace(" ", "-")}-{size}x.zip'
            package(name, size, textures, picture)
            standalone[name] = (OUTPUT / name).read_bytes()
            if combined.keys() & textures.keys():
                raise ValueError('Colliding paths')
            combined.update(textures)
        picture = combined['assets/moderndynamics/textures/item/extractor.png']
        package(f'Illustrated-Seven-{size}x.zip', size, combined, picture)
        print(size, 'px edition:', sum(key.endswith('.png') for key in combined), 'textures,',
              sum(key.endswith('.mcmeta') for key in combined), 'metadata records.')
    write_zip(OUTPUT / 'Illustrated-Individual-Packs.zip', standalone, ZIP_STORED)
    with ZipFile(OUTPUT / 'Illustrated-Individual-Packs.zip') as collection:
        for name in collection.namelist():
            with ZipFile(io.BytesIO(collection.read(name))) as single:
                if single.testzip() or 'pack.mcmeta' not in single.namelist():
                    raise ValueError(name)


if __name__ == '__main__':
    build()
