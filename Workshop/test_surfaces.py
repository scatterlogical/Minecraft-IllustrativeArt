"""Render all registered entity sheets without access to the normal item and block generators."""
import csv
import json
import shutil
import struct
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from zipfile import ZipFile


class Surfaces(unittest.TestCase):
    def test_registered_sheets(self):
        source = Path(__file__).resolve().parents[1]
        with (source / 'Backlog/surfaces.csv').open(encoding='utf-8') as stream:
            rows = list(csv.DictReader(stream))
        ledger = {(row['namespace'], row['path']): row['layout'] for row in rows}
        self.assertTrue(ledger)
        self.assertEqual(len(rows), len(ledger))
        registered = {}
        jobs = {}
        with tempfile.TemporaryDirectory(dir=source) as workspace:
            root = Path(workspace)
            shutil.copytree(source / 'Workshop', root / 'Workshop')
            backlog = root / 'Backlog'
            backlog.mkdir()
            shutil.copy(source / 'Backlog/inventory.csv', backlog)
            for index in sorted(source.glob('Packs/*/surfaces.json')):
                folder = index.parent
                namespace = folder.name
                recipes = json.loads(index.read_text())
                pack = json.loads((folder / 'pack.json').read_text(encoding='utf-8'))
                for field in ('native', 'review'):
                    self.assertFalse(recipes.keys() & set(pack.get(field, {})), namespace)
                registered.update({(namespace, key): value for key, value in recipes.items()})
                jobs[namespace] = list(recipes)
                target = root / 'Packs' / namespace
                target.mkdir(parents=True)
                for name in ('surfaces.json', 'surfaces.cjs', 'bees.json', 'regions.json'):
                    if (folder / name).exists():
                        shutil.copy(folder / name, target)
                (target / 'pack.json').write_text('{}')
                (target / 'art.cjs').write_text('module.exports=()=>key=>{throw Error(key)}')
                distinct = folder / 'distinct.json'
                if distinct.exists():
                    groups = [group for group in json.loads(distinct.read_text()) if set(group) <= recipes.keys()]
                    (target / distinct.name).write_text(json.dumps(groups))
            self.assertEqual(registered, ledger)
            (backlog / 'wave0.json').write_text(json.dumps(jobs))
            subprocess.run([sys.executable, 'Workshop/produce.py', 'wave0'], cwd=root, check=True)
            for size in (64, 128):
                with ZipFile(root / f'out/wave0/Illustrated-wave0-{size}x.zip') as archive:
                    expected = {f'assets/{mod}/textures/{key}.png' for mod, key in ledger}
                    self.assertCountEqual(expected, [name for name in archive.namelist() if name.endswith('.png')])
                    self.assertIsNone(archive.testzip())
                    prefix = 'assets/twilightforest/textures/entity/'
                    boats = [name for name in expected if name.startswith(prefix + 'chest_boat/')]
                    self.assertEqual(len(boats), 8)
                    for name in boats:
                        self.assertEqual(struct.unpack('>II', archive.read(name)[16:24]), (128, 128))
                        plain = name.replace('/chest_boat/', '/boat/')
                        self.assertEqual(struct.unpack('>II', archive.read(plain)[16:24]), (size, size // 2))
