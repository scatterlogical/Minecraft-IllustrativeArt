"""Trace unresolved model parents and compare every provider in a completed compatibility audit.

Supply --audit, --mods, --client and --release. Use --runtime with the matching NeoForge universal JAR.
The audit input hashes pin the mod and pack bytes. Additional runtime inputs are recorded separately.
"""

import argparse
from collections import Counter, defaultdict
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import re
from zipfile import ZipFile

from PIL import Image

from art import frame_contract, read_json, write
from models import qualify


def records(path, contains=''):
    with path.open(encoding='utf8') as stream:
        for line in stream:
            if contains in line:
                yield json.loads(line)


def digest(value):
    return sha256(value).hexdigest()


def fingerprint(source):
    data = sha256()
    with source.open('rb') as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b''):
            data.update(block)
    return data.hexdigest()


def archive_bytes(name, mods, embedded, visited=()):
    if name in visited or Path(name).name != name:
        raise ValueError('Bad audit archive path or embedded cycle at ' + name)
    if (mods / name).is_file():
        return (mods / name).read_bytes()
    link = embedded[name]
    parent = archive_bytes(link['parent'], mods, embedded, (*visited, name))
    with ZipFile(BytesIO(parent)) as jar:
        if jar.getinfo(link['entry']).file_size > 256 * 1024 * 1024:
            raise ValueError('Embedded archive too large in ' + link['parent'])
        return jar.read(link['entry'])


def provider(archive, filename, member):
    blob = archive.read(member)
    with Image.open(BytesIO(blob)) as image:
        rgba = image.convert('RGBA')
        dimensions = list(image.size)
    raw = archive.read(member + '.mcmeta') if member + '.mcmeta' in archive.NameToInfo else None
    metadata = read_json(raw) if raw is not None else None
    return dict(file=filename, png=digest(blob), pixels=digest(rgba.tobytes()), dimensions=dimensions,
                metadata=digest(raw) if raw is not None else None, settings=metadata)


def compare(entries):
    def matching(*keys):
        return all(all(entry[k] == entries[0][k] for k in keys) for entry in entries)
    if matching('png', 'metadata'):
        return 'identical-bytes'
    if not matching('dimensions', 'settings'):
        return 'different-contracts'
    return 'identical-pixels' if matching('pixels') else 'different-art'


def candidate(entries):
    # Restrict this check to unambiguous lower bounds. Do not guess a load order for other ranges.
    declarations = [row for entry in entries for row in entry['origins']]
    if not declarations or any(not entry['origins'] for entry in entries):
        return None
    if len({row.get('artifact') for row in declarations}) != 1:
        return None
    bounds, versions = [], {}
    for row in declarations:
        bound = re.fullmatch(r'\[([0-9]+(?:\.[0-9]+)*),\)', row.get('range', ''))
        if not bound or not re.fullmatch(r'[0-9]+(?:\.[0-9]+)*', row.get('version', '')):
            return None
        lower = tuple(map(int, bound[1].split('.')))
        version = tuple(map(int, row['version'].split('.')))
        if row['file'] in versions and versions[row['file']] != version:
            return None
        bounds.append(lower)
        versions[row['file']] = version
    valid = [file for file, version in versions.items() if version >= max(bounds)]
    if len(valid) == 1:
        return next(entry for entry in entries if entry['file'] == valid[0])
    return None


def compatible(entry, row, size):
    original = entry['settings'] or {}
    current = row['metadata' + size]
    w, h = entry['dimensions']
    x, y = row[size]
    if w * y != x * h or frame_contract((w, h), original) != frame_contract((x, y), current):
        return False
    return all(original.get(k) == current.get(k) for k in (original.keys() | current.keys()) - {'animation'})


def comparison(key, entries, row):
    status = compare(entries)
    evidence = dict(id=key, status=status, providers=entries)
    if status in ('different-art', 'different-contracts'):
        selected = candidate(entries)
        if selected is not None:
            matched = {size: compatible(selected, row, size) for size in ('64', '128')}
            evidence.update(onlyCompatibleVersion=selected['file'], matchesRelease=matched)
        evidence['requiresReview'] = selected is None or not all(evidence['matchesRelease'].values())
    return evidence


