"""Require equal playback and behaviour at both resolutions, except for documented native repairs."""
import argparse
from collections import Counter
from copy import deepcopy
import json
from pathlib import Path

from art import frame_contract

BUTTON = {'gui': {'scaling': {'border': 3, 'height': 16, 'type': 'nine_slice', 'width': 16}}}
DASH = {'dashpanels:block/nostromo', 'dashpanels:block/ceiling_nostromo'}
STRIPS = {
    'allthetweaks:item/dimensional_seed', 'allthetweaks:item/improbable_probability_device',
    'allthetweaks:item/nexium_emitter', 'allthetweaks:item/pulsating_black_hole',
    'ars_additions:item/undying_charm', 'powah:item/ender_core',
}


def playback(key, size, metadata):
    try:
        return frame_contract(size, metadata), 'original'
    except ValueError:
        settings = deepcopy(metadata['animation'])
        frames = settings['frames']
        count = max(f['index'] if isinstance(f, dict) else f for f in frames) + 1
        if key in STRIPS and size == [16, 16]:
            return frame_contract((16, 16 * count), metadata), 'missing-strip'
        if key in DASH and size == [64, 512] and frames == list(range(9)):
            settings['frames'] = frames[:-1]
            return frame_contract(size, {'animation': settings}), 'out-of-bounds'
        if key.startswith('relics:gui/tooltip/frame/') and size == [160, 64 * count]:
            settings.update(width=160, height=64)
            return frame_contract(size, {'animation': settings}), 'rectangular-frames'
        raise


def expected(row):
    key = row['id']
    metadata = deepcopy(row['sourceMetadata'])
    settings = metadata.get('animation', {})
    reason = None
    if key == 'occultism:item/iesnium_ingot' and settings.get('interpolate') == 'true':
        settings['interpolate'] = True
        reason = 'boolean'
    if key == 'silentgear:block/belt_on' and settings.get('frametime') == 2.4:
        settings['frametime'] = 2
        reason = 'integer-ticks'
    if key == 'silentgear:block/salvager_pistons_on' and not metadata and row['original'] == [16, 128]:
        metadata['animation'] = {'frametime': 3}
        reason = 'unmarked-strip'
    contract, kind = playback(key, row['original'], metadata)
    metadata.pop('animation', None)
    return contract, metadata, reason or kind


def compare(row):
    key = row['id']
    if row['errors'] or not row.get('original'):
        raise ValueError('Unaudited or invalid source ' + key)
    timeline, settings, kind = expected(row)
    notes = {kind}
    if not row.get('atm128') and row['metadata64'].get('gui') != row['metadata128'].get('gui'):
        raise ValueError('Different GUI settings ' + key)
    for resolution in (('64',) if row.get('atm128') else ('64', '128')):
        actual = row['metadata' + resolution].copy()
        if frame_contract(row[resolution], actual) != timeline:
            raise ValueError('Unexpected timeline or grid ' + key)
        actual.pop('animation', None)
        if settings == actual:
            continue
        widget = ':gui/sprites/' in key or key.startswith('trender:widget/')
        if actual == BUTTON and set(settings) <= {'gui'} and widget:
            notes.add('scaled-button' if settings else 'new-button')
            continue
        if key.startswith('rechiseled:block/') and settings == {
            'fusion': {'type': 'connecting', 'connections': {'type': 'false'}}
        } and actual == {'fusion': dict(settings['fusion'], layout='full')}:
            notes.add('explicit-fusion-layout')
            continue
        raise ValueError('Unexpected non-animation metadata ' + key)
    return notes


def check(audit):
    counts = Counter()
    seen = set()
    with (audit / 'images.jsonl').open(encoding='utf8') as rows:
        for row in map(json.loads, rows):
            if row['id'] in seen:
                raise ValueError('Duplicate ID ' + row['id'])
            seen.add(row['id'])
            counts.update(compare(row))
    total = json.loads((audit / 'summary.json').read_text())['textures']
    if not seen or len(seen) != total:
        raise ValueError('Incomplete image audit')
    print(total, 'validated pairs', dict(counts))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('audit', type=Path)
    check(parser.parse_args().audit)
