"""Verify the release against locked Scatternauts inputs, including recursively embedded resources."""
import argparse
import csv
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import re
import sys
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from inputs import expand

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'Workshop'))
from inventory import atm_textures
OVERLAY = 'Scatternauts-overlays.jar'
ASSET = re.compile(r'assets/([^/]+)/textures/(.+)\.png')


def ids(archive):
    for filename in archive.namelist():
        match = ASSET.fullmatch(filename)
        if match and match[1] not in ('minecraft', 'realms'):
            yield match[1] + ':' + match[2]


def verify_pool(mods, lock):
    checks = {k: v[0] for k, v in {**lock['public'], **lock['legacy']}.items()}
    checks.update(lock['local'])
    expected = set(checks) | {OVERLAY}
    found = {f.name for f in mods.glob('*.jar')}
    if expected != found:
        raise ValueError('Unexpected pool membership ' + str(sorted(expected ^ found)))
    for filename, digest in checks.items():
        if sha256((mods / filename).read_bytes()).hexdigest() != digest:
            raise ValueError('Unexpected input ' + filename)
    with ZipFile(mods / OVERLAY) as jar:
        if sorted(jar.namelist()) != sorted(lock['overlay']):
            raise ValueError('Unexpected KubeJS resource set')
        for key, digest in lock['overlay'].items():
            if sha256(jar.read(key)).hexdigest() != digest:
                raise ValueError('KubeJS resource mismatch ' + key)


def scope(mods, output):
    lock = json.loads((ROOT / 'Workshop/setup/sources.json').read_text())
    verify_pool(mods, lock)
    active = set(lock['public']) | set(lock['local']) | {OVERLAY}
    current, previous = set(), set()
    with TemporaryDirectory(dir=output) as temp:
        paths = expand(mods, Path(temp), output)
        links = list(map(json.loads, (output / 'embedded.jsonl').read_text().splitlines()))
        while True:
            discovered = {r['file'] for r in links if r['parent'] in active} - active
            if not discovered:
                break
            active.update(discovered)
        for path in paths:
            with ZipFile(path) as archive:
                (current if path.name in active else previous).update(ids(archive))
    return current, previous - current


def exceptions():
    keep = json.loads((ROOT / 'Workshop/audit/native.json').read_text())
    for manifest in sorted((ROOT / 'Packs').glob('*/pack.json')):
        pack = json.loads(manifest.read_text())
        if pack.get('review'):
            raise ValueError('Pending review ' + str(manifest))
        for key, reason in pack.get('native', {}).items():
            full = manifest.parent.name + ':' + key
            if full in keep or not reason:
                raise ValueError('Duplicate or unexplained exception ' + full)
            keep[full] = reason
    return keep


def packaged(release, scale):
    included = set()
    target = release / f'{scale}x'
    for path in sorted(target.glob('*.zip')):
        with ZipFile(path) as standalone:
            entries = list(ids(standalone))
            if not entries or len(entries) != len(set(entries)) or included.intersection(entries):
                raise ValueError('Empty or duplicate archive ' + path.name)
            for ns in {key.split(':')[0] for key in entries}:
                if path.name != f'Illustrated-{ns}-{scale}x.zip':
                    raise ValueError('Unexpected namespace ' + path.name)
            included.update(entries)
    with ZipFile(release / f'Illustrated-All-{scale}x.zip') as combined:
        if sorted(ids(combined)) != sorted(included):
            raise ValueError('Standalone and combined coverage diverged')
    return included


def classify(active, legacy, drawn, keep):
    if drawn & keep.keys():
        raise ValueError('Conflicting dispositions ' + str(sorted(drawn & keep.keys())[:10]))
    if drawn - active - legacy:
        raise ValueError('Unknown drawings ' + str(sorted(drawn - active - legacy)[:10]))
    missing = (active | legacy) - drawn - keep.keys()
    if missing:
        raise ValueError(f'{len(missing)} unclassified resources including {sorted(missing)[:10]}')
    for key in sorted(active | legacy | keep.keys()):
        origin = 'active' if key in active else 'legacy' if key in legacy else 'outside-pool'
        yield key, origin, 'illustrated' if key in drawn else 'native', keep.get(key, '')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ['mods', 'release', 'output']:
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    active, legacy = scope(args.mods, args.output)
    def donated(size):
        return {path.split('/')[1] + ':' + path.split('/textures/')[1][:-4]
                for keys in atm_textures(size).values() for path in keys}

    illustrated = packaged(args.release, 64)
    full = packaged(args.release, 128)
    lite_atm, full_atm = donated(64), donated(128)
    if illustrated & lite_atm or full & full_atm or not full_atm <= active:
        raise ValueError('Stale ATM assignments')
    if full | full_atm != illustrated | lite_atm:
        raise ValueError('Coverage differs at 128x')
    counts = Counter()
    with (args.output / 'scope.csv').open('w', encoding='utf8', newline='') as stream:
        writer = csv.writer(stream)
        writer.writerow(['id', 'source', 'disposition', 'reason'])
        for row in classify(active, legacy, illustrated | lite_atm, exceptions()):
            if row[0] in lite_atm:
                row = (row[0], row[1], 'atm', 'Supplied by ATM at both resolutions')
            elif row[0] in full_atm:
                row = (row[0], row[1], 'illustrated', 'Illustrated at 64x, supplied by ATM at 128x')
            writer.writerow(row)
            counts[row[1] + '-' + row[2]] += 1
    print(json.dumps(counts, indent=2))


if __name__ == '__main__':
    main()
