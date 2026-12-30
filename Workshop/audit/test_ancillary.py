"""Bad ancillary profiles may be ignored on inputs only. Damaged data must fail."""
from io import BytesIO
from struct import pack
from unittest import TestCase

from PIL import Image
from art import source_pixels, pixels


class AncillaryTests(TestCase):
    def test_profile_only(self):
        sample = BytesIO()
        Image.new('RGBA', (16, 32), (32, 51, 66, 221)).save(sample, format='PNG')
        png = sample.getvalue()

        def invalid(name):
            return png[:33] + pack('>I', 4) + name + b'test' + bytes(4) + png[33:]

        flags = set()
        self.assertEqual(source_pixels(invalid(b'iCCP'), flags)[0], (16, 32))
        self.assertEqual(flags, {'source-bad-icc-crc'})
        with self.assertRaises(OSError):
            pixels(invalid(b'iCCP'))
        with self.assertRaises(OSError):
            source_pixels(invalid(b'PLTE'), set())
