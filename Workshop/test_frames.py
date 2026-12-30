"""Regression checks for explicit animation playback order in ObservedAtlas."""
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import check_atlas


class AtlasPlaybackTests(unittest.TestCase):
    def compare(self, steps, observed):
        with tempfile.TemporaryDirectory() as directory, patch.object(check_atlas, 'ROOT', Path(directory)):
            output = Path(directory) / 'out' / 'example'
            output.mkdir(parents=True)
            sprite = dict(ns='x', key='item/a', width=128, height=384, mcmeta={'animation': {'frames': steps}})
            (output / 'catalog.json').write_text(json.dumps([sprite]))
            source = Path(directory) / 'observed.csv'
            source.write_text(f'sprite,frames,sprite_width,sprite_height\nx:item/a,{observed},16,16\n')
            return check_atlas.check('example', source)

    def test_repeated_steps_count_once_per_occurrence(self):
        steps = [0, 1, {'index': 2, 'time': 3}, 1]
        self.assertEqual(self.compare(steps, 4), 0)
        self.assertEqual(self.compare(steps, 3), 1)

    def test_indices_use_physical_cells(self):
        with self.assertRaisesRegex(ValueError, 'Frame out of bounds'):
            self.compare([0, 1, {'index': 3}, 1], 4)

    def test_empty_sequence_uses_physical_cells(self):
        self.assertEqual(self.compare([], 3), 0)
