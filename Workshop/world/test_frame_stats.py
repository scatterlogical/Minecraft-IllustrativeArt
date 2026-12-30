import hashlib
import json
from pathlib import Path
import tempfile
import unittest

import numpy as np

from frame_stats import measure, observations, pixels


class FrameStats(unittest.TestCase):
    def test_thresholds(self):
        original = np.array([[[0, 0, 0], [8, 9, 10], [49, 48, 47], [255, 255, 255]]], dtype=np.uint8)
        result = measure(original, np.zeros_like(original))
        self.assertEqual((result["pixels"], result["changed"], result["over_8"], result["over_48"]), (4, 3, 3, 2))
        self.assertEqual(measure(original, original)["changed"], 0)
        with self.assertRaisesRegex(ValueError, "dimensions"):
            measure(original, original[:, :1])

    def test_stale_screenshot(self):
        with tempfile.TemporaryDirectory() as temp:
            folder = Path(temp)
            (folder / "file.png").write_bytes(b"changed")
            entry = dict(images={"stock": "file.png"}, digests={"stock": hashlib.sha256(b"original").hexdigest()})
            with self.assertRaisesRegex(ValueError, "changed"):
                pixels(folder, entry, "stock")

    def test_empty_index(self):
        with tempfile.TemporaryDirectory() as temp:
            folder = Path(temp)
            (folder / "frames.json").write_text(json.dumps([]))
            self.assertEqual(list(observations(folder)), [])


if __name__ == "__main__":
    unittest.main()
