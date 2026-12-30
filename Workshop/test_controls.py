"""Check GUI routing and nine-slice metadata in both standalone builds."""
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from zipfile import ZipFile


class Controls(unittest.TestCase):
    def test_controls(self):
        with tempfile.TemporaryDirectory(dir=Path(__file__).parents[1]) as workspace:
            root = Path(workspace)
            shutil.copytree(Path(__file__).parent, root / 'Workshop')
            backlog = root / 'Backlog'
            backlog.mkdir()
            (backlog / 'inventory.csv').write_text('namespace,name,version\nexample,Example,1\n')
            folder = root / 'Packs/example'
            folder.mkdir(parents=True)
            (folder / 'pack.json').write_text('{}')
            (folder / 'art.cjs').write_text("module.exports=f=>key=>key==='item/test'&&f.gem(f.teal,64,64,2)")
            controls = {'gui/sprites/panel': 'panel normal', 'gui/sprites/panel_hover': 'panel hot'}
            keys = ['item/test', *controls]
            (backlog / 'wave0.json').write_text(json.dumps({'example': keys}))
            (folder / 'distinct.json').write_text(json.dumps([list(controls)]))
            recipes = folder / 'controls.json'
            recipes.write_text(json.dumps(controls))
            command = [sys.executable, str(root / 'Workshop/produce.py'), 'example']
            subprocess.run(command, check=True)
            for size in (64, 128):
                with ZipFile(root / f'out/example/dist/Illustrated-example-{size}x.zip') as archive:
                    prefix = 'assets/example/textures/'
                    for key in controls:
                        meta = json.loads(archive.read(prefix + key + '.png.mcmeta'))
                        self.assertEqual(meta['gui']['scaling'], dict(type='nine_slice', width=16, height=16, border=3))
                    self.assertIn(prefix + 'item/test.png', archive.namelist())
                    self.assertNotIn(prefix + 'item/test.png.mcmeta', archive.namelist())
            for invalid in ['item/test', 'gui/sprites/stale']:
                recipes.write_text(json.dumps({**controls, invalid: 'panel hot'}))
                failure = subprocess.run(command, capture_output=True, text=True)
                self.assertNotEqual(failure.returncode, 0)
                self.assertIn('Unexpected GUI control example:' + invalid, failure.stderr)


if __name__ == '__main__':
    unittest.main()
