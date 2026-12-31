"""Run with Node and Inkscape to check the Windows wave4h path regression."""
import json
from pathlib import Path
import subprocess
import tempfile
import unittest


class LongPaths(unittest.TestCase):
    def test_refined_storage(self):
        workshop = Path(__file__).resolve().parents[1]
        key = "gui/sprites/widget/side_button/autocrafter/lock_mode/lock_until_connected_machine_is_empty"
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder).resolve()
            work = root / ("art checkout " + "x" * max(1, 120 - len(str(root)))) / "wave4h"
            row = dict(ns="refinedstorage", key=key, width=32, height=32)
            asset = "assets/refinedstorage/textures/" + key
            source = work / "svg" / (asset + ".svg")
            source.parent.mkdir(parents=True)
            source.write_text('<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32">'
                              '<rect width="32" height="32"/></svg>', encoding="ascii")
            (work / "catalog.json").write_text(json.dumps([row]), encoding="ascii")
            subprocess.run(["node", workshop / "render.cjs", work], check=True)
            for size in ("128", "64"):
                output = work / "png" / size / (asset + ".png")
                self.assertGreaterEqual(len(str(output)), 260)
                self.assertEqual(output.read_bytes()[1:4], b"PNG")


if __name__ == "__main__":
    unittest.main()
