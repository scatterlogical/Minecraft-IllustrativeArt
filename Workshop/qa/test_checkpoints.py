"""Exercise recovery across separate temporary stages without rendering artwork."""
import os
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from checkpoints import Checkpoints


class Recovery(unittest.TestCase):
    def setUp(self):
        self.root = Path(self.enterContext(TemporaryDirectory()))
        (self.root / 'package.json').write_text('{}')
        self.enterContext(patch('checkpoints.subprocess.check_output', return_value=b'test'))
        self.enterContext(patch.dict(os.environ, ILLUSTRATED_FRESH='0'))
        self.rendered = []

    def attempt(self, fail=None):
        with TemporaryDirectory(dir=self.root) as folder:
            stage = Path(folder)
            cache = Checkpoints(self.root, stage)
            for name in ('legacy-test', 'wave4h', 'wave5'):
                def generate():
                    self.rendered.append(name)
                    for size in (64, 128):
                        path = stage / 'release' / f'{size}x' / f'Illustrated-{name}-{size}x.zip'
                        path.parent.mkdir(parents=True, exist_ok=True)
                        path.write_bytes(name.encode())
                        if name == fail:
                            raise RuntimeError('stopped before second size')

                cache.run(name, [name], (64, 128), generate)
                for size in (64, 128):
                    path = stage / 'release' / f'{size}x' / f'Illustrated-{name}-{size}x.zip'
                    self.assertEqual(path.read_bytes(), name.encode())
            cache.complete()

    def interrupt(self):
        with self.assertRaisesRegex(RuntimeError, 'second size'):
            self.attempt('wave5')
        self.rendered.clear()

    def test_resume_then_clean_rebuild(self):
        self.interrupt()
        self.attempt()
        self.assertEqual(self.rendered, ['wave5'])
        self.rendered.clear()
        self.attempt()
        self.assertEqual(self.rendered, ['legacy-test', 'wave4h', 'wave5'])

    def test_corruption(self):
        self.interrupt()
        next(self.root.glob('out/.resume/*/wave4h.zip')).write_bytes(b'broken')
        self.attempt()
        self.assertEqual(self.rendered, ['wave4h', 'wave5'])

    def test_source_changed(self):
        self.interrupt()
        (self.root / 'Packs').mkdir()
        (self.root / 'Packs/art.cjs').write_text('changed')
        self.attempt()
        self.assertEqual(self.rendered, ['legacy-test', 'wave4h', 'wave5'])

    def test_force_fresh(self):
        self.interrupt()
        with patch.dict(os.environ, ILLUSTRATED_FRESH='1'):
            self.attempt()
        self.assertEqual(self.rendered, ['legacy-test', 'wave4h', 'wave5'])


if __name__ == '__main__':
    unittest.main()
