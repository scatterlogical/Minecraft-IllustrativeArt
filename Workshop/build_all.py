"""Rebuild every resource pack in isolation and publish verified standalone and combined ZIPs."""
from hashlib import sha256
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from concurrent.futures import ThreadPoolExecutor
from functools import partial
from build_parallel import schedule, workers
from checkpoints import Checkpoints
from block_register import register, stage_blocks
from inventory import ROOT, BACKLOG, assignments, atm_names, record, verify_atm_sources
from packing import RENDER_TARGETS, check_render_targets, encode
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
    """Stream members and verify hashes without retaining the decoded collection in memory."""
    digests, sources, summary = {}, [], []
    path = release / f'Illustrated-All-{size}x.zip'
    if len(namespaces) != len(set(namespaces)):
        raise ValueError('Duplicate pack name')

    def add(key, data):
        if key in digests or '..' in key.split('/') or chr(92) in key or key.startswith('/'):
            raise ValueError('Unsafe or duplicate path ' + key)
        digests[key] = sha256(data).digest()
        member = ZipInfo(key, (2026, 12, 30, 0, 0, 0))
        member.create_system = 3  # Keep the locked ZIP header identical on Windows and Linux.
        combined.writestr(member, data, compress_type=ZIP_DEFLATED)

    with ZipFile(path, 'w') as combined:
        for ns in sorted(namespaces):
            folder = release / f'{size}x'
            with ZipFile(folder / f'Illustrated-{ns}-{size}x.zip') as archive:
                if len(set(archive.namelist())) != len(archive.namelist()):
                    raise ValueError('Duplicate entry for ' + ns)
                if json.loads(archive.read('pack.mcmeta'))['pack']['pack_format'] != 34:
                    raise ValueError('Wrong pack format for ' + ns)
                check_render_targets(ns, archive)
                count = 0
                for key in sorted(archive.namelist()):
                    if key in ('pack.mcmeta', 'pack.png'):
                        continue
                    if key == ATLAS:
                        sources.extend(json.loads(archive.read(key))['sources'])
                        continue
                    base = key.removeprefix('fusion-overrides/')
                    if base != key:
                        fusion = json.loads(archive.read('pack.mcmeta')).get('fusion', {})
                        texture = base.removesuffix('.mcmeta')
                        if (fusion.get('overrides_folder') != 'fusion-overrides' or texture not in archive.NameToInfo
                                or not texture.startswith(f'assets/{ns}/textures/block/')
                                or not texture.endswith('.png')
                                or 'fusion-overrides/' + texture not in archive.NameToInfo
                                or 'fusion-overrides/' + texture + '.mcmeta' not in archive.NameToInfo):
                            raise ValueError('Invalid Fusion override ' + key)
                    if not base.startswith(f'assets/{ns}/') and key not in RENDER_TARGETS.get(ns, {}).values():
                        raise ValueError('Unexpected path ' + key)
                    add(key, archive.read(key))
                    count += key.endswith('.png')
                if not count:
                    raise ValueError('Empty pack ' + ns)
                summary.append([ns, size, count])
        if sources:
            add(ATLAS, encode({'sources': sources}))
        label = f'Illustrated | {len(namespaces)} mods | {size}x | MC 1.21.1'
        metadata = {'pack': {'description': label, 'pack_format': 34}}
        if any(name.startswith('fusion-overrides/') for name in digests):
            metadata['fusion'] = {'overrides_folder': 'fusion-overrides'}
        add('pack.mcmeta', encode(metadata))
    with ZipFile(path) as archive:
        if archive.namelist() != list(digests):
            raise ValueError('Combined path mismatch')
        for key, digest in digests.items():
            if sha256(archive.read(key)).digest() != digest:
                raise ValueError('Combined bytes mismatch for ' + key)
    return summary


def wave(stage, batch, jobs):
    for job in jobs:
        ns = job['ns']
        shutil.copytree(ROOT / 'Packs' / ns, stage / 'Packs' / ns)
    execute(stage, sys.executable, 'Workshop/produce.py', batch, '--standalone-only')
    output = stage / 'out' / batch
    for job in jobs:
        ns = job['ns']
        for size in SIZES:
            collect(stage, ns, size, output / 'dist' / f'Illustrated-{ns}-{size}x.zip')
    shutil.rmtree(output)


def release_scopes(release, built):
    # Checkpoints hold complete pairs for render QA. Only publish the active profiles.
    result = {}
    for size in SIZES:
        omit = built & atm_names(size)
        result[size] = built - omit
        for ns in omit:
            (release / f'{size}x/Illustrated-{ns}-{size}x.zip').unlink()
    return result


def build(stage, checkpoints):
    verify_atm_sources()
    legacy_names = set(json.loads((BACKLOG / 'existing.json').read_text()))
    assigned = assignments()
    known = {p.parent.name for p in (ROOT / 'Packs').glob('*/pack.json')}
    if known != legacy_names | assigned.keys() or legacy_names & assigned.keys():
        raise ValueError('Check pack folders against Backlog manifests')
    ignore = shutil.ignore_patterns('__pycache__', '*.png', '*.svg')
    shutil.copytree(ROOT / 'Workshop', stage / 'Workshop', ignore=ignore)
    stage_blocks(ROOT, stage)
    shutil.copytree(BACKLOG, stage / 'Backlog')
    limit, renderers = workers()
    os.environ['ILLUSTRATED_RENDERERS'] = str(renderers)
    print(f'{limit} concurrent batches, up to {renderers} Inkscape workers per wave', flush=True)
    tasks = []
    for ns in sorted(legacy_names):
        label = 'legacy-' + ns
        tasks.append((label, partial(checkpoints.run, label, [ns], SIZES, partial(legacy, stage, ns))))
    built = set(legacy_names)
    for batch in sorted({name for name, keys in assigned.values()}):
        jobs, _ = select(batch)
        if not jobs:
            continue
        namespaces = [job['ns'] for job in jobs]
        if built.intersection(namespaces):
            raise ValueError('Overlapping batches: ' + batch)
        tasks.append((batch, partial(checkpoints.run, batch, namespaces, SIZES, partial(wave, stage, batch, jobs))))
        built.update(namespaces)
    schedule(tasks, limit)
    release = stage / 'release'
    scopes = release_scopes(release, built)
    report = [['namespace', 'resolution', 'textures']]
    with ThreadPoolExecutor(max_workers=min(2, limit)) as pool:
        for rows in pool.map(lambda size: combine(release, size, scopes[size]), SIZES):
            report.extend(rows)
    record(release / 'packs.csv', report)
    mods = os.environ.get('ILLUSTRATED_MODS')
    register(release / 'block-register.csv', checkpoints.plan, release, built, Path(mods) if mods else None)
    print(f'Verified {len(scopes[64])} Lite and {len(scopes[128])} Full packs. '
          f'Skipped {len(known - built)} folders without artwork.')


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
        checkpoints = Checkpoints(ROOT, stage)
        build(stage, checkpoints)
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
        checkpoints.complete()


if __name__ == '__main__':
    main()
