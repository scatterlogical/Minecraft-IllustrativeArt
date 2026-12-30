"""Exercise a clean checkout, archive isolation and invalid inputs in a disposable workspace."""
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path


class Pipeline(unittest.TestCase):
    def test_isolation(self):
        with tempfile.TemporaryDirectory(dir=Path(__file__).parents[1]) as workspace:
            root = Path(workspace)
            shutil.copytree(Path(__file__).parent, root / 'Workshop')
            backlog = root / 'Backlog'
            backlog.mkdir()
            names = ['example_a', 'example_b']
            (backlog / 'inventory.csv').write_text('namespace,name,version\nexample_a,A,1\nexample_b,B,2\n')
            for suffix, name in zip('ab', names):
                (backlog / f'wave0{suffix}.json').write_text(json.dumps({name: ['item/test']}))
            for name in names:
                folder = root / 'Packs' / name
                folder.mkdir(parents=True)
                (folder / 'pack.json').write_text(json.dumps(dict(namespace=name)))
                (folder / 'art.cjs').write_text('module.exports=f=>key=>f.gem(f.teal,64,64,2)')
            command = [sys.executable, str(root / 'Workshop' / 'produce.py')]
            subprocess.run(command + ['wave0'], check=True)
            for size in (64, 128):
                out = root / 'out/wave0'
                with zipfile.ZipFile(out / f'Illustrated-wave0-{size}x.zip') as all_files:
                    for name in names:
                        with zipfile.ZipFile(out / 'dist' / f'Illustrated-{name}-{size}x.zip') as archive:
                            key = f'assets/{name}/textures/item/test.png'
                            self.assertEqual(set(archive.namelist()), {'pack.mcmeta', key})
                            self.assertEqual(archive.read(key), all_files.read(key))
            subprocess.run(command + ['wave0a'], check=True)
            with zipfile.ZipFile(root / 'out/wave0a/Illustrated-wave0a-individual.zip') as archive:
                self.assertEqual(len(archive.namelist()), 2)
                self.assertTrue(all('example_a' in entry for entry in archive.namelist()))
            variants = ['item/test', 'item/other']
            (backlog / 'wave0b.json').write_text(json.dumps({name: variants}))
            subprocess.run(command + [name], check=True)
            (folder / 'distinct.json').write_text(json.dumps([variants]))
            repeated = subprocess.run(command + [name], capture_output=True, text=True)
            self.assertNotEqual(repeated.returncode, 0)
            self.assertIn('identical variants', repeated.stdout)
            (folder / 'distinct.json').unlink()
            (folder / 'art.cjs').write_text('module.exports=f=>key=>\'<use href="#missing"/>\'')
            failure = subprocess.run(command + [name], capture_output=True, text=True)
            self.assertNotEqual(failure.returncode, 0)
            self.assertIn('Unresolved SVG reference', failure.stderr)
            (backlog / 'wave1.json').write_text(json.dumps({names[0]: ['item/test']}))
            duplicate = subprocess.run(command + ['wave0', '--audit'], capture_output=True, text=True)
            self.assertNotEqual(duplicate.returncode, 0)
            self.assertIn('Duplicate namespace', duplicate.stderr)


if __name__ == '__main__':
    unittest.main()
