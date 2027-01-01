"""Offline tests for the Scatternauts exporter. Run with unittest discovery in Workshop/qa."""
from base64 import b64decode
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from zipfile import ZipFile

from scatternauts import ATLAS, ICON, SIZES, build, scope

SPRITE = b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=')
OLD = 'assets/jei/textures/gui/sprites/brewing_stand_background.png'
NEW = OLD.replace('background.', 'background_v2.')
MODEL = 'assets/aeronautics/models/item/aviators_goggles.json'
PIPE = 'assets/pipez/textures/block/item_pipe.png'


class DistributionTest(unittest.TestCase):
    def setUp(self):
        folder = TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.source = Path(folder.name)
        self.output = self.source / 'output with spaces'
        self.paths = [self.output / f'Scatternauts-Illustrated-{size}x.zip' for size in SIZES]
        for size in SIZES:
            with ZipFile(self.master(size), 'w') as archive:
                archive.writestr('pack.mcmeta', '{"pack":{"pack_format":34,"description":"test"}}')
                archive.writestr(ATLAS, '{"sources":[]}')
                archive.writestr(MODEL, '{}')
                for key in (ICON, OLD, NEW, PIPE, 'assets/parcool/textures/indicator.png'):
                    archive.writestr(key, SPRITE)
                for key in (NEW, PIPE):
                    archive.writestr(key + '.mcmeta', '{"animation":{}}')

            self.sync_standalone(size)

    def sync_standalone(self, size):
        folder = self.source / f'{size}x'
        folder.mkdir(exist_ok=True)
        (folder / f'Illustrated-fixture-{size}x.zip').write_bytes(self.master(size).read_bytes())

    def test_fusion_tracks_base_selection(self):
        for size in SIZES:
            with ZipFile(self.master(size)) as archive:
                entries = {name: archive.read(name) for name in archive.namelist()}
            metadata = json.loads(entries['pack.mcmeta'])
            metadata['fusion'] = {'overrides_folder': 'fusion-overrides'}
            entries['pack.mcmeta'] = json.dumps(metadata)
            for name in (PIPE, NEW):
                entries['fusion-overrides/' + name] = SPRITE
                entries['fusion-overrides/' + name + '.mcmeta'] = '{"fusion":{"type":"fusion:connecting"}}'
            with ZipFile(self.master(size), 'w') as archive:
                for name, value in entries.items():
                    archive.writestr(name, value)
            self.sync_standalone(size)
        build(self.source, self.output)
        for path in self.paths:
            with ZipFile(path) as archive:
                self.assertEqual(json.loads(archive.read('pack.mcmeta'))['fusion'], metadata['fusion'])
                self.assertIn('fusion-overrides/' + NEW + '.mcmeta', archive.namelist())
                self.assertNotIn('fusion-overrides/' + PIPE, archive.namelist())

    def master(self, size):
        return self.source / f'Illustrated-All-{size}x.zip'

    def test_pack_layout_and_repeatable_rebuild(self):
        build(self.source, self.output)
        originals = [p.read_bytes() for p in self.paths]
        build(self.source, self.output)
        self.assertEqual(originals, [p.read_bytes() for p in self.paths])
        for size, path in zip(SIZES, self.paths):
            with ZipFile(path) as pack:
                keys = {'pack.mcmeta', 'pack.png', ICON, NEW, NEW + '.mcmeta', MODEL, ATLAS}
                self.assertEqual(set(pack.namelist()), keys)
                self.assertEqual(pack.read('pack.png'), SPRITE)
                self.assertEqual(pack.read(ATLAS), b'{"sources":[]}')
                info = json.loads(pack.read('pack.mcmeta'))['pack']
                self.assertEqual(info['pack_format'], 34)
                self.assertIn(str(size) + 'x', info['description'])

    def test_invalid_high_resolution_preserves_previous_pair(self):
        build(self.source, self.output)
        originals = [p.read_bytes() for p in self.paths]
        with ZipFile(self.master(128), 'a') as pack:
            pack.writestr('assets/jei/textures/extra.png', SPRITE)
        self.sync_standalone(128)
        with self.assertRaisesRegex(ValueError, 'Scope'):
            build(self.source, self.output)
        self.assertEqual(originals, [p.read_bytes() for p in self.paths])

    def test_orphaned_animation(self):
        with ZipFile(self.master(64), 'a') as pack:
            pack.writestr(NEW + '.missing.png.mcmeta', '{}')
        self.sync_standalone(64)
        with self.assertRaisesRegex(ValueError, 'Orphaned'):
            build(self.source, self.output)

    def test_explicit_pool_changes(self):
        table = self.source / 'scope.csv'
        table.write_text('id,source,disposition\n'
                         'aeronautics:item/aviators_goggles,active,illustrated\n'
                         'jei:gui/sprites/brewing_stand_background,legacy,illustrated\n'
                         'jei:gui/sprites/brewing_stand_background_v2,active,illustrated\n'
                         'pipez:block/item_pipe,active,illustrated\n'
                         'parcool:indicator,legacy,illustrated\n'
                         'jei:logo,active,native\n', encoding='ascii')
        build(self.source, self.output, table)
        for path in self.paths:
            with ZipFile(path) as pack:
                self.assertIn(PIPE + '.mcmeta', pack.namelist())
        with table.open('a', encoding='ascii') as stream:
            stream.write('pipez:block/item_pipe,legacy,illustrated\n')
        with self.assertRaisesRegex(ValueError, 'Duplicate'):
            scope(table)


if __name__ == '__main__':
    unittest.main()
