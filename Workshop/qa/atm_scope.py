"""Reconcile the ATM ZIP inventory with the pinned mod pool. No artwork is read or distributed."""
import argparse
from collections import defaultdict
import csv
import hashlib
import json
from pathlib import Path
import sys
from zipfile import ZipFile

from audit_donors import ROOT, by_namespace, collect, coverage, native_paths, usable_donor
sys.path.insert(0, str(ROOT / 'Workshop'))
from inventory import assignments, record

PACKS = {128: '[128x] All The Mods 10-3.0 - PureBDCraft - 1.21.1.zip',
         64: '[64x] All The Mods 10.244 - PureBDCraft - 1.21.1.zip'}


def audit(inventory, output):
    with ZipFile(inventory) as archive:
        snapshot = json.loads(archive.read('inventory.json'))
    sources = ROOT / 'Workshop/setup/sources.json'
    lock = json.loads(sources.read_text())
    originals = defaultdict(set)
    owners = defaultdict(set)

    def scan(mod, name):
        collect(mod['assets'], originals)
        for path in mod['assets']:
            owners[path].add(name)
        for child, data in mod.get('nested_jars', {}).items():
            scan(data, child)

    for name in sorted((lock['public'].keys() | lock['local'].keys()) & snapshot['mods'].keys()):
        scan(snapshot['mods'][name], name)

    # Reconcile the six newer Mystical Agriculture integration sprites absent from the December snapshot.
    required = by_namespace(originals)
    waves = assignments(include_atm=True)
    for key in waves['mysticalagriculture'][1]:
        required['mysticalagriculture'].add(f'assets/mysticalagriculture/textures/{key}.png')
    reference = Path(__file__).parent / '2026-12-31/donor-coverage.csv'
    with reference.open(encoding='utf8') as stream:
        baseline = {(r['pack'], r['namespace']): r for r in csv.DictReader(stream) if r['pack'] in PACKS.values()}

    rows = [['size', 'namespace', 'decision', 'status', 'matched', 'required', 'missing', 'stock',
             'missing_metadata', 'extra', 'blocks_matched', 'blocks_required', 'blocks_stock',
             'models', 'blockstates', 'missing_native', 'source_jars']]
    allow = {}
    native = native_paths()
    seen = set()
    for size, filename in PACKS.items():
        pack = snapshot['resourcepacks'][filename]
        if pack['errors']:
            raise ValueError('Incomplete inventory for ' + filename)
        assets = pack['assets']
        donor = (filename, assets, usable_donor(pack['pack_metadata']))
        for result in coverage(size, [donor], required, originals, set(), native):
            if not result['pack']:
                continue
            ns = result['namespace']
            index = (filename, ns)
            seen.add(index)
            for field in ('matched', 'required', 'stock_matches', 'extra', 'donor_status', 'models', 'blockstates'):
                if str(result[field]) != baseline[index][field]:
                    raise ValueError(f'Review changed {field} for {ns} in {filename}')
            paths = required.get(ns, set())
            blocks = {p for p in paths if p.split('/')[3] in ('block', 'blocks')}
            stock = {p for p in blocks & assets.keys() if tuple(assets[p]) in originals[p]}
            jars = {jar for p in paths for jar in owners[p]}
            status = result['donor_status']
            decision = 'outside' if not paths else 'redo'
            if status == 'complete':
                keys = {f'assets/{ns}/textures/{key}.png' for key in waves[ns][1]}
                if keys != paths or len(jars) != 1 or result['unknown_stock']:
                    raise ValueError('Review namespace ownership or inventory for ' + ns)
                decision = 'retain ATM'
                spec = ROOT / 'Packs' / ns / 'pack.json'
                if not spec.exists():
                    spec = ROOT / 'Deferred/ATM' / ns / 'pack.json'
                entry = allow.setdefault(ns, {
                    'version': json.loads(spec.read_text())['version'],
                    'paths': hashlib.sha256('\n'.join(sorted(waves[ns][1])).encode()).hexdigest(),
                    'sizes': [],
                    'members': {},
                })
                entry['sizes'].append(size)
                prefix = f'assets/{ns}/'
                selected = {key: value for key, value in assets.items() if key.startswith(prefix)}
                entry['members'][size] = hashlib.sha256(json.dumps(selected, sort_keys=True).encode()).hexdigest()
            rows.append([size, ns, decision, status, result['matched'], len(paths), result['missing'],
                         result['stock_matches'], result['missing_metadata'], result['extra'],
                         len(blocks & assets.keys()), len(blocks), len(stock), result['models'],
                         result['blockstates'], len((paths - assets.keys()) & native),
                         ';'.join(sorted(jars))])
    if seen != baseline.keys():
        raise ValueError('ATM namespace list changed')
    output.mkdir(parents=True, exist_ok=True)
    record(output / 'atm-coverage.csv', rows)
    manifest = {'packs': PACKS, 'sources': hashlib.sha256(sources.read_bytes().replace(b'\r\n', b'\n')).hexdigest(),
                'complete': allow}
    (output / 'atm-complete.json').write_text(json.dumps(manifest, indent=2, sort_keys=True) + '\n')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('inventory', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    audit(args.inventory, args.output)
