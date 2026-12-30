"""Small model and nested-provider fixtures for parents.py."""

from io import BytesIO
import json
from pathlib import Path
import tempfile
import unittest
from zipfile import ZipFile

from PIL import Image

from art import inventory
from inputs import expand
from models import inspect_models
from parents import candidate, compare, comparison, records, triage


def archive(files):
    stream = BytesIO()
    with ZipFile(stream, 'w') as jar:
        for name, blob in files.items():
            jar.writestr(name, blob if isinstance(blob, bytes) else json.dumps(blob))
    return stream.getvalue()


def strip(count):
    stream = BytesIO()
    Image.new('RGBA', (4, 4 * count), 'blue').save(stream, format='PNG')
    return stream.getvalue()


class Triage(unittest.TestCase):
    def test_versions(self):
        left = dict(file='a', artifact='test:example', version='1.2', range='[1.0,)')
        right = dict(file='b', artifact='test:example', version='1.10', range='[1.10,)')
        common = dict(settings=None, dimensions=[4, 4], metadata=None)
        first = dict(file='a', origins=[left], png='one', pixels='one', **common)
        second = dict(file='b', origins=[right], png='two', pixels='one', **common)
        entries = [first, second]
        self.assertEqual(compare(entries), 'identical-pixels')
        second['pixels'] = 'two'
        self.assertEqual(compare(entries), 'different-art')
        self.assertIs(candidate(entries), second)
        releases = {'64': [64, 64], '128': [128, 256], 'metadata64': {}, 'metadata128': {}}
        self.assertTrue(comparison('test:x', entries, releases)['requiresReview'])
        right.update(range='[1.0,)')
        self.assertIsNone(candidate(entries))
        right.update(range='[1.10,2)')
        self.assertIsNone(candidate(entries))
        right.update(range='[1.10,)', artifact='test:other')
        self.assertIsNone(candidate(entries))

    def test_audit(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            mods, extract = root / 'mods', root / 'temp'
            mods.mkdir()
            extract.mkdir()
            client = root / 'client.jar'
            client.write_bytes(archive({'assets/minecraft/models/block/base.json': {}}))
            runtime = root / 'runtime.jar'
            runtime.write_bytes(archive({'assets/runtime/models/host.json': {'parent': 'block/base'}}))
            image = 'assets/test/textures/item/tool.png'
            for version in (1, 2):
                name = f'META-INF/jarjar/lib-{version}.jar'
                metadata = {'identifier': {'group': 'example', 'artifact': 'tool'},
                            'version': {'range': f'[{version},)', 'artifactVersion': str(version)}, 'path': name}
                sheet = archive({image: strip(version), image + '.mcmeta': {'animation': {}}})
                files = {'META-INF/jarjar/metadata.json': {'jars': [metadata]}, name: sheet}
                (mods / f'mod-{version}.jar').write_bytes(archive(files))
            models = {'runtime': 'runtime:host', 'absent': 'external:block', 'missing': 'test:missing_parent',
                      'cycle': 'test:cycle', 'invalid': 'test:bad'}
            resources = {'assets/test/models/' + key + '.json':
                         {'parent': value, 'textures': {'foo': 'test:item/tool'}} for key, value in models.items()}
            resources['assets/test/models/bad.json'] = b'{}z'
            (mods / 'test.jar').write_bytes(archive(resources))
            override = {'parent': 'test:absent', 'textures': {'foo': 'test:item/tool'}}
            for size in (64, 128):
                contents = {image: strip(2), image + '.mcmeta': {'animation': {}},
                            'assets/test/models/added.json': override}
                pack = root / f'Illustrated-All-{size}x.zip'
                pack.write_bytes(archive(contents))
            sources = expand(mods, extract, root)
            inventory(sources, root, root)
            inspect_models(sources, client, root, root, {'test:item/tool'})
            result = triage(root, mods, client, root, [runtime], root)
            self.assertEqual(result['parentModels'], {'no-models-in-namespace': 2, 'missing-model': 1,
                                                      'runtime-supplied': 1, 'parent-cycle': 1,
                                                      'invalid-parent-json': 1})
            self.assertEqual(result['modelErrors'], {'trailing-content': 1})
            self.assertEqual(result['releaseOwned'], 1)
            self.assertEqual(result['providerTextures'], {'different-contracts': 1})
            self.assertEqual(result['providerReview'], [])
            row, = records(root / 'provider-evidence.jsonl')
            self.assertTrue(all(row['matchesRelease'].values()))
            pack.write_bytes(archive({}))
            with self.assertRaisesRegex(ValueError, 'fingerprint mismatch'):
                triage(root, mods, client, root, [runtime], root)


if __name__ == '__main__':
    unittest.main()