def invalid_resource(blob):
    text = blob.decode('utf-8-sig').strip()
    try:
        prefix, end = json.JSONDecoder().raw_decode(text)
    except ValueError:
        return dict(kind='invalid-json')
    return dict(kind='trailing-content' if end < len(text) else 'structure',
                trailingCharacters=len(text[end:].strip()),
                leadingParent=prefix.get('parent') if isinstance(prefix, dict) else None)


def model_id(member):
    match = re.fullmatch(r'assets/([^/]+)/models/(.+)\.json', member)
    return ':'.join(match.groups()) if match else None


def trace(name, models, namespaces, runtime, packs):
    path = []
    while name in models and name not in path:
        path.append(name)
        owner, parent = models[name]
        if not parent:
            break
        name = parent
    files = [models[item][0] for item in path]
    if not path:
        raise ValueError('Model in audit missing from supplied inputs: ' + name)
    if models[path[-1]][1] is None:
        status = 'runtime-supplied' if runtime.intersection(files) else 'already-resolved'
    elif name in path:
        status = 'parent-cycle'
    elif name in ('minecraft:builtin/generated', 'minecraft:builtin/entity'):
        status = 'builtin'
    elif name.partition(':')[0] not in namespaces:
        status = 'no-models-in-namespace'
    else:
        status = 'missing-model'
    return dict(chain=path, archives=files, endpoint=name, status=status, releaseOwned=bool(packs.intersection(files)))


