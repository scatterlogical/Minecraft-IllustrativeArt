"""Combine PureBDcraft MC121, active Illustrated art and Scatternauts model fixes for personal use."""
import argparse
from hashlib import sha256
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import BadZipFile, ZIP_DEFLATED, ZipFile, ZipInfo

from audit_donors import by_namespace, candidates, coverage, installed, native_paths, supplements, usable_donor
from scatternauts import ATLAS, ICON, ROOT, SIZES, TEXTURE
from inventory import atm_manifest, atm_textures, verify_atm_sources

FIXES = {
    'Scatternauts-Bed-Icons.zip': ('template_bed',),
    'Scatternauts-Shield-client.zip': ('shield', 'shield_blocking'),
}
DIRECTORY = 'assets/minecraft/models/item/'
FORMAT = 34
# Hash of the sorted active ZIP member names, independent of drawing revisions and compression.
REFERENCE_PATHS = '1222a90ef5e34f47e1879cd1b49dc179e0f16e3a0e808a4d545fd5cfd65a4eb1'


def files(archive, donor=False):
    result = set()
    for entry in archive.infolist():
        if entry.is_dir():
            continue
        name = entry.filename
        if name in result or set(name.split('/')) & {'', '.', '..'} or '\\' in name or ':' in name:
            raise ValueError(f'Unsafe or duplicate member in {archive.filename}: {name}')
        result.add(name)
    info = json.loads(archive.read('pack.mcmeta'))
    if donor and not usable_donor(info):
        raise ValueError('Review donor pack format, overlays or filters in ' + str(archive.filename))
    if not donor and info['pack']['pack_format'] != FORMAT:
        raise ValueError(f'Expected pack format {FORMAT} in {archive.filename}')
    return result, info


def vanilla_entries(archive):
    # Resolve the MC 1.21.1 overlays in order before applying higher-priority resources.
    paths, info = files(archive)
    selected = {key: key for key in paths if key.startswith('assets/') or key.endswith('.txt')}
    for overlay in info.get('overlays', {}).get('entries', []):
        formats = overlay['formats']
        if formats['min_inclusive'] <= FORMAT <= formats['max_inclusive']:
            prefix = overlay['directory'] + '/'
            selected.update({key[len(prefix):]: key for key in paths if key.startswith(prefix + 'assets/')})
    if any(not key.startswith('assets/minecraft/') and not key.endswith('.txt') for key in selected):
        raise ValueError('Expected the vanilla PureBDcraft MC121 pack')
    if DIRECTORY + 'generated.json' not in selected:
        raise ValueError('Missing vanilla generated item parent')
    return selected


def fixes(folder):
    # OpenLoader can also load these independently. Never shadow those fixes with the old BDcraft models.
    overrides = {}
    for filename, models in FIXES.items():
        paths = [folder / filename, folder.parent / 'config/openloader/packs' / filename]
        source = next((path for path in paths if path.is_file()), None)
        if source is None:
            print('No', filename, '- leaving models to OpenLoader or Minecraft')
            continue
        with ZipFile(source) as archive:
            for model in models:
                key = DIRECTORY + model + '.json'
                overrides[key] = archive.read(key)
                json.loads(overrides[key])
        print('Using', source)
    return overrides


def validate_art(archive, paths):
    if not {ICON, ATLAS, 'pack.png'} <= paths:
        raise ValueError('Expected a Scatternauts Illustrated pack')
    textures = {path for path in paths if TEXTURE.fullmatch(path)}
    references = set()
    for path in paths:
        base = path.removeprefix('fusion-overrides/')
        if base != path:
            folder = json.loads(archive.read('pack.mcmeta')).get('fusion', {}).get('overrides_folder')
            png = path.removesuffix('.mcmeta')
            if (folder != 'fusion-overrides' or base.removesuffix('.mcmeta') not in textures
                    or png not in paths or png + '.mcmeta' not in paths):
                raise ValueError('Invalid Fusion pair ' + path)
        if base.endswith('.png.mcmeta') and base[:-7] not in textures:
            raise ValueError('Orphaned metadata ' + path)
        if '/models/' in path and path.endswith('.json'):
            model = json.loads(archive.read(path))
            if model.get('parent') != 'minecraft:item/generated':
                raise ValueError('Review new Illustrated parent in ' + path)
            references.update(model['textures'].values())
    for source in json.loads(archive.read(ATLAS))['sources']:
        if source['type'] == 'minecraft:single':
            references.add(source['resource'])
    for key in references:
        if 'assets/' + key.replace(':', '/textures/') + '.png' not in textures:
            raise ValueError('Missing Illustrated texture ' + key)
    return textures


def retained_donors(paths, folder, size):
    # Only pull the audited namespace directories, including their models and metadata, from a local copy.
    verify_atm_sources()
    manifest = atm_manifest()
    filename = manifest['packs'][str(size)]
    source = folder / filename
    if not source.is_file():
        raise ValueError(f'Local ATM donor required for {size}x: {source}')
    selected = {}
    with ZipFile(source) as archive:
        names, _ = files(archive, donor=True)
        for ns, required in atm_textures(size).items():
            prefix = f'assets/{ns}/'
            if any(path.startswith(prefix) for path in paths) or not required <= names:
                raise ValueError('Conflicting or incomplete donor namespace ' + ns)
            entries = {k: [i.file_size, f'{i.CRC:08x}'] for k, i in archive.NameToInfo.items()
                       if k in names and k.startswith(prefix)}
            digest = sha256(json.dumps(entries, sort_keys=True).encode()).hexdigest()
            if digest != manifest['complete'][ns]['members'][str(size)]:
                raise ValueError('Changed ATM resources for ' + ns + '. Audit with --mods')
            selected[ns] = filename
    return selected


