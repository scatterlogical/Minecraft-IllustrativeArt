"""Check an installed mod set or one new JAR before starting Illustrated artwork."""
import argparse
from collections import defaultdict
import csv
from io import BytesIO
import json
from pathlib import Path
from zipfile import ZipFile

from scatternauts import ROOT, SIZES, TEXTURE
from inventory import atm_textures

COLUMNS = ('size', 'pack', 'namespace', 'required', 'illustrated', 'native', 'gaps', 'supplied', 'matched',
           'missing', 'extra', 'stock_matches', 'unknown_stock', 'missing_metadata', 'models', 'blockstates',
           'donor_status', 'use')


def native_paths():
    keep = json.loads((ROOT / 'Workshop/audit/native.json').read_text(encoding='utf8'))
    for path in (ROOT / 'Packs').glob('*/pack.json'):
        pack = json.loads(path.read_text(encoding='utf8'))
        for key, reason in pack.get('native', {}).items():
            if reason:
                keep[path.parent.name + ':' + key] = reason
    return {'assets/' + key.replace(':', '/textures/') + '.png' for key, reason in keep.items() if reason}


def members(archive):
    return {item.filename: (item.file_size, f'{item.CRC:08x}') for item in archive.infolist() if not item.is_dir()}


def collect(resources, originals):
    for path, fingerprint in resources.items():
        match = TEXTURE.fullmatch(path.removesuffix('.mcmeta'))
        if match and match[1] not in ('minecraft', 'realms'):
            originals[path].add(tuple(fingerprint))


def installed(mods):
    originals = defaultdict(set)

    def scan(file):
        with ZipFile(file) as archive:
            collect(members(archive), originals)
            for entry in archive.infolist():
                if entry.filename.endswith('.jar'):
                    if entry.file_size > 256 * 1024 * 1024:
                        raise ValueError('Oversize embedded JAR in ' + str(archive.filename))
                    scan(BytesIO(archive.read(entry)))

    sources = [mods] if mods.is_file() else sorted(mods.glob('*.jar'))
    if not sources:
        raise ValueError('No JARs in ' + str(mods))
    for path in sources:
        scan(path)
    return originals


def reference(inventory, illustrated, native):
    # Reconcile the saved ZIP directory with the later, audited Scatternauts pool.
    with ZipFile(inventory) as archive:
        data = json.loads(archive.read('inventory.json'))
    lock = json.loads((ROOT / 'Workshop/setup/sources.json').read_text(encoding='utf8'))
    originals = defaultdict(set)

    def scan(record):
        collect(record['assets'], originals)
        for nested in record.get('nested_jars', {}).values():
            scan(nested)

    for filename in (set(lock['public']) | set(lock['local'])) & data['mods'].keys():
        scan(data['mods'][filename])
    active = {path for path in originals if TEXTURE.fullmatch(path)} | illustrated
    additions = {'distanthorizons', 'fzzy_config', 'plasmovoice', 'signboards'}
    active.update(path for path in native if path.split('/')[1] in additions)
    if len(active) != 76793 or len(illustrated) != 75770 or not lock['revision'].startswith('938670be'):
        raise ValueError('Expected the 31 December Scatternauts pool and Illustrated release')
    if active - illustrated - native or illustrated & native:
        raise ValueError('Unclassified paths or conflicting native decisions')
    return active, originals, data['resourcepacks']


def by_namespace(paths):
    groups = defaultdict(set)
    for path in paths:
        match = TEXTURE.fullmatch(path)
        if match:
            groups[match[1]].add(path)
    return groups


def usable_donor(info):
    if info.get('overlays') or info.get('filter'):
        return False
    pack = info.get('pack', {})
    formats = pack.get('supported_formats', pack.get('pack_format'))
    if isinstance(formats, dict):
        return formats['min_inclusive'] <= 34 <= formats['max_inclusive']
    if isinstance(formats, list) and len(formats) == 2:
        return formats[0] <= 34 <= formats[1]
    return formats == 34


def candidates(folder, size, snapshot=None):
    names = snapshot.keys() if snapshot is not None else (path.name for path in folder.glob('*.zip'))
    for name in sorted(names):
        if not name.startswith(f'[{size}x] ') and name != f'Create-6.0.10-BDcraft-GUI-Compat-{size}x.zip':
            continue
        if snapshot is not None:
            yield name, snapshot[name]['assets'], usable_donor(snapshot[name]['pack_metadata'])
        else:
            with ZipFile(folder / name) as archive:
                yield name, members(archive), usable_donor(json.loads(archive.read('pack.mcmeta')))


