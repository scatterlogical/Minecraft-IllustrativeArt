"""Regression checks for the GUI-only Minecraft probe. Does not start a client."""

import json
import tempfile
import unittest
from collections import Counter
from pathlib import Path
from zipfile import ZipFile

import numpy as np

from gui_plan import FROZEN, asset, draws, inspect_cell, prepare, review_gui, selection, table


class GuiPlanTests(unittest.TestCase):
    def test_frozen_cases(self):
        cases, panels = selection()
        counts = Counter(group for row in table(FROZEN) for group in row["cases"].split(","))
        self.assertEqual(counts, {"screen": 268, "scaling": 170, "panel": 1146, "control": 149})
        self.assertEqual(len(cases), 1621)
        for key, size in cases.items():
            asset(key)
            for row in draws(key, size, {}, panels.get(key)):
                self.assertLessEqual(row[5] + row[7], row[3])
                self.assertLessEqual(row[6] + row[8], row[4])
                self.assertLessEqual(row[-3] * row[-1], 1020)
                self.assertLessEqual(row[-2] * row[-1], 764)

    def test_animated_atlas_frames(self):
        cases, panels = selection()
        for key in ("create_submarine:gui/sprites/banner", "simulated:gui/sprites/banner"):
            metadata = {"animation": {"width": 324, "height": 36}}
            packed = tuple(dimension * 2 for dimension in cases[key])
            sheet, expanded = draws(key, cases[key], metadata, panels.get(key), packed)
            self.assertEqual(sheet[3:5], cases[key])
            self.assertEqual(sheet[-3:], (162, 18, 1))
            self.assertEqual(expanded[-3:], (120, 13, 2))
        key = "fzzy_config:gui/sprites/widget/entry_ongoing"
        metadata = {"animation": {"frametime": 6}}
        sheet, expanded = draws(key, cases[key], metadata, panels.get(key), (120, 600))
        self.assertEqual(sheet[-3:], (20, 20, 1))
        self.assertEqual(expanded[-3:], (20, 20, 2))

    def test_layout_and_animation_crops(self):
        key = "refurbished_furniture:gui/container/post_box"
        cases, panels = selection()
        sheet, crop = draws(key, cases[key], {}, panels[key])
        self.assertEqual(sheet[2], "loose")
        self.assertEqual(crop[5:9], (113, 89, 162, 54))
        key = "apotheosis:gui/reforge_animation"
        frames = list(draws(key, cases[key], {}, panels[key]))[1:]
        self.assertEqual(len(frames), 16)
        self.assertEqual(frames[-1][5:9], (0, 2100, 127, 140))

    def test_slice_contents_and_scaling(self):
        with tempfile.TemporaryDirectory() as temporary:
            folder = Path(temporary)
            destination = folder / "out"
            (folder / "64x").mkdir()
            name = "Illustrated-demo-64x.zip"
            key = "demo:gui/sprites/button"
            geometry = {"gui": {"scaling": {"type": "nine_slice", "width": 20, "height": 20, "border": 3}}}
            with ZipFile(folder / "64x" / name, "w") as source:
                source.writestr("pack.mcmeta", "{}")
                source.writestr(asset(key), b"selected")
                source.writestr(asset(key) + ".mcmeta", json.dumps(geometry))
                source.writestr(asset("demo:block/ignored"), b"ignored")
            prepare(folder, destination, {key: (20, 20)}, {}, 64, 1200, 2)
            with ZipFile(destination / "64x" / name) as subset:
                self.assertEqual(set(subset.namelist()), {"pack.mcmeta", asset(key), asset(key) + ".mcmeta"})
                self.assertEqual(subset.read(asset(key)), b"selected")
            original, expanded = sorted(table(destination / "gui-64.tsv"), key=lambda row: row["zoom"])
            self.assertEqual(original["mode"], "nine_slice")
            self.assertEqual(expanded["zoom"], "2")
            self.assertGreater(int(expanded["width"]), int(original["width"]))

    def test_clipping_and_blank_detection(self):
        expected = {"mode": "stretch", "width": 6, "height": 4, "zoom": 2}
        record = {"result": "stretch", "x": 2, "y": 2, "width": 12, "height": 8}
        values = np.full((12, 16, 3), (54, 65, 77), dtype=np.uint8)
        self.assertEqual(inspect_cell(values, record, expected), "blank")
        values[3:8, 5:10] = 255
        self.assertEqual(inspect_cell(values, record, expected), "ok")
        self.assertEqual(inspect_cell(values[:, :-2], record, expected), "clipped")
        values[1, 2] = 0
        self.assertEqual(inspect_cell(values, record, expected), "spill")
        record["result"] = "missing_sprite"
        self.assertIn("missing_sprite", inspect_cell(values, record, expected))

    def test_incomplete_capture(self):
        with tempfile.TemporaryDirectory() as temporary:
            folder = Path(temporary)
            (folder / "probe").mkdir()
            (folder / "gui-plan.tsv").write_text("id\nexample:one\n")
            (folder / "probe/gui.tsv").write_text("id\n")
            with self.assertRaisesRegex(ValueError, "Captured 0 of 1"):
                review_gui(folder)


if __name__ == "__main__":
    unittest.main()
