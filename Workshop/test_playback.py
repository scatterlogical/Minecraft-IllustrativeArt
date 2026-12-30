"""Check the small playback overrides against drawing geometry and exported metadata."""
import json
import subprocess
import shutil
import tempfile
import unittest
from pathlib import Path

from packing import scaled_metadata, frame_size

ROOT = Path(__file__).resolve().parents[1]


class PlaybackTests(unittest.TestCase):
    def test_overrides(self):
        jobs = []
        expected = {}
        for source in sorted(ROOT.glob('Packs/*/playback.json')):
            ns = source.parent.name
            settings = json.loads(source.read_text())
            jobs.append(dict(ns=ns, name=ns, keys=sorted(settings)))
            for key, values in settings.items():
                expected[ns, key] = values
        self.assertEqual(31, len(expected))
        with tempfile.TemporaryDirectory() as folder:
            directory = Path(folder)
            shutil.copytree(ROOT / 'Workshop', directory / 'Workshop')
            for job in jobs:
                ns = job['ns']
                source = ROOT / 'Packs' / ns
                target = directory / 'Packs' / ns
                target.mkdir(parents=True)
                for file in source.iterdir():
                    if file.suffix == '.cjs' or file.name == 'playback.json':
                        shutil.copyfile(file, target / file.name)
                    elif file.suffix == '.json':
                        data = json.loads(file.read_text())
                        if file.stem in ['behaviour', 'controls', 'surfaces', 'particles', 'alignment', 'guiart',
                                         'uvart', 'details', 'accents', 'direct', 'skins', 'panels']:
                            data = {k: v for k, v in data.items() if k in job['keys']}
                        (target / file.name).write_text(json.dumps(data))
            (directory / 'selection.json').write_text(json.dumps(jobs))
            subprocess.run(['node', directory / 'Workshop/build.cjs', directory], check=True)
            rows = json.loads((directory / 'catalog.json').read_text())
        for row in rows:
            key = row['ns'], row['key']
            original = expected.pop(key)
            for size in [64, 128]:
                values = scaled_metadata(row, size)['animation']
                self.assertEqual(original, values, key)
                width = row['width'] * size // 128
                height = row['height'] * size // 128
                w, h = frame_size(width, height, values)
                cells = width // w * (height // h)
                self.assertGreater(cells, 1, key)
                frames = values.get('frames') or range(cells)
                self.assertEqual(set(range(cells)), {i if isinstance(i, int) else i['index'] for i in frames}, key)
        self.assertFalse(expected)
