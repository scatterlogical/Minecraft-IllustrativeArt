"""Export an active-only Scatternauts resource pack for each visual profile from an audited build."""
import argparse
import sys
from concurrent.futures import ThreadPoolExecutor
import csv
from hashlib import sha256
import json
from pathlib import Path
import re
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "Workshop"))
from build_parallel import workers
from inventory import atm_names
SIZES = (64, 128)
ICON = 'assets/aeronautics/textures/item/aviators_goggles.png'
ATLAS = 'assets/minecraft/atlases/blocks.json'
TEXTURE = re.compile(r'assets/([^/]+)/textures/(.+)\.png')


def profile(release):
    # Matches the checked Scatternauts pool. A fresh scope.csv can replace this profile after mod changes.
    with ZipFile(release / 'Illustrated-All-64x.zip') as archive:
        textures = {path for path in archive.namelist() if TEXTURE.fullmatch(path)}
    legacy = {path for path in textures if path.startswith(('assets/parcool/', 'assets/pipez/'))
              or path == 'assets/jei/textures/gui/sprites/brewing_stand_background.png'}
    if ICON not in textures:
        raise ValueError('Missing Scatternauts artwork. Run Build-Scatternauts.cmd --rebuild')
    return textures - legacy, legacy


def scope(table):
    active, legacy, seen = set(), set(), set()
    with table.open(encoding='utf8', newline='') as stream:
        for row in csv.DictReader(stream):
            key = row['id']
            if key in seen:
                raise ValueError('Duplicate scope entry ' + key)
            seen.add(key)
            if row['disposition'] in ('native', 'atm'):
                continue
            if row['disposition'] != 'illustrated' or row['source'] not in ('active', 'legacy'):
                raise ValueError('Unknown disposition for ' + key)
            ns, name = key.split(':', 1)
            target = active if row['source'] == 'active' else legacy
            target.add(f'assets/{ns}/textures/{name}.png')
    if not active or ICON not in active:
        raise ValueError('Missing Scatternauts artwork')
    return active, legacy


def selection(archive, active, legacy):
    paths = archive.namelist()
    entries = set(paths)
    if len(entries) != len(paths):
        raise ValueError('Duplicate resource in combined pack')
    textures = {path for path in paths if TEXTURE.fullmatch(path)}
    if textures != active | legacy:
        raise ValueError('Scope and combined pack disagree')
    if json.loads(archive.read('pack.mcmeta'))['pack']['pack_format'] != 34:
        raise ValueError('Expected a Minecraft 1.21.1 pack')
    namespaces = {path.split('/')[1] for path in active}
    for name in paths:
        if name in {'pack.mcmeta', 'pack.png'}:
            continue
        base = name.removeprefix('fusion-overrides/')
        if base != name:
            folder = json.loads(archive.read('pack.mcmeta')).get('fusion', {}).get('overrides_folder')
            png = name.removesuffix('.mcmeta')
            if (folder != 'fusion-overrides' or base.removesuffix('.mcmeta') not in textures
                    or png not in entries or png + '.mcmeta' not in entries):
                raise ValueError('Invalid Fusion override ' + name)
        parts = base.split('/')
        if len(parts) < 4 or parts[0] != 'assets' or set(parts) & {'', '..', '.'} or chr(92) in name:
            raise ValueError('Unexpected archive member ' + name)
        if name.endswith('.png.mcmeta') and base[:-7] not in textures:
            raise ValueError('Orphaned metadata ' + name)
        if base.removesuffix('.mcmeta') in legacy:
            continue
        if parts[1] not in namespaces and name != ATLAS:
            raise ValueError('Review resource outside the active namespaces ' + name)
        yield name


def verify_master(release, size, master):
    """Cross-check generated assets against the verified standalone packs, including cached builds."""
    expected = {}
    for source in sorted((release / f'{size}x').glob(f'Illustrated-*-{size}x.zip')):
        with ZipFile(source) as pack:
            for info in pack.infolist():
                name = info.filename
                if name in ('pack.mcmeta', 'pack.png', ATLAS):
                    continue
                if name in expected:
                    raise ValueError('Duplicate standalone resource ' + name)
                expected[name] = (info.file_size, info.CRC)
    if not expected:
        raise ValueError('Missing standalone packs in ' + str(release))
    for info in master.infolist():
        name = info.filename
        if name in ('pack.mcmeta', 'pack.png', ATLAS):
            continue
        if expected.pop(name, None) != (info.file_size, info.CRC):
            raise ValueError(f'{size}x master differs from standalone resource {name}')
    if expected:
        raise ValueError('Missing master resource ' + next(iter(expected)))


def export(release, destination, size, active, legacy):
    source = release / f'Illustrated-All-{size}x.zip'
    target = destination / f'Scatternauts-Illustrated-{size}x.zip'
    description = f'Scatternauts Illustrated | {size}x\nMod textures for Minecraft 1.21.1'
    metadata = {'pack': {'pack_format': 34, 'description': description}}
    expected = {}
    print('Building', target.name, flush=True)

    def write(key, raw):
        expected[key] = sha256(raw).digest()
        member = ZipInfo(key, (2026, 12, 31, 0, 0, 0))
        member.create_system = 3  # Match the master archive on every build host.
        pack.writestr(member, raw, compress_type=ZIP_DEFLATED)

    with ZipFile(source) as master:
        verify_master(release, size, master)
        resources = list(selection(master, active, legacy))
        if any(path.startswith('fusion-overrides/') for path in resources):
            metadata['fusion'] = {'overrides_folder': 'fusion-overrides'}
        for name in legacy:
            master.read(name)
            if name + '.mcmeta' in master.NameToInfo:
                master.read(name + '.mcmeta')
        with ZipFile(target, 'x') as pack:
            write('pack.mcmeta', json.dumps(metadata, separators=(',', ':')).encode('ascii'))
            write('pack.png', master.read(ICON))
            for path in resources:
                write(path, master.read(path))
    with ZipFile(target) as check:
        if check.namelist() != list(expected):
            raise ValueError('Invalid ZIP directory')
        for key, digest in expected.items():
            if sha256(check.read(key)).digest() != digest:
                raise ValueError('Content changed during export ' + key)
    with target.open('rb') as stream:
        digest = sha256()
        while block := stream.read(1024 * 1024):
            digest.update(block)
    print(target.name, len(active), 'textures', target.stat().st_size, 'bytes', digest.hexdigest(), flush=True)
    return target


def build(release, destination, table=None):
    active, legacy = scope(table) if table else profile(release)
    # Lite carries three complete namespaces which the Full profile receives from ATM.
    retired = atm_names(64)
    if any(path.split('/')[1] in retired for path in active):
        raise ValueError('Stale Lite selection. Rebuild the master and regenerate scope.csv')
    omitted = {size: atm_names(size) for size in SIZES}
    destination.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=destination) as temp:
        stage = Path(temp)
        limit = min(2, workers()[0])
        with ThreadPoolExecutor(max_workers=limit) as pool:
            def run(size):
                paths = {path for path in active if path.split('/')[1] not in omitted[size]}
                return export(release, stage, size, paths, legacy)
            outputs = list(pool.map(run, SIZES))
        for path in outputs:
            path.replace(destination / path.name)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--release', type=Path, default=ROOT / 'out/all', help='Build-All output')
    parser.add_argument('--scope', type=Path, help='Override the default profile using audit/check_scope.py scope.csv')
    parser.add_argument('--destination', type=Path, default=ROOT / 'out/scatternauts')
    args = parser.parse_args()
    build(args.release, args.destination, args.scope)


if __name__ == '__main__':
    main()
