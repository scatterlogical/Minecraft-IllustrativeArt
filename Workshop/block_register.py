"""Inventory the exact generated block scope, with evidence bound to both release sizes."""
import argparse
from collections import Counter, defaultdict
from functools import lru_cache
import re
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
from zipfile import ZipFile

from inventory import ROOT, BACKLOG, assignments, record
from produce import select
from packing import RENDER_TARGETS, check_render_targets


def stage_blocks(root, stage):
    source = root / 'BlockGenerators'
    for path in source.rglob('*'):
        relative = path.relative_to(source)
        if {'node_modules', 'out'} & set(relative.parts) or path.suffix not in ('.cjs', '.json'):
            continue
        target = stage / 'BlockGenerators' / relative
        target.parent.mkdir(exist_ok=True, parents=True)
        shutil.copy2(path, target)


def recipe_plan(root):
    if not any((root / 'Packs').glob('*/block-recipes.cjs')):
        return {}
    return json.loads(subprocess.check_output(['node', 'Workshop/blocks/recipes.cjs'], cwd=root))


@lru_cache(maxsize=None)
def placed_textures(folder):
    path = folder / 'placed-textures.json'
    if not path.exists():
        return frozenset()
    bindings = json.loads(path.read_text(encoding='utf-8'))
    if not isinstance(bindings, dict) or not bindings:
        raise ValueError('Expected a placed texture mapping in ' + str(path))
    for key, renderer in bindings.items():
        if (not re.fullmatch(r'[a-z0-9_-][a-z0-9_./-]*', key) or '..' in key or key.endswith(('/', '.png'))
                or not isinstance(renderer, str) or not renderer.strip()):
            raise ValueError('Invalid placed texture in ' + str(path) + ' ' + key)
    return frozenset(bindings)


def is_block(key, namespace=None):
    # Mekanism selects connected textures outside the usual block directory from its texture metadata.
    if namespace in ('mekanism', 'mekanismgenerators') and key.startswith('ctm/'):
        return True
    # Powah draws its placed cables and machine bodies with a block entity renderer.
    if namespace == 'powah' and key.startswith('model/tile/'):
        return True
    # Furniture power and link tools render these sprites on the actual device and its working area.
    if namespace == 'refurbished_furniture' and key.removesuffix('.png') in {
            'misc/electricity_nodes', 'misc/powerable_area', 'misc/unpowerable_area'}:
        return True
    # The placed feast and gift models sample inventory artwork on actual cuboid faces.
    if namespace == 'merrymaking' and key.removesuffix('.png') in {
            'item/apple', 'item/berry_string', 'item/mint_cocoa', 'item/mug', 'item/potato_carrots',
            'item/gift_bow', 'item/gift_bow_cyan', 'item/gift_bow_green', 'item/gift_bow_magenta',
            'item/gift_bow_white', 'item/gift_bow_yellow'}:
        return True
    if key.startswith(('block/', 'blocks/')):
        return True
    if not namespace or not re.fullmatch(r'[a-z0-9_-]+', namespace):
        return False
    return key.removesuffix('.png') in placed_textures(ROOT / 'Packs' / namespace)


def source_inventory():
    for wave in sorted({batch for batch, _ in assignments().values()}):
        jobs, _ = select(wave)
        for job in jobs:
            yield job['ns'], {key for key in job['keys'] if is_block(key, job['ns'])}
    # These builders resolve native skips in code. Never regenerate tracked files in the checkout.
    with tempfile.TemporaryDirectory(dir=ROOT / 'out') as work:
        stage = Path(work)
        stage_blocks(ROOT, stage)
        shutil.copytree(ROOT / 'Workshop', stage / 'Workshop', ignore=shutil.ignore_patterns('__pycache__'))
        for ns in json.loads((BACKLOG / 'existing.json').read_text()):
            folder = stage / 'Packs' / ns
            shutil.copytree(ROOT / 'Packs' / ns, folder, ignore=shutil.ignore_patterns(
                'png', 'svg', 'dist', '*.zip', 'catalog.json', 'dimensions.json'))
            subprocess.run(['node', 'build.cjs'], cwd=folder, check=True, stdout=subprocess.DEVNULL)
            catalog = folder / 'catalog.json'
            if catalog.exists():
                keys = [row['key'] for row in json.loads(catalog.read_text()) if not row.get('skip')]
            else:
                prefix = f'assets/{ns}/textures/'
                keys = [path[len(prefix):] for path in json.loads((folder / 'dimensions.json').read_text())
                        if path.startswith(prefix)]
            yield ns, {key for key in keys if is_block(key, ns)}


def released(release, ns, plan, omit=()):
    inventories = []
    hashes = {key: hashlib.sha256(trace['digest'].encode()) for key, trace in plan.items()}
    for size in (64, 128):
        if size in omit:
            continue
        prefix = f'assets/{ns}/textures/'
        with ZipFile(release / f'{size}x/Illustrated-{ns}-{size}x.zip') as archive:
            check_render_targets(ns, archive)
            keys = {path[len(prefix):-4] for path in archive.namelist()
                    if path.startswith(prefix) and path.endswith('.png') and is_block(path[len(prefix):], ns)}
            inventories.append(keys)
            models = {}
            for path in sorted(archive.namelist()):
                if path.startswith(f'assets/{ns}/models/block/') and path.endswith('.json'):
                    for texture in set(json.loads(archive.read(path)).get('textures', {}).values()):
                        if texture.startswith(ns + ':'):
                            models.setdefault(texture.split(':', 1)[1], []).append(path)
            # Changing the face selection affects every participating overlay in the namespace.
            states = sorted(name for name in archive.namelist()
                            if name.startswith(f'assets/{ns}/blockstates/') and name.endswith('.json'))
            for key, digest in hashes.items():
                png = prefix + key + '.png'
                members = [png, png + '.mcmeta', *models.get(key, []), *states]
                if key in RENDER_TARGETS.get(ns, {}):
                    members.append(RENDER_TARGETS[ns][key])
                override = 'fusion-overrides/' + png
                if override in archive.NameToInfo:
                    members.extend([override, override + '.mcmeta'])
                for member in members:
                    data = archive.read(member) if member in archive.NameToInfo else b''
                    digest.update(hashlib.sha256(data).digest())
    if any(keys != inventories[0] for keys in inventories[1:]):
        raise ValueError('Block inventory differs by resolution for ' + ns)
    return inventories[0], {key: value.hexdigest() for key, value in hashes.items()}


