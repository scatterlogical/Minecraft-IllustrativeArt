"""Build just the metadata-sensitive assets and inspect the resulting standalone ZIPs."""
import json
import shutil
import struct
import subprocess
import sys
import tempfile
import unittest
from collections import Counter
from pathlib import Path
from zipfile import ZipFile


class TextureBehaviour(unittest.TestCase):
    def test_layouts(self):
        source = Path(__file__).resolve().parents[1]
        with tempfile.TemporaryDirectory(dir=source) as workspace:
            root = Path(workspace)
            shutil.copytree(source / 'Workshop', root / 'Workshop')
            shutil.copytree(source / 'BlockGenerators', root / 'BlockGenerators')
            backlog = root / 'Backlog'
            backlog.mkdir()
            shutil.copy(source / 'Backlog/inventory.csv', backlog)
            jobs = {}
            for index in sorted(source.glob('Packs/*/behaviour.json')):
                folder = index.parent
                target = root / 'Packs' / folder.name
                target.mkdir(parents=True)
                rules = json.loads(index.read_text())
                if not rules:
                    continue
                jobs[folder.name] = rules
                for path in folder.iterdir():
                    if path.name == 'block-recipes.cjs':
                        # Load the real module against its full registered inventory before slicing the fixture.
                        module = json.dumps(str(path.resolve()))
                        wrapper = f'const entries=require({module});\n'
                        wrapper += "const rules=require('./behaviour.json');\n"
                        wrapper += 'module.exports=entries.filter(e=>Object.hasOwn(rules,e.key));\n'
                        if any(k.startswith(('block/', 'blocks/')) for k in rules):
                            (target / path.name).write_text(wrapper)
                        continue
                    if path.name == 'placed-textures.json':
                        continue
                    if path.suffix not in ('.cjs', '.json') or path.name in ('checks.json', 'catalog.json'):
                        continue
                    if path.name in ('controls.json', 'particles.json', 'surfaces.json',
                                      'direct.json', 'skins.json', 'panels.json', 'playback.json',
                                      'details.json', 'guiart.json', 'uvart.json', 'alignment.json', 'accents.json'):
                        lookup = json.loads(path.read_text())
                        filtered = {key: value for key, value in lookup.items() if key in rules}
                        (target / path.name).write_text(json.dumps(filtered))
                    elif path.name not in ('pack.json', 'distinct.json'):
                        shutil.copy(path, target)
                (target / 'pack.json').write_text('{}')
            (backlog / 'wave0.json').write_text(json.dumps({ns: sorted(rules) for ns, rules in jobs.items()}))
            subprocess.run([sys.executable, 'Workshop/produce.py', 'wave0'], cwd=root, check=True)
            for size in (64, 128):
                tally = Counter()
                for ns, keys in jobs.items():
                    prefix = f'assets/{ns}/textures/'
                    with ZipFile(root / f'out/wave0/dist/Illustrated-{ns}-{size}x.zip') as pack:
                        for key in keys:
                            name = prefix + key + '.png'
                            width, height = struct.unpack('>II', pack.read(name)[16:24])
                            if key.endswith('_ctm'):
                                self.assertEqual((width, height), (size*2, size*2))
                                continue
                            meta = json.loads(pack.read(name + '.mcmeta'))
                            rule = keys[key]
                            if isinstance(rule, dict):
                                sections = set(rule.get('metadata', {'gui': None}))
                            elif isinstance(rule, list):
                                sections = {'animation'}
                            else:
                                sections = {'ctm'} if rule in ('CUTOUT', 'SOLID') else {'fusion'}
                            self.assertEqual(set(meta), sections, (ns, key))
                            tally.update(meta.keys())
                            if 'ctm' in meta:
                                self.assertEqual(meta['ctm']['textures'], [ns + ':' + key + '_ctm'])
                                self.assertIn(prefix + key + '_ctm.png', pack.namelist())
                            elif 'fusion' in meta:
                                layout = meta['fusion'].get('layout', 'full')
                                x, y = {'simple': (4, 4), 'full': (8, 6), 'pieced': (5, 1)}[layout]
                                if ns == "crystalix" and layout == "full":
                                    y = 8
                                self.assertEqual((width, height), (x * size, y * size))
                            elif 'animation' in meta:
                                frames = 6 if ns in ('ars_additions', 'supplementaries') else 1
                                if ns == 'crittersandcompanions':
                                    frames = 2 if 'baby' in key else 4
                                self.assertEqual((width, height), (size, frames * size))
                            elif 'gui' in meta:
                                scaling = meta['gui']['scaling']
                                if scaling['type'] == 'nine_slice':
                                    self.assertEqual(width * scaling['height'], height * scaling['width'])
                            elif 'ldlib2' in meta:
                                self.assertEqual(meta['ldlib2']['connection'], ns + ':' + key + '_ctm')
                                self.assertIn(prefix + key + '_ctm.png', pack.namelist())
                            elif 'ldtteam.blockui.cursor' in meta:
                                cursor = meta['ldtteam.blockui.cursor']
                                self.assertEqual((width, height), (2 * cursor['hotspot.x'], 2 * cursor['hotspot.y']))
                # Only behaviour.json entries are selected. The six migrations since d864aba
                # moved 115 Fusion, 33 CTM and 12 animation sidecars out of these fixtures.
                expected = Counter(fusion=78, ctm=1, animation=14, gui=9, ldlib2=2, texture=39)
                expected['ldtteam.blockui.cursor'] = 1
                self.assertEqual(tally, expected)


if __name__ == '__main__':
    unittest.main()
