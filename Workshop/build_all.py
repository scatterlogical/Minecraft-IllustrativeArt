"""Rebuild every resource pack in isolation and publish verified standalone and combined ZIPs."""
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from inventory import ROOT, BACKLOG, assignments, record
from packing import encode, write_zip
from produce import select

ATLAS = 'assets/minecraft/atlases/blocks.json'
SIZES = (64, 128)


def execute(folder, *command):
    subprocess.run(command, cwd=folder, check=True)


def legacy(stage, namespace):
    folder = stage / 'Packs' / namespace
    source = ROOT / 'Packs' / namespace
    shutil.copytree(source, folder, ignore=shutil.ignore_patterns(
        'png', 'svg', 'dist', '*.zip', '*.html', '__pycache__', 'checks.json', 'catalog.json'))
    execute(folder, 'node', 'build.cjs')
    execute(folder, 'node', 'render.cjs', '--inkscape')
    if (folder / 'verify.cjs').exists():
        execute(folder, 'node', 'verify.cjs')
    execute(folder, sys.executable, 'package.py')
    for size in SIZES:
        files = list(folder.rglob(f'*-{size}x.zip'))
        if len(files) != 1:
            raise ValueError(f'Expected one {size}x archive for {namespace}')
        collect(stage, namespace, size, files[0])
    shutil.rmtree(folder)


def collect(stage, namespace, size, source):
    target = stage / 'release' / f'{size}x' / f'Illustrated-{namespace}-{size}x.zip'
    if target.exists():
        raise ValueError('Duplicate output ' + namespace)
    target.parent.mkdir(exist_ok=True, parents=True)
    shutil.copyfile(source, target)


def combine(release, size, namespaces):
    files, sources, summary = {}, [], []
    for ns in sorted(namespaces):
        folder = release / f'{size}x'
        with ZipFile(folder / f'Illustrated-{ns}-{size}x.zip') as archive:
            if json.loads(archive.read('pack.mcmeta'))['pack']['pack_format'] != 34:
                raise ValueError('Wrong pack format for ' + ns)
            count = 0
            for entry in archive.infolist():
                key = entry.filename
                if key in ('pack.mcmeta', 'pack.png'):
                    continue
                data = archive.read(entry)
                if key == ATLAS:
                    sources.extend(json.loads(data)['sources'])
                    continue
                if not key.startswith(f'assets/{ns}/') or key in files:
                    raise ValueError('Unexpected or duplicate path ' + key)
                files[key] = data
                count += key.endswith('.png')
            if not count:
                raise ValueError('Empty pack ' + ns)
            summary.append([ns, size, count])
    if sources:
        files[ATLAS] = encode({'sources': sources})
    label = f'Illustrated | {len(namespaces)} mods | {size}x | MC 1.21.1'
    files['pack.mcmeta'] = encode({'pack': {'description': label, 'pack_format': 34}})
    write_zip(release / f'Illustrated-All-{size}x.zip', files)
    return summary


def build(stage):
    legacy_names = set(json.loads((BACKLOG / 'existing.json').read_text()))
    assigned = assignments()
    known = {p.parent.name for p in (ROOT / 'Packs').glob('*/pack.json')}
    if known != legacy_names | assigned.keys() or legacy_names & assigned.keys():
        raise ValueError('Check pack folders against Backlog manifests')
    ignore = shutil.ignore_patterns('__pycache__', '*.png', '*.svg')
    shutil.copytree(ROOT / 'Workshop', stage / 'Workshop', ignore=ignore)
    shutil.copytree(BACKLOG, stage / 'Backlog')
    for ns in sorted(legacy_names):
        print('Building', ns, flush=True)
        legacy(stage, ns)
    built = set(legacy_names)
    for batch in sorted({name for name, keys in assigned.values()}):
        jobs, _ = select(batch)
        if not jobs:
            continue
        for job in jobs:
            ns = job['ns']
            shutil.copytree(ROOT / 'Packs' / ns, stage / 'Packs' / ns)
        execute(stage, sys.executable, 'Workshop/produce.py', batch)
        output = stage / 'out' / batch
        for job in jobs:
            ns = job['ns']
            for size in SIZES:
                collect(stage, ns, size, output / 'dist' / f'Illustrated-{ns}-{size}x.zip')
            built.add(ns)
        shutil.rmtree(output)
    release = stage / 'release'
    report = [['namespace', 'resolution', 'textures']]
    for size in SIZES:
        report.extend(combine(release, size, built))
    record(release / 'packs.csv', report)
    print(f'Verified {len(built)} packs at both sizes. Skipped {len(known - built)} folders without artwork.')


def main():
    if sys.version_info < (3, 10) or not __debug__:
        raise RuntimeError('Use Python 3.10+ with assertions enabled')
    execute(ROOT, 'node', '-e', "require('sharp')")
    execute(ROOT, 'inkscape', '--version')
    output = ROOT / 'out'
    output.mkdir(exist_ok=True)
    target = output / 'all'
    with TemporaryDirectory(dir=output) as temp:
        stage = Path(temp)
        build(stage)
        mods = os.environ.get("ILLUSTRATED_MODS")
        if mods:
            args = [sys.executable, "Workshop/audit/audit.py", "--release", str(stage / "release"),
                    "--mods", str(Path(mods).resolve())]
            for key in ("client", "asm", "ecj"):
                value = os.environ.get("ILLUSTRATED_" + key.upper())
                if value:
                    args.extend(["--" + key, str(Path(value).resolve())])
            execute(ROOT, *args)
        backup = stage / 'previous'
        if target.exists():
            target.rename(backup)
        try:
            (stage / 'release').rename(target)
        except BaseException:
            if backup.exists():
                backup.rename(target)
            raise


if __name__ == '__main__':
    main()