def original_index(mods):
    index = defaultdict(list)
    if mods:
        for file in sorted(mods.glob('*.jar')):
            with ZipFile(file) as archive:
                for member in archive.namelist():
                    if ('/textures/' in member or '/render/' in member) and member.endswith('.png'):
                        index[member].append(file.name)
    return index


def atm_scope(root):
    """Return only complete profiles whose source lock, pack version and full texture list still match."""
    manifest = root / 'Workshop/qa/atm-complete.json'
    sources = root / 'Workshop/setup/sources.json'
    if not manifest.exists() or not sources.exists():
        return {}
    audit = json.loads(manifest.read_text())
    if hashlib.sha256(sources.read_bytes().replace(b'\r\n', b'\n')).hexdigest() != audit['sources']:
        return {}
    waves = assignments()
    result = {}
    for ns, entry in audit['complete'].items():
        spec = root / 'Packs' / ns / 'pack.json'
        if ns not in waves or not spec.exists() or json.loads(spec.read_text()).get('version') != entry['version']:
            continue
        keys = waves[ns][1]
        digest = hashlib.sha256('\n'.join(sorted(keys)).encode()).hexdigest()
        if digest == entry['paths']:
            result[ns] = (set(entry['sizes']), {key for key in keys if is_block(key, ns)})
    return result


def register(output, plan, release=None, namespaces=None, mods=None):
    versions = {ns: json.loads((ROOT / 'Packs' / ns / 'pack.json').read_text()).get('version', '')
                for ns in plan}
    jobs = sorted(namespaces) if release else sorted(source_inventory())
    originals = original_index(mods)
    retained = atm_scope(ROOT)
    counts = Counter()
    seen = set()
    rows = [['namespace', 'path', 'original', 'original_jars', 'recipe', 'materials', 'dependencies',
             'checks', 'status', 'evidence_id', 'visual_review', 'playtest', 'outstanding', 'atm_sizes']]
    for job in jobs:
        if release:
            ns = job
            omitted, expected = retained.get(ns, (set(), set()))
            keys, hashes = released(release, ns, plan.get(ns, {}), omitted)
            if omitted and keys != expected:
                raise ValueError('ATM block coverage changed for ' + ns)
        else:
            ns, keys = job
            hashes = {}
        if ns in seen:
            raise ValueError('Duplicate register namespace ' + ns)
        seen.add(ns)
        sizes, audited_keys = retained.get(ns, (set(), set()))
        if keys != audited_keys:
            sizes = set()
        recipes = plan.get(ns, {})
        if recipes.keys() - keys:
            raise ValueError('Unbuilt recipe in ' + ns)
        review_file = ROOT / 'Packs' / ns / 'block-reviews.json'
        reviews = json.loads(review_file.read_text()) if review_file.exists() else {}
        if reviews.keys() - recipes.keys():
            raise ValueError('Review without recipe in ' + ns)
        for key in sorted(keys):
            trace = recipes.get(key, {})
            checks = trace.get('checks', {})
            source = RENDER_TARGETS.get(ns, {}).get(key, f'assets/{ns}/textures/{key}.png')
            original = checks.get('original', source)
            evidence = ''
            review = reviews.get(key, {})
            status, todo = 'pending', 'replace legacy artwork'
            if sizes == {128}:
                todo = 'replace legacy artwork for 64x'
            if trace:
                status, todo = 'planned', 'build and check 64x' if sizes == {128} else 'build and check both sizes'
                if release:
                    evidence = hashlib.sha256((str(versions[ns]) + hashes[key]).encode()).hexdigest()
                    status, todo = 'generated', 'compare original, reference and rendered output'
                    if review and review.get('evidence_id') != evidence:
                        todo = 'stale review after source or output change'
                    elif review.get('visual_review', '').strip():
                        status, todo = 'verified', 'playtest'
                        if review.get('playtest', '').strip():
                            status, todo = 'playtested', ''
            current = review if evidence and review.get('evidence_id') == evidence else {}
            counts[status] += 1
            jars = ';'.join(originals.get(original, [])) if mods else 'unchecked'
            rows.append([ns, key, original, jars or 'unmatched', f'Packs/{ns}/block-recipes.cjs' if trace else '',
                         ';'.join(trace.get('materials', [])), ';'.join(trace.get('sources', [])),
                         json.dumps(checks, sort_keys=True) if checks else '', status, evidence,
                         current.get('visual_review', ''), current.get('playtest', ''), todo,
                         ';'.join(map(str, sorted(sizes, reverse=True)))])
    if plan.keys() - seen:
        raise ValueError('Recipes outside built namespaces')
    output.parent.mkdir(parents=True, exist_ok=True)
    record(output, rows)
    print('Block register:', len(rows)-1, 'paths in', len({r[0] for r in rows[1:]}), 'namespaces', dict(counts))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--mods', type=Path)
    args = parser.parse_args()
    (ROOT / 'out').mkdir(exist_ok=True)
    register(ROOT / 'out/block-register.csv', recipe_plan(ROOT), mods=args.mods)
