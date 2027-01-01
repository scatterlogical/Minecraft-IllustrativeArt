"""Run with python -m unittest discover -s Workshop/reviews -p test_uv.py."""
import unittest

from PIL import Image
from check_uv import frame_grid, opaque


class FrameCoverage(unittest.TestCase):
    def test_second_frame_hole(self):
        image = Image.new('L', (16, 32), 255)
        image.putpixel((1, 17), 0)
        self.assertFalse(opaque((image, *frame_grid(image, {})), (0, 0, 4, 4)))

    def test_unused_space(self):
        image = Image.new('L', (16, 32), 255)
        image.putpixel((1, 6), 0)
        self.assertTrue(opaque((image, *frame_grid(image, {})), (0, 0, 4, 4)))

    def test_sheet_and_static_map(self):
        image = Image.new('L', (64, 32), 255)
        image.putpixel((33, 17), 0)
        layout = frame_grid(image, dict(width=32, height=16))
        self.assertEqual(layout, (2, 2))
        self.assertFalse(opaque((image, *layout), (0, 0, 4, 4)))
        self.assertTrue(opaque((image, *frame_grid(image, None)), (0, 0, 4, 4)))
        self.assertEqual(frame_grid(image, dict(width=16)), (4, 1))
        self.assertEqual(frame_grid(image, dict(height=16)), (1, 2))
