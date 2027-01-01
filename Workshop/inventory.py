"""Read a builder inventory without loading any donor art. Check target paths against optional local jars."""
import argparse
import csv
import hashlib
import json
import re
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BACKLOG = ROOT / 'Backlog'


def table(file):
    with file.open(encoding='utf-8-sig', newline='') as handle:
        yield from csv.DictReader(handle)


def record(path, rows):
    with path.open('w', newline='', encoding='utf8') as handle:
        writer = csv.writer(handle, lineterminator='\n')
        writer.writerows(rows)


def atm_manifest():
    path = ROOT / 'Workshop/qa/atm-complete.json'
    return json.loads(path.read_text()) if path.exists() else {'complete': {}}


def atm_names(size):
    return {ns for ns, entry in atm_manifest()['complete'].items() if size in entry['sizes']}


def assignments(include_atm=False):
    result = {}
    for manifest in sorted(BACKLOG.glob('wave*.json')):
        for namespace, keys in json.loads(manifest.read_text()).items():
            if namespace in result:
                raise ValueError('Duplicate namespace across batches: ' + namespace)
            result[namespace] = (manifest.stem, keys)
    if not include_atm:
        for ns in atm_names(64) & atm_names(128):
            result.pop(ns, None)
    return result


def atm_textures(size):
    """Map the independently audited donor namespaces to their exact required PNG sets."""
    waves = assignments(include_atm=True)
    result = {}
    audit = atm_manifest()
    for ns in atm_names(size) & waves.keys():
        entry = audit['complete'][ns]
        keys = waves[ns][1]
        if hashlib.sha256('\n'.join(sorted(keys)).encode()).hexdigest() != entry['paths']:
            raise ValueError('Changed ATM texture requirements for ' + ns)
        result[ns] = {f'assets/{ns}/textures/{key}.png' for key in keys}
    return result


def verify_atm_sources():
    audit = atm_manifest()
    names = atm_textures(128).keys() | atm_textures(64).keys()
    if not names:
        return
    lock = ROOT / 'Workshop/setup/sources.json'
    if hashlib.sha256(lock.read_bytes().replace(b'\r\n', b'\n')).hexdigest() != audit['sources']:
        raise ValueError('Review ATM coverage after source changes')
    for ns in names:
        folder = 'Deferred/ATM' if ns in atm_names(64) & atm_names(128) else 'Packs'
        spec = json.loads((ROOT / folder / ns / 'pack.json').read_text())
        if spec['version'] != audit['complete'][ns]['version']:
            raise ValueError('Review ATM coverage for ' + ns)


def inventory(folder, log, output):
    mods = {}
    if log:
        for line in log.read_text(errors='replace').splitlines():
            match = re.fullmatch(r'\s+(.+?) (\S+) \(([a-z0-9_\-]+)\)', line)
            if match:
                name, version, mod = match.groups()
                mods[mod] = [name.strip(), version]
    gaps = {}
    for row in table(folder / 'Coverage.csv'):
        ns = row['namespace']
        gaps[ns] = int(row['total']) - int(row['direct'])
    paths = {ns: set() for ns in gaps}
    names = [row['target'] for row in table(folder / 'Mappings.csv')]
    names.extend((folder / 'Unmatched.txt').read_text().splitlines())
    for resource in names:
        _, ns, _, key = resource.split('/', 3)
        paths[ns].add(key.removesuffix('.png'))
    output.mkdir(parents=True, exist_ok=True)
    index = [['namespace', 'name', 'version', 'gaps', 'route']]
    assigned = assignments()
    waves = {}
    prior = {'silentgear', 'sgearmetalworks'}
    for path in ROOT.glob('*/pack.json'):
        prior.add(json.loads(path.read_text())['namespace'])
    prior.update(json.loads((BACKLOG / 'existing.json').read_text()))
    for ns, count in sorted(gaps.items()):
        if count != len(paths[ns]):
            raise ValueError(f'Incomplete inventory for {ns}')
        name, version = mods.get(ns, [ns.replace('_', ' ').title(), 'unknown'])
        route = 'existing' if ns in prior else 'direct' if not count else 'wave1' if count <= 10 else 'queued'
        if ns in assigned and count:
            route = assigned[ns][0]
        if ns in atm_names(64) & atm_names(128):
            route = 'atm'
        index.append([ns, name, version, count, route])
        if route.startswith('wave'):
            waves.setdefault(route, {})[ns] = sorted(paths[ns])
    record(output / 'inventory.csv', index)
    for batch, targets in waves.items():
        (output / (batch + '.json')).write_text(json.dumps(targets, indent=2) + '\n')
    record(output / 'gaps.csv', [['namespace', 'path']] +
           [[ns, key] for ns in sorted(paths) for key in sorted(paths[ns])])


def inspect(mods, output):
    targets = {ns: keys for ns, (_, keys) in assignments().items()}
    live = {}
    for path in sorted(mods.glob('*.jar')):
        with zipfile.ZipFile(path) as archive:
            for name in archive.namelist():
                match = re.fullmatch('assets/([^/]+)/textures/(.+)\\.png', name)
                if not match or match[1] not in targets:
                    continue
                with archive.open(name) as stream:
                    header = stream.read(24)
                size = [int.from_bytes(header[i:i + 4], 'big') for i in (16, 20)]
                sidecar = name + '.mcmeta'
                meta = json.loads(archive.read(sidecar)) if sidecar in archive.NameToInfo else {}
                live.setdefault(match.groups(), []).append([path.name, *size, meta])
    output.mkdir(parents=True, exist_ok=True)
    rows = [['namespace', 'texture', 'source_count', 'jar_dimensions_metadata']]
    for ns, keys in targets.items():
        for key in keys:
            sources = live.get((ns, key), [])
            rows.append([ns, key, len(sources), json.dumps(sources)])
    record(output / 'live.csv', rows)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--reports', type=Path)
    parser.add_argument('--log', type=Path)
    parser.add_argument('--mods', type=Path)
    parser.add_argument('--output', type=Path, default=ROOT / 'out' / 'inventory')
    args = parser.parse_args()
    if args.reports:
        inventory(args.reports, args.log, args.output)
    if args.mods:
        inspect(args.mods, args.output)
    if not args.mods and not args.reports:
        parser.error('Specify --reports or --mods.')
