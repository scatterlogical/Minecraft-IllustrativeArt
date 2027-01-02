"""Build an offline proof of the reviewed release using the installed Node and Sharp tooling."""
import argparse
from base64 import b64encode
from collections import defaultdict
import csv
from hashlib import sha256
import json
from pathlib import Path
import re
import sys
from struct import unpack
from subprocess import PIPE, Popen
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE.parent))
from block_register import is_block
from packing import check_render_targets
COLUMNS = 16
SIDE = 56
PAGE = COLUMNS * 12


def review_notes():
    rows = {}
    for group in 'ABCD':
        for line in (HERE / (group + '.md')).read_text('utf-8').splitlines():
            if not line.startswith('| '):
                continue
            name, count, body = [s.strip() for s in line.strip('|').split('|')]
            if count.replace(',', '').isdecimal():
                if name in rows:
                    raise ValueError('Duplicate pack ' + name)
                rows[name] = (int(count.replace(',', '')), body)
    legacy = json.loads((ROOT / 'Backlog' / 'existing.json').read_text('utf-8'))
    for file, names in [('legacy', legacy), ('decor', ['chipped', 'chisel', 'xtonesreworked'])]:
        sections = (HERE / (file + '.md')).read_text('utf-8').split('\n## ')[1:]
        for name, section in zip(names, sections, strict=True):
            title, note = section.split('\n', 1)
            count = int(re.search(r'[0-9,]+', title)[0].replace(',', ''))
            rows[name] = count, ' '.join(note.split())
    rows['productivemetalworks'] = 94, (
        'Approved pilot. Checked the brick repeat, controller, dyes, glass, coil and pouring hardware. '
        'The 16 tank and 16 window overrides retain the Fusion layouts. The re-rendered 64x and 128x '
        'archives match the previous test builds byte for byte. In-game play evidence covers the '
        'pictured foundry. Individual Fusion neighbour combinations remain unconfirmed.'
    )
    return rows


def frame(png, metadata):
    w, h = unpack('>II', png[16:24])
    if 'animation' in metadata:
        timeline = metadata['animation']
        side = min(w, h)
        x = timeline.get('width', w if 'height' in timeline else side)
        y = timeline.get('height', h if 'width' in timeline else side)
        if x <= 0 or y <= 0 or w % x or h % y:
            raise ValueError('Broken animation geometry')
        return x, y, 'strip'
    fusion = metadata.get('fusion', {})
    if fusion.get('type', '').endswith('connecting'):
        layouts = dict(full=(8, 6), simple=(4, 4), horizontal=(4, 1), vertical=(1, 4), pieced=(5, 1))
        cols, rows = layouts[fusion.get('layout', 'full')]
        if cols == 8 and w == h:
            rows = cols
        return w // cols, h // rows, 'connected'
    return None, None, 'atlas' if w != h else 'face'


def proof(path, namespace, keys, size, renderer):
    pages = []
    digest = sha256()
    with ZipFile(path) as archive:
        check_render_targets(namespace, archive)
        prefix = 'assets/' + namespace + '/textures/'
        inventory = {p[len(prefix):-4] for p in archive.namelist() if p.startswith(prefix) and p.endswith('.png')
                     and is_block(p[len(prefix):], namespace)}
        if inventory != set(keys):
            raise ValueError('Review does not match release for ' + namespace)
        for offset in range(0, len(keys), PAGE):
            current = keys[offset:offset + PAGE]
            columns = min(len(current), COLUMNS)
            tiles, labels = [], []
            for key in current:
                p = prefix + key + '.png'
                png = archive.read(p)
                data = archive.read(p + '.mcmeta') if p + '.mcmeta' in archive.NameToInfo else b'{}'
                digest.update(key.encode() + b'\0' + sha256(png).digest() + sha256(data).digest())
                width, height, kind = frame(png, json.loads(data))
                tiles.append([b64encode(png).decode(), width, height])
                labels.append([key, *unpack('>II', png[16:24]), kind])
            payload = dict(side=SIDE, columns=columns, tiles=tiles)
            renderer.stdin.write(json.dumps(payload) + '\n')
            renderer.stdin.flush()
            image = renderer.stdout.readline().strip()
            if not image.startswith('UklGR'):
                raise ValueError('No contact sheet for ' + namespace)
            pages.append(dict(cols=columns, keys=labels, image=image))
    return dict(size=size, digest=digest.hexdigest(), pages=pages)


def fingerprint(evidence_ids):
    return sha256('\n'.join(sorted(evidence_ids)).encode()).hexdigest()


def review_status(baseline, namespace, record, evidence_ids):
    reference = baseline.get(namespace, {})
    return (reference.get('preview') == record['digest']
            and reference.get('register') == fingerprint(evidence_ids))


def generate(release, output):
    notes = review_notes()
    baseline = json.loads((HERE / 'reviewed.json').read_text('utf-8'))
    evidence = defaultdict(list)
    groups = defaultdict(list)
    with (release / 'block-register.csv').open(encoding='utf-8-sig') as handle:
        for row in csv.DictReader(handle):
            if not row['dependencies'] or row['status'] in ('pending', 'planned'):
                raise ValueError('Expected a rendered shared recipe for ' + row['path'])
            if not row['evidence_id']:
                raise ValueError('Missing release evidence for ' + row['path'])
            groups[row['namespace']].append(row['path'])
            evidence[row['namespace']].append(row['evidence_id'])
    if set(groups) != set(notes):
        raise ValueError('Review set mismatch ' + str(set(groups) ^ set(notes)))
    records = {}
    with Popen(['node', str(HERE / 'contact.cjs')], stdin=PIPE, stdout=PIPE, text=True) as renderer:
        try:
            for namespace, keys in sorted(groups.items()):
                count, note = notes[namespace]
                if count != len(keys) or len(set(keys)) != count:
                    raise ValueError('Review count mismatch ' + namespace)
                for size in (128, 64):
                    path = release / f'{size}x/Illustrated-{namespace}-{size}x.zip'
                    if path.is_file():
                        break
                record = proof(path, namespace, sorted(keys), size, renderer)
                matched = review_status(baseline, namespace, record, evidence[namespace])
                if not matched:
                    print('Review may be stale', namespace)
                records[namespace] = dict(note=note, count=count, matched=matched, **record)
                if len(records) % 20 == 0:
                    print('Reviewed packs in proof', len(records), flush=True)
        finally:
            renderer.stdin.close()
    if renderer.returncode:
        raise RuntimeError('Contact sheet renderer failed')
    template = (HERE / 'proof.html').read_text('utf-8')
    payload = json.dumps(records, separators=(',', ':')).replace('<', r'\u003c')
    output.write_text(template.replace('/*DATA*/{}', payload), encoding='utf-8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--release', type=Path, default=ROOT / 'out' / 'all')
    parser.add_argument('--output', type=Path, default=ROOT / 'out' / 'Block-Migration-Evidence.html')
    args = parser.parse_args()
    generate(args.release, args.output)
