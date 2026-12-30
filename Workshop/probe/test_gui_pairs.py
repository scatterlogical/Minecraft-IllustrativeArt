"""Exercise the GUI capture comparison tool with small, self-contained client fixtures."""

import tempfile
import unittest
from pathlib import Path

from PIL import Image

from gui_pairs import compare, load_pair
from gui_plan import table


def fixture(root, tag, colors, order=("a", "b")):
    folder = root / tag
    probe = folder / "probe"
    probe.mkdir(parents=True)
    plan = "id\tvariant\twidth\theight\tzoom\n"
    review = "id\tvariant\tstatus\tpage\tx\ty\twidth\theight\n"
    screen = Image.new("RGB", (24, 12), (54, 65, 77))
    for column, key in enumerate(order):
        x = column * 12 + 2
        screen.paste(colors[key], (x, 2, x + 8, 10))
        plan += f"demo:{key}\tsheet\t8\t8\t1\n"
        review += f"demo:{key}\tsheet\tok\tgui-0.png\t{x}\t2\t8\t8\n"
    screen.save(probe / "gui-0.png")
    (folder / "gui-plan.tsv").write_text(plan)
    (probe / "gui-review.tsv").write_text(review)
    return folder


class GuiPairTests(unittest.TestCase):
    def test_matches_ids_even_when_order_changes(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            colors = {"a": "red", "b": "blue"}
            low = fixture(root, "low", colors)
            high = fixture(root, "high", {"a": "yellow", "b": "blue"}, ("b", "a"))
            self.assertEqual(compare(low, high, root / "all", side=64), 2)
            with Image.open(root / "all/gui-pair-000.png") as sheet:
                self.assertEqual(sheet.getpixel((20, 32)), (255, 0, 0))
                self.assertEqual(sheet.getpixel((90, 32)), (255, 255, 0))
            self.assertEqual(compare(low, high, root / "changed", (low, low), 64), 1)
            index = list(table(root / "changed/index.tsv"))
            self.assertEqual([row["status"] for row in index], ["changed", "unchanged"])
            self.assertEqual(compare(low, high, root / "same", (low, high), 64), 0)
            self.assertFalse(list((root / "same").glob("*.png")))

    def test_rejects_mismatched_draws_and_clipping(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            colors = {"a": "white", "b": "white"}
            low = fixture(root, "low", colors)
            high = fixture(root, "high", colors, ("a",))
            with self.assertRaisesRegex(ValueError, "different GUI cells"):
                load_pair(low, high)
            cropped = fixture(root, "cropped", colors)
            Image.new("RGB", (12, 12)).save(cropped / "probe/gui-0.png")
            with self.assertRaisesRegex(ValueError, "clipped"):
                compare(low, cropped, root / "bad")


if __name__ == "__main__":
    unittest.main()
