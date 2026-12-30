"""Compare exported sprite geometry with a builder ObservedAtlas CSV. Never infer matches for missing keys."""
import argparse
import json
import re
from pathlib import Path

from inventory import ROOT, record, table


def check(batch, source):
    if not re.fullmatch('[a-z0-9_-]+', batch):
        raise ValueError(batch)
    out = ROOT / 'out' / batch
    data = json.loads((out / 'catalog.json').read_text())
    observed = {}
    for record_row in table(source):
        key = record_row['sprite']
        geometry = tuple(int(record_row[col]) for col in ('frames', 'sprite_width', 'sprite_height'))
        if observed.setdefault(key, geometry) != geometry:
            raise ValueError('Conflicting observations for ' + key)
    rows = [['sprite', 'status', 'observed_frames', 'observed_width', 'observed_height', 'frames', 'width', 'height']]
    failures = 0
    matches = 0
    for row in data:
        key = row['ns'] + ':' + row['key']
        width, height = row['width'], row['height']
        animation = row.get('mcmeta', {}).get('animation')
        frames = 1
        if animation is not None:
            frame_width = animation.get('width', width)
            frame_height = animation.get('height', frame_width)
            if width % frame_width or height % frame_height:
                raise ValueError('Invalid sheet geometry for ' + key)
            frames = (width // frame_width) * (height // frame_height)
            # ObservedAtlas counts playback steps, including repeated indices in an explicit sequence.
            sequence = animation.get('frames') or []
            for step in sequence:
                index = step['index'] if isinstance(step, dict) else step
                if not isinstance(index, int) or not 0 <= index < frames:
                    raise ValueError('Frame out of bounds for ' + key)
            frames = len(sequence) or frames
            width, height = frame_width, frame_height
        count, original_width, original_height = observed.get(key, ('', '', ''))
        if key not in observed:
            status = 'unobserved'
        elif count == frames and width * original_height == height * original_width:
            status = 'match'
            matches += 1
        else:
            status = 'review'
            failures += 1
        rows.append([key, status, count, original_width, original_height, frames, width, height])
    record(out / 'atlas.csv', rows)
    print(f'{matches} matched, {failures} mismatched, {len(data) - matches - failures} unobserved')
    return failures


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('batch')
    parser.add_argument('source', type=Path)
    args = parser.parse_args()
    raise SystemExit(int(bool(check(args.batch, args.source))))
