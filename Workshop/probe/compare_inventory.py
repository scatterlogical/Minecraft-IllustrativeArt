"""Compare registered inventory items and baked states by ID across matched clean client runs."""
import argparse
import csv
import json
from hashlib import sha256
from pathlib import Path

HERE = Path(__file__).resolve().parent
TARGETS = {
    'ars_technica:glyph_fuse': 'item/glyph_fuse',
    'crystalix:crystalix_wand': 'item/crystalix_wand',
    'exposure:interplanar_projector': 'item/interplanar_projector_active',
    'relics:midnight_mantle': 'item/midnight_mantle_full_moon',
    'tiab:time_in_a_bottle': 'item/time_in_a_bottle',
    'ars_additions:undying_charm': 'item/undying_charm',
    'enderio:big_advanced_item_filter': 'item/big_advanced_item_filter',
    'forbidden_arcanus:enchanted_soul': 'item/enchanted_soul',
    'gateways:gate_pearl': 'item/gate_pearl_large',
    'industrialization_overdrive:vajra': 'item/vajra',
    'justdirethings:celestigem_axe': 'item/celestigem_axe_active',
    'occultism:book_of_binding_bound_afrit': 'item/book_of_binding_bound_afrit',
    'supplementaries:bomb_blue': 'item/bomb_blue_baby',
    'theurgy:amethyst_divination_rod': 'item/amethyst_divination_rod/divination_rod_searching',
    'wstweaks:immolation_blade': 'items/immolation_blade',
}


def rows(folder, name):
    with (folder / 'probe' / name).open(encoding='utf8') as stream:
        yield from csv.DictReader(stream, delimiter='\t')


def batches(roots):
    found = {}
    for root in roots:
        for folder in sorted(root.glob('batch-*')):
            job = json.loads((folder / 'batch.json').read_text())
            found[tuple(job['targets'])] = folder
    return found


def index(folder):
    entries = {}
    for row in rows(folder, 'index.tsv'):
        key = row['kind'], row['id']
        if key in entries:
            raise ValueError(f'Duplicate registry row {key}')
        entries[key] = row
    if not entries:
        raise ValueError(f'Empty inventory {folder}')
    return entries


def findings(folder):
    return {(row['kind'], row['id'], row['reason']) for row in rows(folder, 'review.tsv')}


def compare(plans, release, output):
    report = []
    totals = {'registered_items': 0, 'block_states': 0, 'stock_flags': 0, 'checks': {}}
    for name in ['64x', '128x']:
        totals['checks'][name] = dict(resources=0, new_flags=0, atlas_targets=0)
    sets = json.loads((HERE / 'inventory.json').read_text())
    for group in sets:
        targets = tuple(group['targets'])
        base = plans['stock'][targets]
        original = index(base)
        issues = findings(base)
        totals['stock_flags'] += len(issues)
        totals['registered_items'] += sum(key[0] == 'item' for key in original)
        totals['block_states'] += sum(key[0] == 'state' for key in original)
        for name, folders in plans.items():
            folder = folders[targets]
            job = json.loads((folder / 'batch.json').read_text())
            if job['mods'] != group['mods']:
                raise ValueError('Different client inputs ' + str(folder))
            cells = index(folder)
            if cells.keys() != original.keys():
                raise ValueError('Registry mismatch ' + str(folder))
            if name != 'stock':
                counters = totals['checks'][name]
                hashes = json.loads((folder / 'digests.json').read_text())
                for ns in targets:
                    path = release / name / f'Illustrated-{ns}-{name}.zip'
                    if sha256(path.read_bytes()).hexdigest() != hashes[ns]:
                        raise ValueError('Archive changed since capture ' + str(path))
                failures = findings(folder) - issues
                counters['new_flags'] += len(failures)
                if failures:
                    raise ValueError('New inventory findings ' + str(sorted(failures)[:10]))
                resources = {r['id']: r for r in rows(folder, 'resources.tsv')}
                counters['resources'] += len(resources)
                for key, row in resources.items():
                    if row['provider'] != 'file/' + key.split(':')[0] + '.zip':
                        raise ValueError('Wrong provider for ' + key)
            for item, texture in TARGETS.items():
                ns = item.split(':')[0]
                if ns not in targets:
                    continue
                row = cells['item', item]
                if name != 'stock':
                    resource = ns + ':textures/' + texture + '.png'
                    if resources[resource]['atlas'] != 'true':
                        raise ValueError('Missing sprite ' + resource)
                    counters['atlas_targets'] += 1
                if row['result'] != 'quads':
                    # This item reads a world config. It must be rendered by the separate in-world run.
                    if (item == 'exposure:interplanar_projector'
                            and row['result'] == original['item', item]['result']
                            and row['result'] == 'render_error:IllegalStateException'):
                        totals.setdefault('requires_world', []).append([item, name])
                        continue
                    raise ValueError('Missing rendered model ' + item)
                page = folder / 'probe' / row['page']
                digest = sha256(page.read_bytes()).hexdigest()
                report.append([item, name, str(page.resolve()), row['x'], row['y'], digest])
    if len(report) + len(totals.get('requires_world', [])) != 3 * len(TARGETS):
        raise ValueError('Incomplete target list')
    output.mkdir(parents=True, exist_ok=True)
    with (output / 'cells.tsv').open('w', encoding='utf8', newline='') as stream:
        writer = csv.writer(stream, delimiter='\t', lineterminator='\n')
        writer.writerow(['item', 'condition', 'page', 'x', 'y', 'sha256'])
        writer.writerows(sorted(report))
    (output / 'inventory.json').write_text(json.dumps(totals, indent=2) + '\n')
    return totals


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('release', type=Path)
    parser.add_argument('output', type=Path)
    for label in ['stock', 'small', 'large']:
        parser.add_argument('--' + label, type=Path, nargs='+', required=True)
    args = parser.parse_args()
    runs = {'stock': batches(args.stock), '64x': batches(args.small), '128x': batches(args.large)}
    print(compare(runs, args.release, args.output))
