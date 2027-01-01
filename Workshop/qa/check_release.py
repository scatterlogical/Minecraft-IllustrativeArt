"""Verify that the audited masters, exported per-mod archives and panel test inputs agree."""
import argparse
import csv
from hashlib import sha256
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import ZipFile

WORKSHOP = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(WORKSHOP / 'guiart'))
from test_guiart import DONORS, read_recipes

ATLAS = 'assets/minecraft/atlases/blocks.json'


def fingerprint(path):
    h = sha256()
    with path.open('rb') as stream:
        while data := stream.read(1024 * 1024):
            h.update(data)
    return h.hexdigest()


def inspect(archive):
    keys = set(archive.namelist())
    if len(keys) != len(archive.infolist()) or json.loads(archive.read('pack.mcmeta'))['pack']['pack_format'] != 34:
        raise ValueError('Invalid archive ' + str(archive.filename))
    if any('..' in key.split('/') or chr(92) in key or key.startswith('/') for key in keys):
        raise ValueError('Unsafe path in ' + str(archive.filename))
    return keys


def check(release, size, expected, hashes, cases, root):
    master = release / f'Illustrated-All-{size}x.zip'
    if fingerprint(master) != hashes[master.name]:
        raise ValueError(f'{master.name} changed after the audit')
    paths = {ns: release / f'{size}x/Illustrated-{ns}-{size}x.zip' for ns in expected}
    if set(paths.values()) != set((release / f'{size}x').glob('*.zip')):
        raise ValueError('Standalone packs differ from the manifest')
    atlas = []
    with ZipFile(master) as merged:
        remaining = inspect(merged) - {'pack.mcmeta', ATLAS}
        if not cases <= remaining:
            raise ValueError('Incomplete interface coverage')
        for ns, path in sorted(paths.items()):
            with ZipFile(path) as archive:
                keys = inspect(archive) - {'pack.mcmeta', 'pack.png'}
                if ATLAS in keys:
                    atlas.extend(json.loads(archive.read(ATLAS))['sources'])
                    keys.remove(ATLAS)
                if sum(k.endswith('.png') for k in keys) != expected[ns] or not keys:
                    raise ValueError('Unexpected texture count ' + ns)
                for key in keys:
                    base = key.removeprefix('fusion-overrides/')
                    if key not in remaining or not base.startswith(f'assets/{ns}/'):
                        raise ValueError('Missing, duplicate or foreign resource ' + key)
                    remaining.remove(key)
                    raw = archive.read(key)
                    if raw != merged.read(key):
                        raise ValueError('Combined resource changed ' + key)
                    if key in cases:
                        target = root / str(size) / key
                        target.parent.mkdir(parents=True, exist_ok=True)
                        target.write_bytes(raw)
        actual = json.loads(merged.read(ATLAS))['sources'] if ATLAS in merged.NameToInfo else []
        if remaining or atlas != actual:
            raise ValueError('Unexpected extra resources or different atlas order')
    print(f'{size}x verified {len(paths)} independent packs and {sum(expected.values())} texture paths', flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('release', type=Path)
    parser.add_argument('audit', type=Path)
    args = parser.parse_args()
    with (args.audit / 'inputs.jsonl').open(encoding='utf8') as source:
        hashes = {row['file']: row['sha256'] for row in map(json.loads, source)}
    with (args.release / 'packs.csv').open(encoding='utf8', newline='') as source:
        manifest = list(csv.DictReader(source))
    cases = set(read_recipes(['guiart', 'panels']))
    with TemporaryDirectory() as directory:
        root = Path(directory)
        if not manifest or any(row['resolution'] not in {'64', '128'} for row in manifest):
            raise ValueError('Invalid release manifest')
        namespaces = {row['namespace'] for row in manifest}
        for size in (64, 128):
            expected = {row['namespace']: int(row['textures']) for row in manifest if int(row['resolution']) == size}
            if (len(expected) != sum(int(row['resolution']) == size for row in manifest)
                    or expected.keys() != namespaces - DONORS[size]):
                raise ValueError('Incomplete or duplicate records')
            required = {case for case in cases if case.split('/')[1] not in DONORS[size]}
            check(args.release, size, expected, hashes, required, root)
        for name in ('test_guiart.py', 'test_panels.py'):
            subprocess.run([sys.executable, '-B', WORKSHOP / 'guiart' / name, '--png', root], check=True)


if __name__ == '__main__':
    main()
