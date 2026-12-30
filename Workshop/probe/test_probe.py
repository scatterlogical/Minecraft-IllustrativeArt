"""Regression tests for the optional client review tools."""
import tempfile
import unittest
from pathlib import Path
from zipfile import ZipFile

from PIL import Image

from review import review
from run import batches


class ClientProbeTests(unittest.TestCase):
    def test_screen_flags_and_wrong_provider(self):
        with tempfile.TemporaryDirectory() as directory:
            folder = Path(directory)
            probe = folder / 'probe'
            probe.mkdir()
            packs = folder / 'resourcepacks'
            packs.mkdir()
            image = Image.new('RGB', (192, 64), (54, 65, 77))
            image.paste((0, 0, 0), (64, 0, 128, 64))
            image.paste((240, 0, 240), (64, 32, 96, 64))
            image.paste((240, 0, 240), (96, 0, 128, 32))
            image.paste((229, 211, 97), (136, 8, 184, 56))
            image.save(probe / 'page.png')
            (probe / 'index.tsv').write_text(
                'kind\tid\tresult\tpage\tx\ty\n'
                'item\tx:blank\tcustom\tpage.png\t0\t0\n'
                'item\tx:bad\tmissing_model\tpage.png\t64\t0\n'
                'item\tx:good\tquads\tpage.png\t128\t0\n')
            with ZipFile(packs / 'x.zip', 'w') as archive:
                archive.write(probe / 'page.png', 'assets/x/textures/item/good.png')
            (probe / 'resources.tsv').write_text(
                'id\tprovider\twidth\theight\tatlas\n'
                'x:textures/item/good.png\tmod/x\t192\t64\ttrue\n')
            counts = review(folder)
            for key in ['blank', 'checker_candidate', 'item_missing_model', 'provider_error', 'block_atlas']:
                self.assertEqual(counts[key], 1, key)
            self.assertEqual(counts['item'], 3)

    def test_oversize_pack_runs_alone(self):
        with tempfile.TemporaryDirectory() as directory:
            folder = Path(directory)
            for name, size in [('first', 1024), ('second', 32), ('third', 16)]:
                image = Image.new('RGBA', (size, size))
                image.save(folder / 'test.png')
                with ZipFile(folder / f'Illustrated-{name}-64x.zip', 'w') as archive:
                    archive.write(folder / 'test.png', f'assets/{name}/textures/item/a.png')
            groups = batches(folder, 64, 1)
            self.assertEqual([g['targets'] for g in groups], [['first'], ['second', 'third']])


if __name__ == '__main__':
    unittest.main()