def triage(audit, mods, client, release, runtimes, output):
    inputs = {row['file']: row['sha256'] for row in records(audit / 'inputs.jsonl')}
    links = list(records(audit / 'embedded.jsonl'))
    embedded = {row['file']: row for row in links}
    by_parent = defaultdict(list)
    for link in links:
        by_parent[link['parent']].append(link)
    multiple = {r['id']: r for r in records(audit / 'images.jsonl', 'multiple-providers')}
    requests = defaultdict(list)
    for key, row in multiple.items():
        for file in row['jars']:
            requests[file].append((key, 'assets/' + key.replace(':', '/textures/') + '.png'))
    findings = defaultdict(lambda: dict(textures=set(), blocks=set()))
    relevant = set()
    for row in records(audit / 'models.jsonl', 'parent-unresolved'):
        group = findings[row['model']]
        relevant.add(row['model'])
        relevant.update(row['parent'])
        group['textures'].add(row['id'])
        group['blocks'].update(row['blocks'])
    errors = list(records(audit / 'model-errors.jsonl'))
    faults = {(row.get('file'), row['resource']): row for row in errors}
    relevant.update(row['resource'] for row in errors if 'file' not in row)
    invalid = {}
    models, namespaces = {}, set()
    providers, origins = defaultdict(list), defaultdict(list)
    runtime = {p.name for p in runtimes}
    packs = {name for name in inputs if name.endswith('.zip')}
    fingerprints = {}
    model_owners = defaultdict(set)

    def inspect(archive, filename):
        metadata = 'META-INF/jarjar/metadata.json'
        if filename in by_parent:
            declarations = read_json(archive.read(metadata))['jars'] if metadata in archive.NameToInfo else []
            versions = {row['path']: row for row in declarations}
            for link in by_parent[filename]:
                if link['entry'] in versions:
                    row = versions[link['entry']]
                    artifact = row['identifier']['group'] + ':' + row['identifier']['artifact']
                    link.update(artifact=artifact, version=row['version']['artifactVersion'],
                                range=row['version']['range'])
                origins[link['file']].append(link)
        for key, member in requests[filename]:
            providers[key].append(provider(archive, filename, member))
        for member in archive.NameToInfo:
            if not member.startswith('assets/'):
                continue
            if (filename, member) in faults:
                blob = archive.read(member)
                row = faults[filename, member]
                row.update(invalid_resource(blob), digest=digest(blob))
                if model_id(member):
                    invalid[model_id(member)] = filename
                continue
            if '/models/' not in member or not member.endswith('.json'):
                continue
            key = model_id(member)
            namespaces.add(member.split('/')[1])
            if not key or (key not in relevant and filename not in runtime and filename != client.name):
                continue
            try:
                data = read_json(archive.read(member))
            except ValueError:
                invalid[key] = filename
                continue
            parent = data.get('parent') if isinstance(data, dict) else None
            models[key] = (filename, qualify(parent) if isinstance(parent, str) else None)
            model_owners[key].add(filename)

    for archive in (client, *runtimes):
        fingerprints[archive.name] = fingerprint(archive)
        with ZipFile(archive) as source:
            inspect(source, archive.name)
    for filename, expected in inputs.items():
        if Path(filename).name != filename:
            raise ValueError('Unsafe manifest filename ' + filename)
        if filename in packs or (mods / filename).is_file():
            source = (release if filename in packs else mods) / filename
            actual = fingerprint(source)
        else:
            data = archive_bytes(filename, mods, embedded)
            actual = digest(data)
            source = BytesIO(data)
        if actual != expected:
            raise ValueError('Audit input fingerprint mismatch for ' + filename)
        with ZipFile(source) as archive:
            if filename.endswith('-128x.zip'):
                continue
            inspect(archive, filename)
    model_rows, provider_rows = [], []
    for name, row in sorted(findings.items()):
        evidence = trace(name, models, namespaces, runtime, packs)
        if evidence['endpoint'] in invalid and evidence['endpoint'] not in models:
            evidence.update(status='invalid-parent-json', invalidArchive=invalid[evidence['endpoint']])
        conflicts = {key: sorted(model_owners[key]) for key in evidence['chain'] if len(model_owners[key]) > 1}
        model_rows.append(dict(model=name, textures=sorted(row['textures']), blocks=sorted(row['blocks']),
                               modelProviders=conflicts, **evidence))
    for key, row in sorted(multiple.items()):
        entries = providers[key]
        if Counter(e['file'] for e in entries) != Counter(row['jars']):
            raise ValueError('Incomplete provider evidence for ' + key)
        for entry in entries:
            entry['origins'] = origins[entry['file']]
        provider_rows.append(comparison(key, entries, row))
    for row in errors:
        row['releaseOwned'] = row.get('file') in packs or (
            row.get('file') is None and models.get(row['resource'], ('',))[0] in packs)
    summary = dict(runtimeInputs=fingerprints, manifest=fingerprint(audit / 'inputs.jsonl'),
                   parentModels=dict(Counter(row['status'] for row in model_rows)),
                   parentEndpoints=len({row['endpoint'] for row in model_rows}),
                   parentTextures=len({key for row in model_rows for key in row['textures']}),
                   providerTextures=dict(Counter(row['status'] for row in provider_rows)),
                   providerReview=[row['id'] for row in provider_rows if row.get('requiresReview')],
                   modelErrors=dict(Counter(row.get('kind', 'structure') for row in errors)),
                   releaseOwned=sum(row['releaseOwned'] for row in [*model_rows, *errors]))
    output.mkdir(exist_ok=True, parents=True)
    write(output / 'parent-evidence.jsonl', model_rows)
    write(output / 'provider-evidence.jsonl', provider_rows)
    write(output / 'invalid-resources.jsonl', errors)
    (output / 'parent-summary.json').write_text(json.dumps(summary, indent=2, sort_keys=True) + '\n', encoding='utf8')
    return summary


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for field in ('audit', 'mods', 'client', 'release'):
        parser.add_argument('--' + field, type=Path, required=True)
    parser.add_argument('--runtime', type=Path, action='append', default=[])
    parser.add_argument('--output', type=Path, help='Evidence directory, defaults to the audit folder')
    args = parser.parse_args()
    summary = triage(args.audit, args.mods, args.client, args.release, args.runtime, args.output or args.audit)
    print(json.dumps(summary, sort_keys=True))
    if summary['releaseOwned'] or summary['providerReview']:
        raise SystemExit('Inspect release parent references and conflicting resource providers')


if __name__ == '__main__':
    main()
