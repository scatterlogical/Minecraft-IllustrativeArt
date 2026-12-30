"""Group independent resource packs for transfer without changing a byte of any inner ZIP."""
import argparse
import csv
from hashlib import sha256
from pathlib import Path
import shutil
from zipfile import ZipFile, ZipInfo


def digest(stream):
    result = sha256()
    while block := stream.read(1024 * 1024):
        result.update(block)
    return result.digest()


def bundle(release, output, size, first, last):
    source = release / f'{size}x'
    with (release / 'packs.csv').open(encoding='utf8', newline='') as manifest:
        expected = {row['namespace'] for row in csv.DictReader(manifest)
                    if int(row['resolution']) == size and first <= row['namespace'][0] <= last}
    files = [source / f'Illustrated-{ns}-{size}x.zip' for ns in sorted(expected)]
    if not files or any(path.parent != source or not path.is_file() for path in files):
        raise ValueError('Missing pack inputs')
    subset = '' if size == 64 else f'-{first.upper()}-{last.upper()}'
    target = output / f'Illustrated-Individual-{size}x{subset}.zip'
    with ZipFile(target, 'x') as outer:
        for path in files:
            with path.open('rb') as pack, outer.open(ZipInfo(path.name), 'w') as stream:
                shutil.copyfileobj(pack, stream, 1024 * 1024)
    with ZipFile(target) as outer:
        if outer.namelist() != [path.name for path in files]:
            raise ValueError('Bundle membership changed')
        for path in files:
            with path.open('rb') as pack, outer.open(path.name) as copy:
                if digest(copy) != digest(pack):
                    raise ValueError('Archive content differs for ' + path.name)
    with target.open('rb') as stream:
        print(target.name, len(files), 'individual ZIPs, SHA-256', digest(stream).hex())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('release', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    with (args.release / 'packs.csv').open(encoding='utf8', newline='') as manifest:
        keys = [(row['namespace'], row['resolution']) for row in csv.DictReader(manifest)]
    if any(not ns or not 'a' <= ns[0] <= 'z' for ns, _ in keys) or len(set(keys)) != len(keys):
        raise ValueError('Invalid or duplicate pack ID')
    groups = [{ns for ns, size in keys if size == res} for res in ('64', '128')]
    if groups[0] != groups[1] or len(keys) != 2 * len(groups[0]):
        raise ValueError('Unmatched pack sets')
    bundle(args.release, args.output, 64, 'a', 'z')
    bundle(args.release, args.output, 128, 'a', 'i')
    bundle(args.release, args.output, 128, 'j', 'z')


if __name__ == '__main__':
    main()
