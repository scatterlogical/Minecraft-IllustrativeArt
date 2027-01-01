"""Inspect the exported Quark PNGs using the two pinned packs as the scope."""

from argparse import ArgumentParser
import json
from pathlib import Path
from zipfile import ZipFile

from PIL import Image

from check_uv import inspect
from quark_pots import collect


def check_pots(geometry, folder, size):
    prefix = 'assets/quark/models/block/'
    clay = 'quark:block/potted/sea_pickle'
    with ZipFile(folder / 'dist' / f'Illustrated-quark-{size}x.zip') as archive:
        with Image.open(folder / 'png' / str(size) / 'assets/quark/textures/block/potted/sea_pickle.png') as source:
            alpha = source.convert('RGBA').getchannel('A')
        for name, contract in geometry['variants'].items():
            model = json.loads(archive.read(prefix + 'potted_' + name + '.json'))
            assert model['textures'] == dict(contract['textures'], flowerpot=clay)
            assert model['elements'] == [geometry['elements'][i] for i in contract['parts']]
            for element in model['elements']:
                for face in element['faces'].values():
                    if face['texture'] != '#flowerpot':
                        continue
                    x, y, u, v = (round(coord * size / 16) for coord in face['uv'])
                    cut = alpha.crop((min(x, u), min(y, v), max(x, u), max(y, v)))
                    assert cut.getextrema() == (255, 255), (name, face)
    print(size, '12 pot models retain geometry and sample solid clay')


def check_tiles(folder, size):
    base = folder / 'png' / str(size) / 'assets/quark/textures/block'

    def load(name):
        with Image.open(base / (name + '.png')) as source:
            return source.convert('RGBA')

    for name, count in [('blaze_lantern', 5), ('duskbound_lantern', 4)]:
        sheet = load(name)
        assert sheet.size == (size, size * count)
        frames = [sheet.crop((0, y, size, y + size)) for y in range(0, sheet.height, size)]
        assert len({frame.tobytes() for frame in frames}) == count, name
        assert all(frame.getchannel('A').getextrema() == (255, 255) for frame in frames)
    for pole in ['north', 'south', 'side']:
        name = 'magnet_' + pole
        on, off = load(name + '_on'), load(name + '_off')
        alpha = load(name + '_on_overlay').getchannel('A')
        changes = covered = 0
        for y in range(size):
            for x in range(size):
                if on.getpixel((x, y)) != off.getpixel((x, y)):
                    changes += 1
                    covered += int(alpha.getpixel((x, y)) > 0)
        assert 0 < changes == covered, (name, changes, covered)
    grate = load('grate').getchannel('A')
    step = size // 16
    for y in range(size):
        for x in range(size):
            rail = x // step % 4 in (1, 2) or y // step % 4 in (1, 2)
            assert grate.getpixel((x, y)) == 255 * rail, (x, y)
    for species in ('ancient', 'azalea', 'blossom'):
        for part in ('log', 'log_top'):
            name = species + '_' + part
            assert load(name).tobytes() != load('stripped_' + name).tobytes(), name
    print(size, 'lantern frames, magnet coverage, grate spacing and log variants OK')


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('quark', type=Path)
    parser.add_argument('railways', type=Path)
    parser.add_argument('folder', type=Path)
    args = parser.parse_args()
    shipped = {r['key'] for r in json.loads((args.folder / 'catalog.json').read_text())
               if r['ns'] == 'quark' and r['key'].startswith('block/')}
    expected = set()
    prefix = 'assets/quark/textures/'
    for file in (args.quark, args.railways):
        with ZipFile(file) as jar:
            expected.update(name[len(prefix):-4] for name in jar.namelist()
                            if name.startswith(prefix + 'block/') and name.endswith('.png'))
            if file == args.quark:
                pots = collect(jar)
                states = [jar.read(n) for n in jar.namelist() if n.startswith('assets/quark/blockstates/')]
                assert not any(b'quark:block/root_' in state for state in states)
                assert not inspect('quark', jar, [args.folder / 'png' / s for s in ('128', '64')])
    assert expected == shipped and len(shipped) == 431, expected ^ shipped
    for size in (128, 64):
        check_tiles(args.folder, size)
        check_pots(pots, args.folder, size)
