"""Build a named wave or one standalone pack. Run all generators before rendering either size."""
import argparse
import json
import re
import subprocess
from collections import Counter
from pathlib import Path
from xml.etree import ElementTree
from zipfile import ZIP_STORED
from packing import RENDER_TARGETS, encode, asset, scaled_metadata, validate_image, write_zip
from inventory import assignments, record, table, ROOT, BACKLOG

HERE = Path(__file__).resolve().parent
INDEX = {row['namespace']: row for row in table(BACKLOG / 'inventory.csv')}
HEADER = ['namespace', 'version', 'path', 'treatment', 'note']


def shared_item_path(namespace, key, model):
    # A placed atlas can also be sampled by its own inventory model. Only allow an explicit UV binding.
    if not re.fullmatch(r'block/[a-z0-9_-]+', key) or not model.get('elements'):
        raise ValueError('Invalid shared item binding ' + key)
    for element in model['elements']:
        for face in element['faces'].values():
            texture = face['texture']
            if (not texture.startswith('#') or model['textures'].get(texture[1:]) != namespace + ':' + key
                    or len(face.get('uv', [])) != 4):
                raise ValueError('Unbound shared item face ' + key)
    return f"assets/{namespace}/models/item/{key[6:]}.json"


def block_model_path(namespace, name):
    # Model keys are relative to models/block. Validate each component before constructing a member name.
    if not re.fullmatch(r'[a-z0-9_-]+(?:/[a-z0-9_-]+)*', name):
        raise ValueError('Invalid block model binding ' + name)
    return f'assets/{namespace}/models/block/{name}.json'


def multipart_path(namespace, key, name, state):
    if not key.startswith('block/') or not re.fullmatch(r'[a-z0-9_-]+', name):
        raise ValueError('Invalid blockstate owner ' + name)
    parts = state.get('multipart')
    if not parts or not isinstance(parts, list) or set(state) != {'multipart'}:
        raise ValueError('Expected multipart definition ' + name)
    for part in parts:
        model = part.get('apply', {}).get('model', '')
        if not re.fullmatch(re.escape(namespace) + r':block/[a-z0-9_-]+(?:/[a-z0-9_-]+)*', model):
            raise ValueError('Invalid multipart model ' + model)
    return f'assets/{namespace}/blockstates/{name}.json'


def select(batch):
    if re.fullmatch(r'wave[0-9]+[a-z]?', batch):
        inventory = {ns: keys for ns, (name, keys) in assignments().items()
                     if name == batch or re.fullmatch(batch + '[a-z]', name)}
    else:
        inventory = {ns: keys for ns, (_, keys) in assignments().items() if ns == batch}
    if not inventory or not isinstance(inventory, dict):
        raise ValueError('Unknown batch or pack')
    jobs, report = [], [HEADER]
    for ns, keys in sorted(inventory.items()):
        if not re.fullmatch(r'[a-z0-9_-]+', ns) or len(set(keys)) != len(keys):
            raise ValueError(ns)
        info = INDEX[ns]
        folder = ROOT / 'Packs' / ns
        spec = folder / 'pack.json'
        settings = json.loads(spec.read_text()) if spec.is_file() else {}
        if settings.get('namespace', ns) != ns:
            raise ValueError(ns)
        pending = settings.get('review', {})
        native = settings.get('native', {})
        if set(pending) & set(native) or (pending.keys() | native.keys()) - set(keys):
            raise ValueError('Invalid path dispositions for ' + ns)
        draw = []
        for key in keys:
            if key in pending:
                status, note = 'review', pending[key]
            elif key in native:
                status, note = 'native', native[key]
            elif not spec.exists():
                status, note = 'queued', ''
            else:
                status, note = 'illustrated', ''
                draw.append(key)
            report.append([ns, info['version'], key, status, note])
        if draw:
            jobs.append(dict(ns=ns, name=info['name'], keys=draw))
    return jobs, report


def metadata(label, resources):
    result = {'pack': {'pack_format': 34, 'description': label}}
    if any(path.startswith('fusion-overrides/') for path in resources):
        result['fusion'] = {'overrides_folder': 'fusion-overrides'}
    return encode(result)


