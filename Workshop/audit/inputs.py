"""Expand embedded jars under generated names, recording all providers without choosing a loader version."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile

from art import write


def expand(mods, temp, output):
    files = sorted(mods.glob("*.jar"))
    if not files:
        raise FileNotFoundError("No mod JARs in " + str(mods))
    seen = {sha256(p.read_bytes()).hexdigest(): p.name for p in files}
    links = []
    for parent in files:
        with ZipFile(parent) as archive:
            for entry in archive.infolist():
                if not entry.filename.endswith(".jar"):
                    continue
                if entry.file_size > 256 * 1024 * 1024:
                    raise ValueError("Oversize embedded JAR in " + parent.name)
                blob = archive.read(entry)
                digest = sha256(blob).hexdigest()
                if digest not in seen:
                    path = temp / ("embedded-" + digest[:24] + ".jar")
                    path.write_bytes(blob)
                    seen[digest] = path.name
                    files.append(path)
                links.append(dict(parent=parent.name, entry=entry.filename, file=seen[digest]))
    write(output / "embedded.jsonl", links)
    return files
