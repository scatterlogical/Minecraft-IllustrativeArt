"""Offline regression tests for Illustrated precedence, optional donors and vanilla overlays."""
from io import BytesIO
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from zipfile import ZipFile

from audit_donors import by_namespace, candidates, coverage, installed, supplements, usable_donor
from merge_scatternauts import DIRECTORY, build, choose_donors
from scatternauts import ATLAS, ICON
from test_scatternauts import SPRITE

NEW = 'assets/example/textures/block/new.png'
MODEL = 'assets/example/models/block/new.json'
STATE = 'assets/example/blockstates/new.json'
VANILLA = 'assets/minecraft/textures/item/diamond.png'
BED = DIRECTORY + 'template_bed.json'
SHIELD = DIRECTORY + 'shield.json'
METADATA = '{"pack":{"pack_format":34}}'


def write(path, items):
    with ZipFile(path, 'w') as archive:
        for key, data in items.items():
            archive.writestr(key, data)


class MergeTest(unittest.TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.folder = self.root / 'resource packs'
        self.folder.mkdir()
        self.target = self.root / 'merged'
        self.output = self.target / 'Scatternauts-64x.zip'
        self.source = self.root / 'Scatternauts-Illustrated-64x.zip'
        self.base = self.folder / 'PureBDcraft 64x MC121.zip'
        self.donor = self.folder / '[64x] Example.zip'
        self.jar = self.root / 'mod.jar'
        sheet = {'sources': [{'type': 'minecraft:single', 'resource': 'aeronautics:item/aviators_goggles'}]}
        self.art = {'pack.mcmeta': METADATA, 'pack.png': SPRITE, ATLAS: json.dumps(sheet), ICON: SPRITE}
        write(self.source, self.art)
        layers = [{'directory': 'pv' + str(value), 'formats': {'min_inclusive': 34, 'max_inclusive': value}}
                  for value in (42, 46)]
        info = {'pack': {'pack_format': 34}, 'overlays': {'entries': layers}}
        self.vanilla = {'pack.mcmeta': json.dumps(info), 'terms of use.txt': 'keep',
                        DIRECTORY + 'generated.json': '{}', VANILLA: b'base', BED: '{}', SHIELD: '{}',
                        'pv42/' + VANILLA: b'first', 'pv46/' + VANILLA: b'last', 'pv42/' + BED: '{"bad":true}'}
        write(self.base, self.vanilla)
        write(self.jar, {ICON: b'stock'})
        self.patch = {'pack.mcmeta': METADATA, NEW: SPRITE, NEW + '.mcmeta': '{"animation":{}}',
                      ICON: b'competitor', MODEL: '{}', STATE: '{}', 'assets/unused/textures/block/old.png': SPRITE}
        write(self.donor, self.patch)

    def merge(self):
        build(self.folder, self.root, self.target, mods=self.jar)

    def test_fusion_companions(self):
        info = json.loads(METADATA)
        info['fusion'] = {'overrides_folder': 'fusion-overrides'}
        override = 'fusion-overrides/' + NEW
        self.art.update({'pack.mcmeta': json.dumps(info), NEW: SPRITE, override: SPRITE,
                         override + '.mcmeta': '{"fusion":{"type":"fusion:connecting"}}'})
        write(self.source, self.art)
        self.merge()
        with ZipFile(self.output) as result:
            self.assertEqual(json.loads(result.read('pack.mcmeta'))['fusion'], info['fusion'])
            self.assertEqual(result.read(override), SPRITE)
            self.assertIn(override + '.mcmeta', result.namelist())

    def test_overlays_and_priority(self):
        loader = self.root / 'config/openloader/packs'
        loader.mkdir(parents=True)
        write(loader / 'Scatternauts-Bed-Icons.zip', {BED: '{"fixed":true}'})
        self.merge()
        with ZipFile(self.output) as result:
            self.assertEqual(result.read(BED), b'{"fixed":true}')
            self.assertNotIn(SHIELD, result.namelist())
            self.assertEqual(result.read(VANILLA), b'last')
            self.assertEqual(result.read('terms of use.txt'), b'keep')
            self.assertEqual(result.read(ICON), SPRITE)
            self.assertEqual(result.read(ATLAS), self.art[ATLAS].encode())
            self.assertFalse(any(key.startswith('pv') for key in result.namelist()))
            self.assertNotIn(NEW, result.namelist())
        first = self.output.read_bytes()
        self.merge()
        self.assertEqual(first, self.output.read_bytes())

    def test_complete_donor_for_unillustrated_embedded_mod(self):
        embedded = BytesIO()
        write(embedded, {NEW: b'stock'})
        write(self.jar, {ICON: b'stock', 'META-INF/jarjar/example.jar': embedded.getvalue()})
        self.merge()
        with ZipFile(self.output) as result:
            for key in (MODEL, STATE, NEW, NEW + '.mcmeta'):
                data = self.patch[key]
                self.assertEqual(result.read(key), data if isinstance(data, bytes) else data.encode())
            self.assertEqual(result.read(ICON), SPRITE)
            self.assertFalse(any('unused' in key for key in result.namelist()))

    def test_incomplete_or_stock_donor_leaves_existing_output_intact(self):
        self.merge()
        previous = self.output.read_bytes()
        for entries in ({NEW: SPRITE}, {NEW: b'original', NEW.replace('new', 'other'): b'original'}):
            write(self.jar, entries)
            with self.assertRaisesRegex(ValueError, 'example'):
                self.merge()
            self.assertEqual(previous, self.output.read_bytes())

    def test_partial_illustrated_is_flagged_even_with_full_donor(self):
        partial = NEW.replace('new', 'other')
        write(self.jar, {NEW: b'native', partial: b'native'})
        write(self.donor, {**self.patch, partial: SPRITE})
        originals = installed(self.jar)
        rows = list(coverage(64, candidates(self.folder, 64), by_namespace(originals), originals, {partial}, set()))
        example, = [row for row in rows if row['namespace'] == 'example']
        self.assertEqual((example['donor_status'], example['use']), ('complete', 'finish'))
        with self.assertRaisesRegex(ValueError, 'example'):
            supplements(rows)

    def test_metadata_and_ambiguous_donors(self):
        write(self.jar, {NEW: b'original', NEW + '.mcmeta': '{}'})
        write(self.donor, {'pack.mcmeta': METADATA, NEW: SPRITE})
        with self.assertRaisesRegex(ValueError, 'example'):
            self.merge()
        write(self.donor, self.patch)
        write(self.folder / '[64x] Competing.zip', self.patch)
        with self.assertRaisesRegex(ValueError, 'example'):
            self.merge()

    def test_native_art_is_protected_and_filters_require_review(self):
        retained = NEW.replace('new', 'palette')
        write(self.jar, {NEW: b'original', retained: b'palette'})
        write(self.donor, {**self.patch, retained: SPRITE})
        originals = installed(self.jar)
        packs = candidates(self.folder, 64)
        rows = list(coverage(64, packs, by_namespace(originals), originals, set(), {retained}))
        with self.assertRaisesRegex(ValueError, 'example'):
            supplements(rows)
        info = {'pack': {'pack_format': 15, 'supported_formats': {'min_inclusive': 15, 'max_inclusive': 34}}}
        self.assertTrue(usable_donor(info))
        self.assertFalse(usable_donor({**info, 'filter': {'block': [{}]}}))
        self.assertFalse(usable_donor({'pack': {'pack_format': 15}}))

    def test_invalid_reference_or_unresolved_model(self):
        with self.assertRaisesRegex(ValueError, 'reference'):
            choose_donors(set(self.art), None, self.folder, 64)
        invalid = {'parent': 'minecraft:item/generated', 'textures': {'layer0': 'example:item/missing'}}
        write(self.source, {**self.art, MODEL: json.dumps(invalid)})
        with self.assertRaisesRegex(ValueError, 'Missing Illustrated texture'):
            self.merge()

    def test_bad_second_size_preserves_previous_pair(self):
        self.merge()
        original = self.output.read_bytes()
        write(self.folder / 'PureBDcraft 128x MC121.zip', {**self.vanilla, '../escape': 'unsafe'})
        write(self.root / 'Scatternauts-Illustrated-128x.zip', self.art)
        with self.assertRaisesRegex(ValueError, 'Unsafe'):
            self.merge()
        self.assertEqual(original, self.output.read_bytes())
        self.assertFalse((self.target / 'Scatternauts-128x.zip').exists())
