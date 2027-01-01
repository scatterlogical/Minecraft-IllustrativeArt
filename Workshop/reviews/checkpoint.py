"""Produce a reproducible namespace index from a completed routes.cjs scan of a clean commit."""
import csv
from pathlib import Path
import json
from argparse import ArgumentParser

HERE = Path(__file__).resolve().parent
REPORTS = {
    'xycraft-machines': 'xycraft_machines',
    'xycraft-world': 'xycraft_world',
    'xycraft-override': 'xycraft_override',
    'bits-n-bobs': 'bits_n_bobs',
    'track-compat': 'blue_skies byg create_dd natures_spirit tfc',
    'little-big-redstone': 'little_big_redstone',
    'herbs': 'herbsandharvest',
    'xnet': 'xnet rftoolsbase',
    'twilight': 'twilightforest',
    'actually': 'actuallyadditions',
    'ae-addons': 'ae2addonlib arseng expandedae megacells merequester',
    'ae-machines': 'advanced_ae extendedae',
    'ars-nouveau': 'ars_nouveau',
    'bees': 'productivebees',
    'cabinets': 'storagedelight',
    'cooking': 'cookingforblockheads',
    'decor': 'chipped chisel xtonesreworked',
    'farmers': 'farmersdelight',
    'immersive': 'immersiveengineering',
    'industrial': 'industrialforegoing titanium',
    'legacy': ('create_enchantment_industry createthrusters modern_industrialization moderndynamics '
               'oritech rechiseled sgearmetalworks silentgear sophisticatedstorage'),
    'macaw': 'mcwdoors mcwpaths mcwtrpdoors mcwbridges mcwwindows',
    'mek-addons': 'appmek mekanismcovers refinedstorage_mekanism_integration',
    'pilot': 'ae2 allthecompressed another_furniture aquaculture dyenamicsandfriends',
    'refurbished-furniture': 'refurbished_furniture',
    'rs-addons': 'extradisks extrastorage refinedtypes cabletiers interdimensionalwirelesstransmitter',
    'world': 'allthemodium ars_elemental productivetrees refinedstorage handcrafted dyenamics hexcasting',
}
LINKS = {ns: 'recheck-' + name + '.md' for name, names in REPORTS.items() for ns in names.split()}
LINKS['productivemetalworks'] = '../../Packs/productivemetalworks/block-reviews.json'


def index(data, commit):
    if len(commit) != 40 or any(c not in '0123456789abcdef' for c in commit):
        raise ValueError('Specify the full source commit')
    with (HERE / 'original-risk.csv').open(encoding='ascii') as source:
        risk = {r['namespace']: (int(r['relief']), int(r['exact_grid'])) for r in csv.DictReader(source)}
    rows = data['rows']
    guard = json.loads((HERE / 'route-baseline.json').read_text())
    if sorted(r['ns'] for r in rows) != sorted(guard):
        raise ValueError('Namespace set differs from the guard')
    for r in rows:
        count, _, locked = guard[r['ns']]
        if count != r['count'] or bool(r['dependencies']) == locked:
            raise ValueError('Stale scan or missing guard for ' + r['ns'])
    url = 'https://github.com/scatterlogical/Minecraft-IllustrativeArt/commit/' + commit
    output = ['# Block recheck checkpoint', '',
              'See the [model checks](SOLID-FACES.md) and [renderer inventory](RENDERER-CANDIDATES.md).', '',
              'Source commit [' + commit[:10] + '](' + url + ').',
              'The dependency check covers the registered block recipes. Read each report for the actual',
              'visual checks, corrections and limits. Counts include atlases and strips once per texture path.',
              'A guarded pack has a regression check against the rejected drawing routes. This says nothing',
              'about game testing. The previous master archives and first-round reviews are superseded.', '',
              '| Group | Namespaces | Paths | Old relief | Old exact grids |', '| --- | ---: | ---: | ---: | ---: |']
    groups = []
    for pending, label in [(True, 'Still flagged'), (False, 'Guarded with reports')]:
        group = [r for r in rows if bool(r['dependencies']) == pending]
        group.sort(key=lambda r: (-risk.get(r['ns'], (0, 0))[1] if pending else 0, r['ns']))
        groups.append((label, group))
        counts = [len(group), sum(r['count'] for r in group)]
        counts.extend(sum(risk.get(r['ns'], (0, 0))[i] for r in group) for i in (0, 1))
        output.append('| ' + label + ' | ' + ' | '.join(f'{n:,}' for n in counts) + ' |')
    output += ['', 'Old relief counts refer to the e240f1e build. They record the colour-region bevel route.',
               'Exact grids are its first-frame recipes with 64 aligned equal rectangles on an eight-by-eight grid.',
               'The two historical columns overlap. They help prioritise work. They do not measure current defects.',
               'A flag applies to the whole namespace if any recipe depends on a rejected module.', '']
    for label, group in groups:
        output.extend(['## ' + label, '', '| Namespace | Paths | Old relief | Old exact grids | Report |',
                       '| --- | ---: | ---: | ---: | --- |'])
        for row in group:
            ns = row['ns']
            relief, exact = risk.get(ns, (0, 0))
            note = 'Pending'
            if not row['dependencies']:
                link = LINKS.get(ns, 'recheck-' + ns + '.md')
                if not (HERE / link).is_file():
                    raise FileNotFoundError(link)
                note = '[Evidence](' + link + ')'
            output.append(f"| {ns} | {row['count']:,} | {relief:,} | {exact:,} | {note} |")
        output.append('')
    return '\n'.join(output)


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('scan', type=Path)
    parser.add_argument('commit')
    parser.add_argument('--output', type=Path, default=HERE / 'CHECKPOINT.md')
    args = parser.parse_args()
    args.output.write_text(index(json.loads(args.scan.read_text()), args.commit), encoding='ascii')