def choose_donors(paths, originals, folder, size):
    if originals is None:
        # The approved companion set extends the locked path list without replacing any vanilla fallback.
        extras = {name for name in paths if name.startswith('fusion-overrides/')}
        colors = ('black blue brown cyan gray green light_blue light_gray lime magenta orange '
                  'pink purple red white yellow')
        prefix = 'fusion-overrides/assets/productivemetalworks/textures/block/'
        expected = {f'{prefix}{dye}_foundry_{kind}_front.png{suffix}'
                    for dye in colors.split() for kind in ('window', 'tank') for suffix in ('', '.mcmeta')}
        # Compare to the pre-migration reference with exactly the retired entries restored.
        retired = atm_textures(size)
        metadata = json.loads((ROOT / 'Workshop/qa/atm-former-metadata.json').read_text())
        omitted = set().union(*retired.values())
        omitted.update(key for key in metadata if key.split('/')[1] in retired)
        actual = set(paths) - extras
        digest = sha256('\n'.join(sorted(actual | omitted)).encode('utf8')).hexdigest()
        if digest != REFERENCE_PATHS or actual & omitted or (extras and extras != expected):
            raise ValueError('Illustrated contents differ from the reference. Rebuild or audit with --mods')
        return retained_donors(paths, folder, size)
    native = native_paths()
    required = by_namespace(originals)
    if all(not (keys - paths - native) for keys in required.values()):
        return {}
    rows = coverage(size, candidates(folder, size), required, originals, paths, native)
    return supplements(rows)


def copy_donors(write, selection, folder):
    for filename in sorted(set(selection.values())):
        with ZipFile(folder / filename) as archive:
            paths, _ = files(archive, donor=True)
            for key in sorted(paths):
                if key.startswith('assets/') and selection.get(key.split('/')[1]) == filename:
                    write(key, archive.read(key))
            print('Using', filename, 'for', ', '.join(sorted(k for k, v in selection.items() if v == filename)))


def export(illustrated, base, overrides, target, size, originals=None):
    print('Merging', target.name, flush=True)
    expected = {}

    def write(key, data):
        if key in expected:
            raise ValueError('Duplicate output ' + key)
        expected[key] = sha256(data).digest()
        member = ZipInfo(key, (2026, 12, 31, 0, 0, 0))
        output.writestr(member, data, compress_type=ZIP_DEFLATED)

    with ZipFile(illustrated) as art, ZipFile(base) as vanilla:
        paths, info = files(art)
        textures = validate_art(art, paths)
        donors = choose_donors(paths, originals, base.parent, size)
        selected = vanilla_entries(vanilla)
        excluded = {DIRECTORY + model + '.json' for models in FIXES.values() for model in models}
        duplicates = (paths - {'pack.mcmeta', 'pack.png'}) & selected.keys()
        if duplicates:
            raise ValueError('Review conflicting vanilla resources ' + str(sorted(duplicates)[:3]))
        info['pack']['description'] = f'Scatternauts {size}x | Illustrated + PureBDcraft by BDcraft.net'
        with ZipFile(target, 'x') as output:
            write('pack.mcmeta', json.dumps(info, separators=(',', ':')).encode('ascii'))
            for name in sorted(selected.keys() - excluded):
                write(name, vanilla.read(selected[name]))
            for name in sorted(paths - {'pack.mcmeta'}):
                write(name, art.read(name))
            copy_donors(write, donors, base.parent)
            for name in sorted(overrides):
                write(name, overrides[name])
    with ZipFile(target) as check:
        if check.namelist() != list(expected):
            raise ValueError('Output directory mismatch')
        for path, digest in expected.items():
            if sha256(check.read(path)).digest() != digest:
                raise ValueError('Changed during merge ' + path)
    print(len(textures), 'Illustrated textures,', len(expected), 'verified files', flush=True)
    required = atm_textures(size) if originals is None else by_namespace(originals)
    return textures.union(*(required[ns] for ns in donors))


def build(folder, release, destination, size=None, mods=None):
    bases = {scale: folder / f'PureBDcraft {scale}x MC121.zip' for scale in SIZES}
    sizes = [size] if size else [scale for scale, path in bases.items() if path.is_file()]
    if not sizes:
        raise ValueError(f'No PureBDcraft 64x or 128x MC121.zip found in {folder}')
    originals = installed(mods) if mods else None
    overrides = fixes(folder)
    destination.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=destination) as temp:
        previous = None
        outputs = []
        for scale in sizes:
            art = release / f'Scatternauts-Illustrated-{scale}x.zip'
            if not art.is_file():
                raise ValueError(f'Missing {art}. Run Build-Scatternauts.cmd')
            target = Path(temp) / f'Scatternauts-{scale}x.zip'
            textures = export(art, bases[scale], overrides, target, scale, originals)
            if previous is not None and previous != textures:
                raise ValueError('Illustrated inputs have different texture sets')
            previous = textures
            outputs.append(target)
        for path in outputs:
            path.replace(destination / path.name)
            print('Ready:', destination / path.name)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('resourcepacks', type=Path, nargs='?', default=ROOT / 'resourcepacks')
    parser.add_argument('--size', type=int, choices=SIZES, help='Default: all available vanilla resolutions')
    parser.add_argument('--mods', type=Path, help='Check an updated mod folder and include complete missing sets')
    parser.add_argument('--release', type=Path, default=ROOT / 'out/scatternauts')
    parser.add_argument('--destination', type=Path, default=ROOT / 'out/merged')
    args = parser.parse_args()
    try:
        build(args.resourcepacks.resolve(), args.release, args.destination, args.size, args.mods)
    except (BadZipFile, KeyError, OSError, ValueError) as error:
        parser.exit(1, f'Merge failed: {error}\n')