def coverage(size, packs, required, originals, art, native):
    seen = set()
    existing = by_namespace(art)

    def row(name, resources, namespace, supplied, compatible=False):
        targets = required.get(namespace, set())
        drawn = targets & art
        retained = targets & native
        gaps = targets - drawn - retained
        matched = targets & supplied
        stock = sum(tuple(resources[path]) in originals.get(path, ()) for path in matched)
        unknown = sum(path not in originals for path in matched)
        metadata = {path + '.mcmeta' for path in matched}
        missing_metadata = len({key for key in metadata if key in art or key in originals} - resources.keys())
        models = sum(path.startswith(f'assets/{namespace}/models/') for path in resources)
        states = sum(path.startswith(f'assets/{namespace}/blockstates/') for path in resources)
        if not targets:
            status = 'outside'
        elif targets - supplied:
            status = 'partial'
        elif not compatible:
            status = 'review'
        elif unknown or stock:
            status = 'unknown' if unknown else 'stock'
        elif missing_metadata:
            status = 'metadata'
        else:
            status = 'complete'
        if not targets:
            use = 'skip'
        elif not gaps:
            use = 'illustrated' if drawn else 'native'
        elif namespace in existing or retained:
            use = 'finish'
        elif status == 'complete':
            use = 'donor'
        else:
            use = 'create'
        values = (size, name, namespace, len(targets), len(drawn), len(retained), len(gaps), len(supplied),
                  len(matched), len(targets - supplied), len(supplied - targets), stock, unknown, missing_metadata,
                  models, states, status, use)
        return dict(zip(COLUMNS, values))

    for name, resources, compatible in packs:
        for namespace, supplied in sorted(by_namespace(resources).items()):
            seen.add(namespace)
            yield row(name, resources, namespace, supplied, compatible)
    for namespace in sorted(required.keys() - seen):
        yield row('', {}, namespace, set())


def supplements(rows):
    choices = defaultdict(set)
    gaps = set()
    for row in rows:
        if row['use'] == 'donor':
            choices[row['namespace']].add(row['pack'])
        if row['gaps']:
            gaps.add(row['namespace'])
    unresolved = sorted(namespace for namespace in gaps if len(choices[namespace]) != 1)
    if unresolved:
        raise ValueError('Review gaps or competing donors before merging: ' + ', '.join(unresolved))
    return {namespace: next(iter(packs)) for namespace, packs in choices.items()}


def audit(args):
    native = native_paths()
    if args.mods:
        originals = installed(args.mods)
        required = by_namespace(originals)
        snapshot = None
    for size in ([args.size] if args.size else SIZES):
        source = args.release / f'Scatternauts-Illustrated-{size}x.zip'
        if not source.is_file():
            raise ValueError(f'Missing {source}. Run Build-Scatternauts.cmd or select an available --size')
        with ZipFile(source) as archive:
            art = set(archive.namelist())
        if args.inventory:
            textures = {key for key in art if TEXTURE.fullmatch(key)}
            complete = set().union(*atm_textures(size).values())
            active, originals, snapshot = reference(args.inventory, textures | complete, native)
            required = by_namespace(active)
        packs = candidates(args.resourcepacks, size, snapshot)
        yield from coverage(size, packs, required, originals, art, native)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument('--mods', type=Path, help='An active mods folder or a single candidate JAR')
    group.add_argument('--inventory', type=Path, help='Reproduce the dated Scatternauts inventory audit')
    parser.add_argument('--resourcepacks', type=Path, default=ROOT / 'resourcepacks')
    parser.add_argument('--release', type=Path, default=ROOT / 'out/scatternauts')
    parser.add_argument('--size', type=int, choices=SIZES)
    parser.add_argument('output', type=Path, help='New CSV report')
    args = parser.parse_args()
    rows = list(audit(args))
    with args.output.open('x', encoding='utf8', newline='') as stream:
        writer = csv.DictWriter(stream, fieldnames=COLUMNS, lineterminator='\n')
        writer.writeheader()
        writer.writerows(rows)
