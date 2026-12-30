import unittest
from collections import defaultdict

from PIL import Image

from art import frame_contract, validate
from manifest import categories, linked_dimensions, paths
from models import examine, resolve
from regions import occupancy


class Contracts(unittest.TestCase):
    def test_compositor(self):
        key = "twilightforest:entity/chest_boat/canopy"
        self.assertIn("chest-boat-scale", validate(key, (64, 64), {}))
        self.assertEqual(validate(key, (128, 128), {}), [])
        self.assertEqual(validate("twilightforest:entity/boat/canopy", (64, 64), {}), [])

    def test_machine(self):
        original = {"64": [64, 64], "128": [128, 128]}
        casing = {**original, "64": [16, 16], "errors": []}
        linked_dimensions({"modern_industrialization:block/fire_clay_bricks": original,
                           "modern_industrialization:block/steel_machine_casing": casing})
        self.assertEqual(casing["errors"], ["64:bricked-casing-dimensions"])

    def test_frames(self):
        frames = {"animation": {"frames": [{"index": 1, "time": 4}, 0]}}
        self.assertEqual(frame_contract((32, 64), frames), (1, 2, False, [(1, 4), (0, 1)]))
        self.assertTrue(validate("a:b", (32, 32), frames))
        fusion = {"fusion": {"layout": "pieced"}}
        self.assertFalse(validate("a:b", (320, 64), fusion))
        self.assertTrue(validate("a:b", (64, 64), fusion))

    def test_slots(self):
        self.assertIsNone(resolve("#a", {"a": "#b", "b": "#a"}))
        face = {"texture": "#target", "tintindex": 0}
        box = {"from": [0, 0, 0], "to": [8, 16, 16], "faces": {"up": face}}
        models = {"a:block": {"parent": "a:parent", "textures": {"surface": "a:sheet"}},
                  "a:parent": {"elements": [box], "textures": {"target": "#surface"}}}
        row, = examine("a:block", models, defaultdict(set), {"a:sheet"})
        self.assertIn("tinted", row["flags"])
        self.assertEqual(row["regions"], [(0, 0, 8, 16)])
        alpha = Image.new("L", (16, 16))
        alpha.paste(255, (0, 0, 8, 16))
        self.assertEqual(occupancy(alpha, (8, 16, 0, 0)), 1)
        self.assertEqual(occupancy(alpha, (8, 0, 16, 16)), 0)

    def test_routing(self):
        row = {"id": "a:block/example"}
        self.assertEqual(paths(row, {"face"}, set()), ["static"])
        self.assertIn("unresolved", paths(row, set(), set()))
        self.assertIn("connected", paths(row, {"face", "dropped-fusion"}, set()))
        self.assertIn("composition", categories("Example", "NativeImage.getWidth"))


if __name__ == "__main__":
    unittest.main()
