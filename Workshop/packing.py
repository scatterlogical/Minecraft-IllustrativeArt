"""Package the current mod at both resolutions."""
import json
import struct
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

LAYOUTS = {'pieced': (5, 1), 'full': (8, 6), 'simple': (4, 4), 'horizontal': (4, 1), 'vertical': (1, 4)}


# Extra resources selected by Java. Unqualified WoodType names select the minecraft sign atlas.
RENDER_TARGETS = {
    # 0.4.7 door models select the parent directory while sprites ship under metro/door.
    'bellsandwhistles': {
        'block/metro/door/' + name: 'assets/bellsandwhistles/textures/block/metro/' + name + '.png'
        for name in ('metro_door_side', 'folding_metro_door_top', 'folding_metro_door_bottom',
                     'sliding_metro_door_top', 'sliding_metro_door_bottom')
    },
    'deeperdarker': {
        'entity/signs/' + name: 'assets/minecraft/textures/entity/signs/' + name + '.png'
        for name in ('bloom', 'echo', 'hanging/bloom', 'hanging/echo')
    },
    'mekmm': {
        'block/large_machine/large_wind_generator/base': 'assets/mekmm/render/large_wind_generator.png',
        'block/large_machine/solar_heat_generator/solar_heat_generator': 'assets/mekmm/render/solar_heat_generator.png',
    }
}


def check_render_targets(ns, archive):
    for key, target in RENDER_TARGETS.get(ns, {}).items():
        canonical = f'assets/{ns}/textures/{key}.png'
        if target not in archive.NameToInfo or canonical not in archive.NameToInfo:
            raise ValueError('Missing binding for ' + target)
        if archive.read(target) != archive.read(canonical):
            raise ValueError('Different artwork at ' + target)


def encode(value):
    return (json.dumps(value, ensure_ascii=True, separators=(',', ':')) + '\n').encode('ascii')


def asset(row):
    return 'assets/' + row['ns'] + '/textures/' + row['key']



def scaled_metadata(row, size):
    original = row.get('mcmeta', {})
    if 'animation' not in original or row.get('fixedResolution') or size == 128:
        return original
    animation = original['animation'].copy()
    for field in ('width', 'height'):
        if field in animation:
            value, remainder = divmod(animation[field] * size, 128)
            if remainder or value <= 0:
                raise ValueError('Non-integral frame dimension for ' + asset(row))
            animation[field] = value
    return dict(original, animation=animation)


def frame_size(width, height, settings):
    side = min(width, height)
    x = settings.get('width', width if 'height' in settings else side)
    y = settings.get('height', height if 'width' in settings else side)
    if min(x, y) <= 0 or width % x or height % y:
        raise ValueError('Invalid sheet geometry')
    return x, y


def validate_image(row, data, size):
    if not data.startswith(b'\x89PNG\r\n\x1a\n'):
        raise ValueError(asset(row))
    width, height = struct.unpack('>II', data[16:24])
    if row.get('fixedResolution'):
        size = 128
    if (width, height) != (row['width'] * size // 128, row['height'] * size // 128):
        raise ValueError('Unexpected dimensions for ' + asset(row))
    metadata = scaled_metadata(row, size)
    if 'fusion' in metadata:
        columns, rows = LAYOUTS[metadata['fusion'].get('layout', 'full')]
        if metadata['fusion'].get('layout', 'full') == 'full' and width == height:
            rows = columns
        if (width, height) != (size * columns, size * rows):
            raise ValueError('Invalid grid for ' + asset(row))
    if row.get('companion') and (width, height) != (2 * size, 2 * size):
        raise ValueError('Invalid CTM sheet for ' + asset(row))
    if 'animation' in metadata:
        values = metadata['animation']
        x, y = frame_size(width, height, values)
        if values.get('frametime', 1) <= 0:
            raise ValueError('Invalid animation for ' + asset(row))
        for index in values.get('frames', []):
            if isinstance(index, dict):
                if index.get('time', 1) <= 0:
                    raise ValueError('Invalid frame duration for ' + asset(row))
                index = index['index']
            if not isinstance(index, int) or not 0 <= index < (width // x) * (height // y):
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
