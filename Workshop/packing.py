"""Package the current mod at both resolutions."""
import json
import struct
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

LAYOUTS = {'pieced': (5, 1), 'full': (8, 6), 'simple': (4, 4), 'horizontal': (4, 1), 'vertical': (1, 4)}


def encode(value):
    return (json.dumps(value, ensure_ascii=True, separators=(',', ':')) + '\n').encode('ascii')


def asset(row):
    return 'assets/' + row['ns'] + '/textures/' + row['key']



def validate_image(row, data, size):
    if not data.startswith(b'\x89PNG\r\n\x1a\n'):
        raise ValueError(asset(row))
    width, height = struct.unpack('>II', data[16:24])
    if row.get('fixedResolution'):
        size = 128
    if (width, height) != (row['width'] * size // 128, row['height'] * size // 128):
        raise ValueError('Unexpected dimensions for ' + asset(row))
    metadata = row.get('mcmeta', {})
    if 'fusion' in metadata:
        columns, rows = LAYOUTS[metadata['fusion'].get('layout', 'full')]
        if (width, height) != (size * columns, size * rows):
            raise ValueError('Invalid grid for ' + asset(row))
    if row.get('companion') and (width, height) != (2 * size, 2 * size):
        raise ValueError('Invalid CTM sheet for ' + asset(row))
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
