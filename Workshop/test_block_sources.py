"""Prove the isolated builder uses live shared block sources and invalidates old checkpoints."""
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest

from build_all import ROOT, stage_blocks
from checkpoints import fingerprint
from produce import select


class SharedBlocks(unittest.TestCase):
    def test_metalworks(self):
        namespace = 'productivemetalworks'
        with tempfile.TemporaryDirectory(dir=ROOT) as temporary:
            stage = Path(temporary)
            stage_blocks(ROOT, stage)
            self.assertFalse((stage / 'BlockGenerators/out').exists())
            shutil.copytree(ROOT / 'Workshop', stage / 'Workshop', ignore=shutil.ignore_patterns('__pycache__'))
            shutil.copytree(ROOT / 'Packs' / namespace, stage / 'Packs' / namespace)
            shutil.copy2(ROOT / 'package.json', stage)
            jobs, _ = select(namespace)
            (stage / 'selection.json').write_text(json.dumps(jobs))

            def draw():
                subprocess.run(['node', 'Workshop/build.cjs', str(stage)], cwd=stage, check=True)
                folder = stage / 'svg/assets' / namespace / 'textures/block'
                return {path.stem: path.read_bytes() for path in folder.glob('*.svg')}

            baseline = draw()
            checkpoint = fingerprint(stage)
            with (stage / 'BlockGenerators/masonry.cjs').open('a') as source:
                source.write("\nconst original=module.exports;\n")
                source.write("module.exports=params=>original(params)+'<!--dependency-test-->';\n")
            self.assertNotEqual(checkpoint, fingerprint(stage))
            changed = draw()
            expected = {name for name in baseline if name.endswith(('_fire_bricks', '_foundry_capacitor_front'))}
            self.assertEqual(len(expected), 32)
            self.assertEqual({name for name in baseline if baseline[name] != changed[name]}, expected)
            for state in ('on', 'off'):
                self.assertIn(b'clip-path=', baseline['foundry_controller_front_' + state])


if __name__ == '__main__':
    unittest.main()