def pack(out, batch, rows, jobs, size, standalone_only=False):
    full, collection, memory = {}, {}, []
    for job in jobs:
        ns = job['ns']
        resources = {}
        pixels = 0
        for row in rows:
            if row['ns'] != ns:
                continue
            key = asset(row) + '.png'
            folder = row.get('folder', '')
            data = (out / folder / 'png' / str(size) / key).read_bytes()
            if folder:
                key = folder + '/' + key
            validate_image(row, data, size)
            scale = 128 if row.get('fixedResolution') else size
            pixels += row['width'] * row['height'] * scale ** 2 // 128 ** 2
            resources[key] = data
            if row.get('mcmeta'):
                resources[key + '.mcmeta'] = encode(scaled_metadata(row, size))
            for name, model in row.get('models', {}).items():
                if not row['key'].startswith(('block/', 'blocks/')):
                    raise ValueError('Invalid block model binding ' + name)
                target = block_model_path(ns, name)
                if target in resources or ns + ':' + row['key'] not in model['textures'].values():
                    raise ValueError('Duplicate or unbound block model ' + target)
                resources[target] = encode(model)
            if 'sharedItemModel' in row:
                item = row['sharedItemModel']
                target = shared_item_path(ns, row['key'], item)
                if target in resources:
                    raise ValueError('Duplicate item model ' + target)
                resources[target] = encode(item)
            for name, state in row.get('blockstates', {}).items():
                target = multipart_path(ns, row['key'], name, state)
                if target in resources:
                    raise ValueError('Duplicate multipart definition ' + target)
                resources[target] = encode(state)
        targets = RENDER_TARGETS.get(ns, {})
        for block, destination in targets.items():
            canonical = f'assets/{ns}/textures/{block}.png'
            if canonical not in resources or destination in resources or canonical + '.mcmeta' in resources:
                raise ValueError('Invalid standalone render target ' + destination)
            data = resources[canonical]
            resources[destination] = data
            pixels += int.from_bytes(data[16:20], 'big') * int.from_bytes(data[20:24], 'big')
        memory.append([ns, size, len(job['keys']) + len(targets), pixels, round(pixels / 262144, 3)])
        if full.keys() & resources.keys():
            raise ValueError('Duplicate pack entry')
        if not standalone_only:
            full.update(resources)
        label = f"Illustrated | {job['name']} | {size}x | MC 1.21.1"
        resources['pack.mcmeta'] = metadata(label, resources)
        filename = f'Illustrated-{ns}-{size}x.zip'
        file = out / 'dist' / filename
        write_zip(file, resources)
        collection[filename] = b'' if standalone_only else file.read_bytes()
    if not standalone_only and (len(jobs) > 1 or batch.startswith('wave')):
        label = f'Illustrated | {batch} | {size}x | MC 1.21.1'
        full['pack.mcmeta'] = metadata(label, full)
        write_zip(out / f'Illustrated-{batch}-{size}x.zip', full)
    return collection, memory


def run(batch, audit=False, standalone_only=False):
    if not re.fullmatch('[a-z0-9_-]+', batch):
        raise ValueError(batch)
    out = ROOT / 'out' / batch
    out.mkdir(parents=True, exist_ok=True)
    jobs, report = select(batch)
    record(out / 'coverage.csv', report)
    print(batch, Counter(row[3] for row in report[1:]), flush=True)
    if audit or not jobs:
        return
    (out / 'selection.json').write_bytes(encode(jobs))

    def stage(name, directory=out):
        subprocess.run(['node', str(HERE / (name + '.cjs')), str(directory)], check=True)

    stage('build')
    rows = json.loads((out / 'catalog.json').read_text())
    targets = [(j['ns'], key) for j in jobs for key in j['keys']]
    if targets != [(r['ns'], r['key']) for r in rows]:
        raise ValueError('Inventory drift')
    folder = out / 'fusion-overrides'
    overrides = json.loads((folder / 'catalog.json').read_text())
    rows.extend(dict(row, folder=folder.name) for row in overrides)
    for row in rows:
        source = out / row.get('folder', '') / 'svg' / (asset(row) + '.svg')
        tree = ElementTree.parse(source)
        ids = [node.get('id') for node in tree.iter() if node.get('id')]
        if len(set(ids)) != len(ids):
            raise ValueError('Duplicate SVG id in ' + str(source))
        for node in tree.iter():
            for name, value in node.attrib.items():
                if name.endswith('href') and not (value.startswith('#') and value[1:] in ids):
                    raise ValueError('Unresolved SVG reference in ' + str(source))
                for ref in re.findall(r'url\((.*?)\)', value):
                    if not ref.startswith('#') or ref[1:] not in ids:
                        raise ValueError('Unresolved paint or clip in ' + str(source))
    stage('render')
    stage('verify')
    if overrides:
        stage('render', folder)
        stage('verify', folder)
    if not standalone_only:
        stage('gallery')
    collection = {}
    memory = [['namespace', 'size', 'paths', 'pixels', 'raw_RGBA_MiB']]
    for size in (128, 64):
        files, stats = pack(out, batch, rows, jobs, size, standalone_only)
        collection.update(files)
        memory.extend(stats)
    if not standalone_only and (len(jobs) > 1 or batch.startswith('wave')):
        write_zip(out / f'Illustrated-{batch}-individual.zip', collection, ZIP_STORED)
    record(out / 'memory.csv', memory)
    print('Verified', len(collection), 'individual packs in', out)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('batch')
    parser.add_argument('--audit', action='store_true')
    parser.add_argument('--standalone-only', action='store_true', help='Skip the gallery and extra wave archives')
    args = parser.parse_args()
    run(args.batch, args.audit, args.standalone_only)
