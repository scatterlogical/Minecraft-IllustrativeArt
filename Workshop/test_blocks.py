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
from zipfile import ZipFile

sys.path.insert(0, str(Path(__file__).resolve().parent))
from block_register import atm_scope, is_block, recipe_plan, register, stage_blocks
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

    def test_live_render_targets(self):
        from build_all import combine
        from packing import check_render_targets, write_zip
        from produce import pack

        self.run_build(True)
        keys = ['block/large_machine/large_wind_generator/base',
                'block/large_machine/solar_heat_generator/solar_heat_generator']
        live = ['assets/mekmm/render/large_wind_generator.png', 'assets/mekmm/render/solar_heat_generator.png']
        rows = [dict(ns='mekmm', key=key, width=128, height=128) for key in keys]
        job = dict(ns='mekmm', name='Fixture', keys=keys)
        out = self.root / 'out/example'
        for size in (64, 128):
            root = out / 'png' / str(size) / 'assets'
            for key, fixture in zip(keys, ('rock', 'on')):
                path = root / 'mekmm/textures' / (key + '.png')
                path.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(root / 'example/textures/block' / (fixture + '.png'), path)
            pack(out, 'mekmm', rows, [job], size, standalone_only=True)
            archive = out / 'dist' / f'Illustrated-mekmm-{size}x.zip'
            folder = out / f'{size}x'
            folder.mkdir()
            shutil.copy2(archive, folder)
            combine(out, size, ['mekmm'])
            for file in (archive, out / f'Illustrated-All-{size}x.zip'):
                with ZipFile(file) as saved:
                    check_render_targets('mekmm', saved)
                    data = {key: saved.read(key) for key in saved.namelist()}
                    for key, target in zip(keys, live):
                        self.assertEqual(data[target], data['assets/mekmm/textures/' + key + '.png'])
            data[live[1]] = data[live[0]]
            write_zip(folder / archive.name, data)
            with self.assertRaisesRegex(ValueError, 'Different artwork'):
                combine(out, size, ['mekmm'])
            del data[live[1]]
            write_zip(folder / archive.name, data)
            with self.assertRaisesRegex(ValueError, 'Missing binding'):
                combine(out, size, ['mekmm'])

    def test_animation_clip_and_strip_boundaries(self):
        subprocess.run(['node', str(ROOT / 'Workshop/blocks/sheet-test.cjs')], cwd=ROOT, check=True)

    def test_item_sharing_a_placed_sheet(self):
        from produce import shared_item_path
        face = {'texture': '#metal', 'uv': [0, 1, 2, 3]}
        model = {'textures': {'metal': 'example:block/fork'}, 'elements': [{'faces': {'east': face}}]}
        self.assertEqual(shared_item_path('example', 'block/fork', model), 'assets/example/models/item/fork.json')
        for invalid in ('item/fork', 'block/../fork', 'block/other'):
            with self.assertRaises(ValueError):
                shared_item_path('example', invalid, model)
        del face['uv']
        with self.assertRaises(ValueError):
            shared_item_path('example', 'block/fork', model)

    def test_nested_model_paths(self):
        from produce import block_model_path
        key = 'cheese/wedges/cheddar_4'
        self.assertEqual(block_model_path('example', key), 'assets/example/models/block/' + key + '.json')
        for invalid in ('', '/', '/nested', 'trailing/', '../model', 'nested/../model', 'a//b', r'a\b', 'a.json'):
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                block_model_path('example', invalid)

    def test_multipart_scope(self):
        from produce import multipart_path
        state = {'multipart': [{'apply': {'model': 'example:block/storage/meter'}}]}
        path = multipart_path('example', 'block/bay', 'storage', state)
        self.assertEqual(path, 'assets/example/blockstates/storage.json')
        for key, name in [('item/bay', 'storage'), ('block/bay', '../storage'), ('block/bay', 'storage.json')]:
            with self.assertRaises(ValueError):
                multipart_path('example', key, name, state)
        for model in ['other:block/meter', 'example:item/meter', 'example:block/../meter', '']:
            with self.assertRaises(ValueError):
                multipart_path('example', 'block/bay', 'storage', {'multipart': [{'apply': {'model': model}}]})

    def test_placed_model_scope(self):
        self.assertTrue(is_block('model/tile/cable', 'powah'))
        self.assertFalse(is_block('model/tile/cable', 'unrelated'))
        self.assertFalse(is_block('model/item/cable', 'powah'))
        self.assertFalse(is_block('gui/book/images/energy_cable', 'powah'))

    def test_furniture_overlays(self):
        for name in ('electricity_nodes', 'powerable_area', 'unpowerable_area'):
            key = 'misc/' + name
            self.assertTrue(is_block(key, 'refurbished_furniture'))
            self.assertTrue(is_block(key + '.png', 'refurbished_furniture'))
            self.assertFalse(is_block(key, 'unrelated'))
        self.assertFalse(is_block('misc/icon', 'refurbished_furniture'))

    def test_sampler_declarations(self):
        with TemporaryDirectory() as work, patch('block_register.ROOT', Path(work)):
            for i, key in enumerate(['chest', 'model/portal_bases', 'entity/blook', '../invalid', 'model/bad.png']):
                ns = 'sample' + str(i)
                folder = Path(work) / 'Packs' / ns
                folder.mkdir(parents=True)
                (folder / 'placed-textures.json').write_text(json.dumps({key: 'SampleRenderer'}))
                if i > 2:
                    with self.assertRaises(ValueError):
                        is_block(key, ns)
                    continue
                self.assertTrue(is_block(key + '.png', ns))
                self.assertTrue(is_block(key, ns))
                self.assertFalse(is_block('entity/other', ns))
                self.assertFalse(is_block(key, 'other'))

    def test_merrymaking_props(self):
        for name in ('apple', 'berry_string', 'mint_cocoa', 'mug', 'potato_carrots', 'gift_bow',
                     'gift_bow_cyan', 'gift_bow_green', 'gift_bow_magenta', 'gift_bow_white', 'gift_bow_yellow'):
            key = 'item/' + name
            self.assertTrue(is_block(key, 'merrymaking'))
            self.assertTrue(is_block(key + '.png', 'merrymaking'))
            self.assertFalse(is_block(key, 'unrelated'))
        self.assertFalse(is_block('item/gift_bow_pink', 'merrymaking'))

    def test_connected_scope(self):
        for namespace in ('mekanism', 'mekanismgenerators'):
            self.assertTrue(is_block('ctm/panel', namespace))
            self.assertTrue(is_block('block/panel', namespace))
            self.assertFalse(is_block('gui/panel', namespace))
        self.assertFalse(is_block('ctm/panel', 'unrelated'))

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
        expected = {('example', key) for key in ('block/on', 'block/off', 'block/rock', 'block/window')}
        for ns, key in targets.items():
            folder = self.root / 'Packs' / ns
            shutil.copytree(ROOT / 'Packs' / ns, folder, ignore=shutil.ignore_patterns('svg', 'png', 'dist'))
            # These builders skip every contracted block in the non-block pass. Exercise the complete contracts.
            contracts = json.loads((folder / 'block-contracts.json').read_text())
            self.assertIn(key, contracts)
            expected.update((ns, path) for path in contracts)
        (self.root / 'Backlog/existing.json').write_text(json.dumps(list(targets)))
        subprocess.run([sys.executable, 'Workshop/build_all.py'], cwd=self.root, check=True)
        release = self.root / 'out/all'
        with (release / 'block-register.csv').open() as stream:
            rows = [r for r in csv.DictReader(stream) if r['status'] == 'generated']
        self.assertEqual(len(rows), len(expected))
        self.assertEqual({(row['namespace'], row['path']) for row in rows}, expected)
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
