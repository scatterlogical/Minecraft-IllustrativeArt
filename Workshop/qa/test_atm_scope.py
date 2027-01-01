"""Offline scope regression checks for the two ATM profiles."""
from hashlib import sha256
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch
from zipfile import ZipFile

from merge_scatternauts import choose_donors
from scatternauts import ICON, ROOT, build
from inventory import assignments, atm_names, atm_textures, verify_atm_sources
from build_all import combine, release_scopes


class ProfileTests(unittest.TestCase):
    def test_complete_atm_namespaces_archived(self):
        verify_atm_sources()
        archived = {p.parent.name for p in (ROOT / 'Deferred/ATM').glob('*/pack.json')}
        self.assertEqual(archived, atm_names(64))
        self.assertEqual(len(archived), 16)
        self.assertFalse(archived & assignments().keys())
        self.assertFalse(archived & {p.name for p in (ROOT / 'Packs').iterdir()})
        self.assertEqual(atm_names(128) - archived, {'xnet', 'ae2wtlib', 'akashictome'})
        self.assertEqual([sum(map(len, atm_textures(s).values())) for s in (64, 128)], [488, 557])

    def test_master_and_export_preserve_lite_only(self):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            built = {'aeronautics', 'xnet'}
            xnet = 'assets/xnet/textures/block/antenna.png'
            for size in (64, 128):
                folder = root / f'{size}x'
                folder.mkdir()
                for ns, key in [('aeronautics', ICON), ('xnet', xnet)]:
                    with ZipFile(folder / f'Illustrated-{ns}-{size}x.zip', 'w') as pack:
                        pack.writestr('pack.mcmeta', '{"pack":{"pack_format":34}}')
                        pack.writestr(key, b'example')
            selected = release_scopes(root, built)
            self.assertEqual(selected, {64: built, 128: {'aeronautics'}})
            for size in (64, 128):
                combine(root, size, selected[size])
            build(root, root / 'output')
            for size in (64, 128):
                with ZipFile(root / 'output' / f'Scatternauts-Illustrated-{size}x.zip') as pack:
                    self.assertEqual(xnet in pack.namelist(), size == 64)

    def test_default_merge_requires_matching_donor(self):
        key = 'assets/example/textures/item/object.png'
        paths = {ICON, 'pack.mcmeta'}
        digest = sha256('\n'.join(sorted(paths | {key})).encode()).hexdigest()
        with TemporaryDirectory() as directory:
            folder = Path(directory)
            with ZipFile(folder / 'example.zip', 'w') as pack:
                pack.writestr('pack.mcmeta', '{"pack":{"pack_format":34}}')
                pack.writestr(key, b'test')
                data = {key: [4, f'{pack.getinfo(key).CRC:08x}']}
            members = sha256(json.dumps(data, sort_keys=True).encode()).hexdigest()
            spec = {'packs': {'128': 'example.zip'}, 'complete': {'example': {'members': {'128': members}}}}
            with patch('merge_scatternauts.atm_manifest', return_value=spec), \
                    patch('merge_scatternauts.atm_textures', return_value={'example': {key}}), \
                    patch('merge_scatternauts.REFERENCE_PATHS', digest):
                self.assertEqual(choose_donors(paths, None, folder, 128), {'example': 'example.zip'})
                spec['complete']['example']['members']['128'] = 'changed'
                with self.assertRaisesRegex(ValueError, 'Changed ATM'):
                    choose_donors(paths, None, folder, 128)
