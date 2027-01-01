"""Reuse verified standalone archives from an interrupted Illustrated source build."""
from hashlib import sha256
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import BadZipFile, ZipFile

from block_register import recipe_plan


def digest(path):
    result = sha256()
    with path.open('rb') as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b''):
            result.update(chunk)
    return result.hexdigest()


def fingerprint(root):
    result = sha256()
    for folder in ('Workshop', 'Backlog', 'Packs'):
        for path in sorted((root / folder).rglob('*')):
            if not path.is_file() or '__pycache__' in path.parts or path.suffix == '.pyc':
                continue
            result.update(path.relative_to(root).as_posix().encode() + b'\0')
            result.update(bytes.fromhex(digest(path)))
    result.update((root / 'package.json').read_bytes())
    result.update(sys.version.encode())
    for command in (['node', '-p', 'JSON.stringify([process.version,require("sharp").versions])'],
                    ['inkscape', '--version']):
        result.update(subprocess.check_output(command, cwd=root))
    return result.hexdigest()


class Checkpoints:
    def __init__(self, root, stage):
        self.stage = stage
        self.plan = recipe_plan(root)
        self.folder = root / 'out' / '.resume' / fingerprint(root)
        self.folder.mkdir(parents=True, exist_ok=True)
        self.fresh = os.environ.get('ILLUSTRATED_FRESH') == '1'

    def run(self, name, namespaces, sizes, generate):
        paths = [f'{size}x/Illustrated-{ns}-{size}x.zip' for ns in sorted(namespaces) for size in sizes]
        dependencies = {ns: {key: row['digest'] for key, row in self.plan[ns].items()}
                        for ns in namespaces if ns in self.plan}
        target = self.folder / (name + '.zip')
        release = self.stage / 'release'
        if not self.fresh and target.is_file():
            try:
                with TemporaryDirectory(dir=self.stage) as work, ZipFile(target) as saved:
                    if saved.namelist() != paths + ['hashes.json']:
                        raise BadZipFile('Unexpected batch contents')
                    hashes = json.loads(saved.read('hashes.json'))
                    if hashes.get('shared_blocks') != dependencies:
                        raise BadZipFile('Shared block inputs changed')
                    for path in paths:
                        output = Path(work) / path
                        output.parent.mkdir(exist_ok=True)
                        with saved.open(path) as source, output.open('wb') as dest:
                            shutil.copyfileobj(source, dest)
                        if hashes[path] != digest(output):
                            raise BadZipFile('Archive hash mismatch')
                    for path in paths:
                        dest = release / path
                        dest.parent.mkdir(parents=True, exist_ok=True)
                        if dest.exists():
                            raise ValueError('Duplicate output ' + path)
                        (Path(work) / path).rename(dest)
                print('Resumed', name, flush=True)
                return
            except (BadZipFile, KeyError, TypeError, json.JSONDecodeError, UnicodeError) as error:
                print('Invalid checkpoint, rebuilding', name, error, flush=True)
        print('Building', name, flush=True)
        generate()
        pending = self.stage / (name + '.pending.zip')
        with ZipFile(pending, 'w') as archive:
            hashes = {'shared_blocks': dependencies}
            for path in paths:
                source = release / path
                hashes[path] = digest(source)
                archive.write(source, path)
            archive.writestr('hashes.json', json.dumps(hashes))
        pending.replace(target)
        print('Checkpoint saved:', name, flush=True)

    def complete(self):
        # Only retire this run's scratch archives after publishing the complete release.
        self.folder.rename(self.stage / 'completed-checkpoints')
