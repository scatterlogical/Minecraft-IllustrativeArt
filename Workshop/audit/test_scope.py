"""Check omissions, exceptions, standalone isolation and combined path parity."""
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from zipfile import ZipFile

from check_scope import classify, packaged


class ScopeTests(unittest.TestCase):
    def test_source_partitions(self):
        actual = list(classify({'a:x', 'a:y'}, {'b:z'}, {'a:x', 'b:z'}, {'a:y': 'palette', 'c:t': 'logo'}))
        self.assertEqual([r[1:3] for r in actual], [
            ('active', 'illustrated'), ('active', 'native'), ('legacy', 'illustrated'), ('outside-pool', 'native')])

    def test_no_unknowns_or_conflicts(self):
        for draw, keep in [(set(), {}), ({'a:x', 'b:y'}, {}), ({'a:x'}, {'a:x': 'mask'})]:
            with self.assertRaises(ValueError):
                list(classify({'a:x'}, set(), draw, keep))

    def test_isolation_and_parity(self):
        with TemporaryDirectory() as directory:
            release = Path(directory)
            folder = release / '64x'
            folder.mkdir()
            with ZipFile(folder / 'Illustrated-a-64x.zip', 'w') as archive:
                archive.writestr('assets/a/textures/item/example.png', b'data')
            with ZipFile(release / 'Illustrated-All-64x.zip', 'w') as archive:
                archive.writestr('assets/a/textures/item/other.png', b'data')
            with self.assertRaisesRegex(ValueError, 'coverage diverged'):
                packaged(release, 64)
            with ZipFile(release / 'Illustrated-All-64x.zip', 'w') as archive:
                archive.writestr('assets/a/textures/item/example.png', b'data')
            self.assertEqual({'a:item/example'}, packaged(release, 64))
            with ZipFile(folder / 'Illustrated-a-64x.zip', 'a') as archive:
                archive.writestr('assets/b/textures/item/wrong.png', b'data')
            with self.assertRaisesRegex(ValueError, 'Unexpected namespace'):
                packaged(release, 64)
