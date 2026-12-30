import hashlib
import json
from pathlib import Path
import tempfile
import unittest

import numpy as np

from frame_stats import TANK_ROW, check_tanks, measure, observations, pixels, tank_changes
from run_world import inventory_visible, platform_visible


class FrameStats(unittest.TestCase):
    def test_wait_for_new_platform(self):
        frame = np.full((512, 1024, 3), [172, 205, 255], dtype=np.uint8)
        frame[440:480] = [49, 51, 54]
        self.assertFalse(platform_visible(frame))
        frame[292:304, :256] = [49, 51, 54]
        self.assertTrue(platform_visible(frame))

    def test_inventory_item(self):
        frame = np.full((512, 1024, 3), [172, 205, 255], dtype=np.uint8)
        self.assertFalse(inventory_visible(frame, 0, 2))
        frame[108:264, 329:485] = [54, 65, 77]
        self.assertFalse(inventory_visible(frame, 0, 2))
        frame[164:180, 393:409] = [80, 102, 94]
        self.assertTrue(inventory_visible(frame, 0, 2))
        self.assertFalse(inventory_visible(frame, 1, 2))
        self.assertFalse(inventory_visible(frame[:232], 0, 2))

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

    def test_tank_motion(self):
        rows = [dict(size=size, subject=item, over_8=int("@" in item))
                for item in TANK_ROW for size in ("stock", "64x", "128x")]
        check_tanks(rows)
        for index in [0, -1]:
            changed = [dict(row) for row in rows]
            changed[index]["over_8"] ^= 1
            with self.assertRaisesRegex(ValueError, "tank motion"):
                check_tanks(changed)
        with self.assertRaisesRegex(ValueError, "tank motion"):
            check_tanks(rows[1:])

    def test_empty_index(self):
        with tempfile.TemporaryDirectory() as temp:
            folder = Path(temp)
            (folder / "frames.json").write_text(json.dumps([]))
            self.assertEqual(list(observations(folder)), [])
            with self.assertRaisesRegex(ValueError, "consecutive samples"):
                list(tank_changes(folder))


if __name__ == "__main__":
    unittest.main()
