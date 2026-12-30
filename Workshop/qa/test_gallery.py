"""Offline screenshot integrity checks for the release gallery."""
from base64 import b64decode
from hashlib import sha256
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from types import SimpleNamespace
import unittest

import gallery

PNG = b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=')


class GalleryTest(unittest.TestCase):
    def setUp(self):
        folder = TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        self.gui = [self.root / name for name in gallery.SIZES[1:]]
        self.report = dict(group='test', subjects=['abc:<id>'], page=0, sample=0,
                           digests=dict.fromkeys(gallery.SIZES, sha256(PNG).hexdigest()),
                           images=dict.fromkeys(gallery.SIZES, 'scene.png'))
        (self.root / 'scene.png').write_bytes(PNG)
        (self.root / 'frames.json').write_text(json.dumps([self.report]), encoding='utf8')
        for folder in self.gui:
            output = folder / 'probe'
            output.mkdir(parents=True)
            (output / 'gui-0.png').write_bytes(PNG)
            (output / 'gui-review.tsv').write_text(
                'id\tvariant\tstatus\tpage\tx\ty\twidth\theight\nabc\tfull\tok\tgui-0.png\t2\t2\t1\t1\n',
                encoding='utf8')
        self.args = SimpleNamespace(reports=[self.root], items=None, gui=self.gui, output=self.root / 'gallery.html')

    def test_embedded_samples(self):
        gallery.build(self.args)
        markup = self.args.output.read_text(encoding='utf8')
        self.assertIn('abc:&lt;id&gt;', markup)
        self.assertEqual(5, markup.count('data:image/png;base64,'))
        self.assertNotIn(str(self.root), markup)

    def test_corrupt_scene(self):
        (self.root / 'scene.png').write_bytes(PNG + b'x')
        with self.assertRaisesRegex(ValueError, 'Changed client capture'):
            list(gallery.worlds(self.args.reports))

    def test_different_crops(self):
        path = self.gui[1] / 'probe/gui-review.tsv'
        path.write_text(path.read_text(encoding='utf8').replace('full', 'slice'), encoding='utf8')
        with self.assertRaisesRegex(ValueError, 'Unmatched GUI draws'):
            list(gallery.menus(self.gui))

    def test_incomplete_stacks(self):
        self.args.items = self.root / 'items.png'
        (self.root / 'cells.tsv').write_text('item\tcondition\nabc\tstock\n', encoding='utf8')
        with self.assertRaisesRegex(ValueError, 'Incomplete inventory comparison'):
            list(gallery.pages(self.args))


if __name__ == '__main__':
    unittest.main()
