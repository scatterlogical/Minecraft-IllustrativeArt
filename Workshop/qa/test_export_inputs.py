from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import unittest
from zipfile import ZipFile

sys.path.insert(0, str(Path(__file__).resolve().parent))
from scatternauts import verify_master


class MasterValidation(unittest.TestCase):
    def test_changed_and_missing_data(self):
        with TemporaryDirectory() as work:
            release = Path(work)
            (release / '64x').mkdir()
            name = 'assets/example/textures/icon.png'
            with ZipFile(release / '64x/Illustrated-example-64x.zip', 'w') as pack:
                pack.writestr(name, b'original')
            for data in (b'original', b'modified', None):
                path = release / 'master.zip'
                with ZipFile(path, 'w') as master:
                    if data:
                        master.writestr(name, data)
                with ZipFile(path) as master:
                    if data == b'original':
                        verify_master(release, 64, master)
                    else:
                        with self.assertRaises(ValueError):
                            verify_master(release, 64, master)


if __name__ == '__main__':
    unittest.main()
