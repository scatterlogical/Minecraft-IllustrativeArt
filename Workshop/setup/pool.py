"""Assemble a pinned read-only mod reference pool from a checkout, cache or restored client."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from hashlib import file_digest, sha256
import json
import os
from pathlib import Path
from shutil import copyfile
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit
from urllib.request import urlopen
from zipfile import ZipFile, ZipInfo

LOCK = Path(__file__).with_name('sources.json')
OVERLAY = 'Scatternauts-overlays.jar'
HOSTS = {'cdn.modrinth.com', 'mediafilez.forgecdn.net'}


def matches(path, digest):
    if not path.is_file():
        return False
    with path.open('rb') as stream:
        return file_digest(stream, 'sha256').hexdigest() == digest


def acquire(name, digest, url, roots, temp, offline):
    if Path(name).name != name or not name.endswith('.jar'):
        raise ValueError(name)
    target = temp / name
    for root in roots:
        source = root / name
        if matches(source, digest):
            try:
                os.link(source, target)
            except OSError:
                copyfile(source, target)
            return
    if not url or offline:
        raise FileNotFoundError('Provide the pinned local JAR in a --cache directory: ' + name)
    parsed = urlsplit(url)
    if parsed.scheme != 'https' or parsed.hostname not in HOSTS:
        raise ValueError('Unexpected origin for ' + name)
    for candidate in dict.fromkeys([url, url.replace('%2B', '+'), url.replace('mediafilez.', 'edge.')]):
        try:
            with urlopen(candidate, timeout=60) as response:
                data = response.read()
            if sha256(data).hexdigest() == digest:
                target.write_bytes(data)
                return
        except OSError:
            continue
    raise RuntimeError('Could not retrieve a verified copy of ' + name)


def overlays(lock, roots, caches, target):
    cached = next((root / OVERLAY for root in caches if (root / OVERLAY).is_file()), None)
    with ZipFile(target, 'w') as archive:
        for name, digest in sorted(lock.items()):
            if not name.startswith('assets/') or '..' in name or '\\' in name:
                raise ValueError(name)
            path = next((root / name for root in roots if matches(root / name, digest)), None)
            if path:
                data = path.read_bytes()
            elif cached:
                with ZipFile(cached) as old:
                    data = old.read(name)
            else:
                raise FileNotFoundError('Missing KubeJS resource ' + name)
            if sha256(data).hexdigest() != digest:
                raise ValueError(name)
            archive.writestr(ZipInfo(name, (2026, 12, 30, 0, 0, 0)), data)


def assemble(output, checkout, instance, caches, offline, workers):
    lock = json.loads(LOCK.read_text())
    mods = list(caches)
    assets = []
    if checkout:
        mods.append(checkout / 'pack/vendor/minecraft/mods')
        assets.append(checkout / 'pack/instance/minecraft/kubejs')
    if instance:
        mods.append(instance / 'mods')
        assets.append(instance / 'kubejs')
    if output.exists():
        raise FileExistsError('Choose a new directory for the audit pool')
    output.parent.mkdir(exist_ok=True, parents=True)
    with TemporaryDirectory(dir=output.parent) as stage:
        temp = Path(stage) / 'pool'
        temp.mkdir()
        overlays(lock['overlay'], assets, caches, temp / OVERLAY)
        sources = {**lock['public'], **lock['legacy']}
        sources.update({name: (digest, None) for name, digest in lock['local'].items()})
        with ThreadPoolExecutor(workers) as executor:
            tasks = [executor.submit(acquire, name, digest, url, mods, temp, offline)
                     for name, (digest, url) in sources.items()]
            for task in tasks:
                task.result()
        temp.rename(output)
    print('Verified', len(sources), 'JARs and', len(lock['overlay']), 'overlay resources')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path)
    parser.add_argument('--checkout', type=Path, help='Root of an authorised Scatternauts checkout')
    parser.add_argument('--instance', type=Path, help='Minecraft directory from an existing client')
    parser.add_argument('--cache', type=Path, action='append', default=[])
    parser.add_argument('--offline', action='store_true')
    parser.add_argument('--workers', type=int, default=6)
    args = parser.parse_args()
    assemble(args.output, args.checkout, args.instance, args.cache, args.offline, args.workers)


if __name__ == '__main__':
    main()
