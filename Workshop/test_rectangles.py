"""Explicit animation cell sizes are physical pixels at the selected pack resolution."""
import struct
import unittest

from packing import frame_size, scaled_metadata, validate_image


class RectangleTests(unittest.TestCase):
    def test_axes(self):
        self.assertEqual(frame_size(8, 32, {}), (8, 8))
        self.assertEqual(frame_size(32, 8, {}), (8, 8))
        self.assertEqual(frame_size(32, 12, {'width': 8}), (8, 12))
        self.assertEqual(frame_size(12, 32, {'height': 8}), (12, 8))

    def test_scaling(self):
        settings = dict(width=8, height=12, frames=[3, 2, dict(index=0, time=4)])
        row = dict(ns='sample', key='icon', width=16, height=24, mcmeta=dict(animation=settings))
        data = bytes.fromhex('89504e470d0a1a0a') + bytes(8) + struct.pack('>II', 8, 12)
        validate_image(row, data, 64)
        self.assertEqual(scaled_metadata(row, 64)['animation'], dict(settings, width=4, height=6))
        self.assertEqual(scaled_metadata(row, 128)['animation']['width'], 8)
        self.assertEqual(scaled_metadata(dict(row, fixedResolution=True), 64), row['mcmeta'])
        settings['frames'].append(4)
        with self.assertRaisesRegex(ValueError, 'Invalid frame'):
            validate_image(row, data, 64)
        settings['width'] = 7
        with self.assertRaisesRegex(ValueError, 'Non-integral'):
            validate_image(row, data, 64)
