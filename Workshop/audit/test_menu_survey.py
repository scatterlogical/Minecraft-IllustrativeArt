"""Synthetic fixtures for native GUI crop candidate discovery."""

from importlib.util import find_spec
from io import BytesIO
from unittest import TestCase, skipUnless

import numpy as np
from PIL import Image, ImageDraw

from menu_survey import blank_cells, inspect, missing_slots, stock_slots


def panel():
    image = Image.new('RGBA', (57, 20))
    draw = ImageDraw.Draw(image)
    for x in (0, 18):
        draw.rectangle((x, 0, x + 17, 17), fill='#dcc093')
        draw.line((x, 17, x, 0, x + 17, 0), fill='#29181a')
        draw.rectangle((x + 1, 1, x + 16, 16), fill='#907353')
    draw.rectangle((49, 0, 56, 7), fill='#ccb797')
    return image


class Sheet:
    def __init__(self, image):
        self.image = image

    def read(self, name):
        if name != 'assets/example/textures/gui/inventory.png':
            raise KeyError(name)
        stream = BytesIO()
        self.image.save(stream, format='PNG')
        return stream.getvalue()


class SurveyTests(TestCase):
    def test_adjacent_slots_and_hidden_rgb(self):
        image = panel()
        self.assertEqual(stock_slots(image), [(0, 0), (18, 0)])
        image.putalpha(0)
        self.assertEqual(stock_slots(image), [])
        self.assertEqual(missing_slots(image, [(0, 0)]), [(0, 0)])

    def test_blank_cells(self):
        mask = np.ones((10, 17), dtype=bool)
        target = mask.copy()
        target[:, 8:] = False
        self.assertEqual(blank_cells(mask, target), 0.5)
        self.assertEqual(blank_cells(mask[:, :7], target[:, :7]), 0.0)

    @skipUnless(find_spec('scipy'), 'SciPy enables the optional menu survey')
    def test_native_uvs_at_both_scales(self):
        source = panel()
        broken = panel()
        ImageDraw.Draw(broken).rectangle((18, 0, 56, 19), fill=(0, 0, 0, 0))
        packs = (Sheet(source.resize((114, 40), Image.Resampling.NEAREST)),
                 Sheet(broken.resize((228, 80), Image.Resampling.NEAREST)))
        result = inspect(Sheet(source), packs, 'example:gui/inventory')
        self.assertEqual(result['64']['slots'], [])
        self.assertEqual(result['64']['lost'], [])
        self.assertEqual(result['128']['slots'], [(18, 0)])
        self.assertEqual(result['128']['lost'], [(49, 0, 57, 8)])
