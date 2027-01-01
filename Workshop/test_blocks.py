"""Exercise real production paths with disposable recipes. No game assets required."""
import csv
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parent))
from block_register import atm_scope, recipe_plan, register, stage_blocks
from checkpoints import Checkpoints
from inventory import ROOT

RECIPES = """
const states=['off','on'].map((state,i)=>({
  key:'block/'+state,alpha:'opaque',
  ...(i?{state:{other:'block/off',regions:[[4,1,5,2]]},distinct:['block/off'],maskLike:'block/off'}:{}),
  draw({tile,use}){
    const {rectangle}=use('core');
    return tile('oak')+use('extension/uv').place([[4,1,5,2]],()=>rectangle(0,0,128,128,i?'00ff00':'110000'));
  }
}));
module.exports=[...states,{key:'block/rock',alpha:'opaque',draw:({tile})=>tile('stone')},
  {key:'block/window',alpha:'sheet',layout:'Vertical',borders:true,draw({use,sheet}){
    const rows=use('extension/layouts').atlas({layout:'Vertical',surface:'window'});
    return {...sheet(rows),mcmeta:{fusion:{type:'fusion:connecting',layout:'vertical'}}};
  }}];
"""


class Blocks(unittest.TestCase):
    def setUp(self):
        work = TemporaryDirectory(dir=ROOT)
        self.addCleanup(work.cleanup)
        self.root = Path(work.name)
        stage_blocks(ROOT, self.root)
        shutil.copytree(ROOT / 'Workshop', self.root / 'Workshop', ignore=shutil.ignore_patterns('__pycache__'))
        shutil.copy2(ROOT / 'package.json', self.root)
        self.folder = self.root / 'Packs' / 'example'
        self.folder.mkdir(parents=True)
        (self.folder / 'pack.json').write_text('{"namespace":"example","version":"1"}')
        (self.folder / 'block-recipes.cjs').write_text(RECIPES)
        backlog = self.root / 'Backlog'
        backlog.mkdir()
        (backlog / 'inventory.csv').write_text('namespace,name,version\nexample,Example,1\n')
        (backlog / 'wave0.json').write_text('{"example":["block/on","block/off","block/rock","block/window"]}')

    def run_build(self, success=True):
        result = subprocess.run([sys.executable, 'Workshop/produce.py', 'example', '--standalone-only'],
                                cwd=self.root, text=True, capture_output=True)
        self.assertEqual(result.returncode == 0, success, result.stderr)
        return result.stderr

    def test_archive_and_review(self):
        self.run_build()
        release = self.root / 'release'
        for size in (64, 128):
            folder = release / f'{size}x'
            folder.mkdir(parents=True)
            shutil.copy2(self.root / f'out/example/dist/Illustrated-example-{size}x.zip', folder)
        path = release / 'register.csv'

        def row():
            with patch('block_register.ROOT', self.root):
                register(path, recipe_plan(self.root), release, ['example'])
            with path.open() as stream:
                return next(r for r in csv.DictReader(stream) if r['path'] == 'block/on')

        initial = row()
        self.assertEqual(initial['status'], 'generated')
        self.assertIn('BlockGenerators/extension/uv.cjs', initial['dependencies'])
        self.assertEqual(initial['materials'], 'oak')
        review = {'evidence_id': initial['evidence_id'], 'visual_review': 'fixture', 'playtest': 'fixture'}
        (self.folder / 'block-reviews.json').write_text(json.dumps({'block/on': review}))
        self.assertEqual(row()['status'], 'playtested')
        materials = self.root / 'BlockGenerators/materials.cjs'
        materials.write_text(materials.read_text().replace('745937', 'a05010'))
        self.run_build()
        for size in (64, 128):
            shutil.copy2(self.root / f'out/example/dist/Illustrated-example-{size}x.zip', release / f'{size}x')
        self.assertIn('stale', row()['outstanding'])

    def test_invisible_and_competing(self):
        file = self.folder / 'block-recipes.cjs'
        file.write_text(RECIPES.replace('place([[4,1,5,2]]', 'place([[8,8,9,9]]'))
        self.assertIn('No visible change', self.run_build(False))
        file.write_text(RECIPES)
        (self.folder / 'direct.json').write_text('{"block/on":{}}')
        self.assertIn('competing block recipe', self.run_build(False))

    def test_master_routes(self):
        targets = {'create_enchantment_industry': 'block/affix_augmentor',
                   'sgearmetalworks': 'block/uru_metal_block'}
        for ns, key in targets.items():
            folder = self.root / 'Packs' / ns
            shutil.copytree(ROOT / 'Packs' / ns, folder, ignore=shutil.ignore_patterns('svg', 'png', 'dist'))
            recipe = "module.exports=[{key:'%s',alpha:'opaque',draw:({tile})=>tile('steel')}];"
            if ns == 'sgearmetalworks':
                recipe = '''
module.exports=[{key:'%s',alpha:'opaque',animation:{frametime:2},frameCount:139,draw({tile,use}){
  const {move,rectangle}=use('core');
  const plate=tile('steel');
  const frames=Array.from({length:139},(_,i)=>move(0,128*i,plate+rectangle(i*0.8,20,8,8,'ffffff')));
  return {body:frames.join(''),w:128,h:128*frames.length,mcmeta:{animation:{frametime:2}}};
}}];
'''
            (folder / 'block-recipes.cjs').write_text(recipe % key)
        (self.root / 'Backlog/existing.json').write_text(json.dumps(list(targets)))
        subprocess.run([sys.executable, 'Workshop/build_all.py'], cwd=self.root, check=True)
        release = self.root / 'out/all'
        with (release / 'block-register.csv').open() as stream:
            rows = [r for r in csv.DictReader(stream) if r['status'] == 'generated']
        self.assertEqual(len(rows), 6)
        for ns, key in targets.items():
            self.assertTrue(any(r['namespace'] == ns and r['path'] == key for r in rows))
        for size in (64, 128):
            self.assertTrue((release / f'Illustrated-All-{size}x.zip').is_file())

    def test_nested_resume(self):
        generated = []

        def attempt():
            with TemporaryDirectory(dir=self.root) as directory:
                stage = Path(directory)
                cache = Checkpoints(self.root, stage)
                cache.fresh = False
                for name in ['example', 'unrelated']:
                    def generate():
                        generated.append(name)
                        path = stage / 'release' / '64x' / f'Illustrated-{name}-64x.zip'
                        path.parent.mkdir(parents=True, exist_ok=True)
                        path.write_bytes(b'fixture')
                    cache.run(name, [name], [64], generate)

        attempt()
        attempt()
        with (self.root / 'BlockGenerators/extension/uv.cjs').open('a') as stream:
            stream.write('\n// changed dependency\n')
        attempt()
        self.assertEqual(generated, ['example', 'unrelated', 'example'])

    def test_atm_scope_requires_current_full_inventory(self):
        lock = self.root / 'Workshop/setup/sources.json'
        lock.parent.mkdir(exist_ok=True)
        lock.write_bytes(b'{}')
        keys = ['block/test', 'item/test']
        entry = {'version': '1', 'sizes': [128, 64],
                 'paths': hashlib.sha256('\n'.join(keys).encode()).hexdigest()}
        manifest = {'sources': hashlib.sha256(b'{}').hexdigest(), 'complete': {'example': entry}}
        (self.root / 'Workshop/qa/atm-complete.json').write_text(json.dumps(manifest))
        with patch('block_register.assignments', return_value={'example': ('wave0', keys)}):
            self.assertEqual(atm_scope(self.root), {'example': ({128, 64}, {'block/test'})})
            keys.append('item/missing')
            self.assertEqual(atm_scope(self.root), {})
            keys.pop()
            lock.write_bytes(b'{"updated":true}')
            self.assertEqual(atm_scope(self.root), {})
            lock.write_bytes(b'{}')
            (self.folder / 'pack.json').write_text('{"version":"2"}')
            self.assertEqual(atm_scope(self.root), {})

    def test_contracts(self):
        subprocess.run(['node', 'Workshop/blocks/test.cjs'], cwd=self.root, check=True)


if __name__ == '__main__':
    unittest.main()
