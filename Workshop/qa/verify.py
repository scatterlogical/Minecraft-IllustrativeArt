"""Run the reference static checks on a clean build and a local bootstrap client."""
import argparse
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

WORKSHOP = Path(__file__).resolve().parents[1]
PACKS = WORKSHOP.parent / 'Packs'
sys.path.insert(0, str(WORKSHOP / 'audit'))
from inputs import expand


def run(script, *args):
    subprocess.run([sys.executable, '-B', WORKSHOP / script, *args], check=True)


def verify(client, release, mods, output):
    runtime = client / 'lib/net/neoforged/neoforge/21.1.265/neoforge-21.1.265-universal.jar'
    base = client / 'client.jar'
    compiler = client / 'ecj.jar'
    source = ['--mods', mods, '--client', base, '--release', release]
    output.mkdir(parents=True, exist_ok=False)
    audit = output / 'audit'
    run('audit/audit.py', *source, '--asm', client / 'asm.jar', '--ecj', compiler, '--output', audit, '--strict')
    run('audit/check_metadata.py', audit)
    run('audit/check_faces.py', audit, release)
    run('audit/parents.py', *source, '--runtime', runtime, '--audit', audit)
    run('audit/check_scope.py', mods, release, output / 'scope')
    run('qa/check_release.py', release, audit)
    run('probe/decode.py', client, release, '--ecj', compiler)
    with TemporaryDirectory() as scratch:
        embedded = Path(scratch)
        expand(mods, embedded, embedded)
        run('guiart/test_guiart.py', '--source', mods, embedded)
        for test in ('uvart/check_uv.py', 'skins/check_skins.py'):
            run(test, mods, '--embedded', embedded, '--release', release)
    for script in ('test_item_variants.py', 'guiart/test_crops.py', 'test_cutouts.py'):
        run(script, release)
    run('guiart/test_controls.py', '--build', release)
    run('guiart/test_packaged_gui.py', '--build', release, '--report', output / 'gui-hashes.csv')
    for namespace in ('chipped', 'chisel'):
        jar, = mods.glob(namespace + '-neoforge-*.jar')
        run(PACKS / namespace / 'check_athena.py', jar, release)
    run(PACKS / 'chipped/check_glass.py', release)
    run(PACKS / 'productivetrees/check_leaves.py', release)
    print('Static checks complete. Inspect the audit and run the client plans separately.')


if __name__ == '__main__':
    options = argparse.ArgumentParser(description=__doc__)
    options.add_argument('client', type=Path)
    options.add_argument('output', type=Path, help='New evidence directory')
    options.add_argument('--mods', type=Path, help='Reference pool, defaults to the pool in the bootstrap client')
    options.add_argument('--release', type=Path, default=WORKSHOP.parent / 'out/all')
    args = options.parse_args()
    verify(args.client, args.release, args.mods or args.client / 'pool', args.output)
