"""Changes to frame order, duration, button shape and provider metadata must fail closed."""
import unittest
from check_metadata import BUTTON, compare


def pair(key, native, replacement, geometry=(16, 32), output=(64, 128)):
    return dict(id=key, original=list(geometry), sourceMetadata=native, metadata64=replacement,
                metadata128=replacement, errors=[], **{'64': list(output), '128': [2 * d for d in output]})


class MetadataTests(unittest.TestCase):
    def test_order_and_duration(self):
        stock = {'animation': {'frametime': 2}}
        self.assertEqual(compare(pair('demo:item/charm', stock, stock)), {'original'})
        for settings in ({'frametime': 3}, {'frames': [1, 0], 'frametime': 2}, {'interpolate': True}):
            with self.assertRaises(ValueError):
                compare(pair('demo:item/charm', stock, {'animation': settings}))

    def test_animation_repairs(self):
        stock = {'animation': {'frames': list(range(9)), 'frametime': 6}}
        fixed = {'animation': {'frames': list(range(8)), 'frametime': 6}}
        row = pair('dashpanels:block/nostromo', stock, fixed, (64, 512), (64, 512))
        self.assertEqual(compare(row), {'out-of-bounds'})
        row['id'] = 'demo:block/other'
        with self.assertRaises(ValueError):
            compare(row)

    def test_strict_exceptions(self):
        key = 'demo:gui/sprites/start'
        self.assertIn('new-button', compare(pair(key, {}, BUTTON)))
        for native, replacement in [({'ctm': {}}, BUTTON), ({'fusion': {}}, {}), ({}, {'gui': {}})]:
            with self.assertRaises(ValueError):
                compare(pair(key, native, replacement))
        row = pair(key, {}, BUTTON)
        row['metadata128'] = {}
        with self.assertRaises(ValueError):
            compare(row)
