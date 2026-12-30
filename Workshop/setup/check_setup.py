"""Check generated client jars, then compile both probes and exercise the ASM scanner."""
import argparse
import hashlib
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
for folder in ["probe", "world", "audit"]:
    sys.path.insert(0, str(HERE.parent / folder))

from audit import scan
from bootstrap import coordinate
from run import build, libraries
from run_world import build as build_world


EXPECTED = {
    "net.minecraft:client:1.21.1-20240808.144430:slim":
        "93224371dda52351038d0957e392729e692dce031f55ae29ea4b47d909433a5c",
    "net.minecraft:client:1.21.1-20240808.144430:extra":
        "fd02f80f4eec9dfaa1714cb62595d013cbac03d52d19dd0623d1922b999c40b7",
    "net.minecraft:client:1.21.1-20240808.144430:srg":
        "a649bd3ce77f122d0f83ae1b37b4b303e662470f928b9bee5fbc76580805ffd4",
    "net.neoforged:neoforge:21.1.265:client":
        "374997701b28d3c9374d5dd5fa8bdd96e4143a6786ccba660246b4451a0be23d",
}


def check(home):
    for name, digest in EXPECTED.items():
        jar = coordinate(home, name)
        if hashlib.sha256(jar.read_bytes()).hexdigest() != digest:
            raise ValueError(f"Generated file differs from the reference client: {jar}")
    jars, _, _, index = libraries(home)
    if index != "17":
        raise ValueError("Unexpected asset index")
    with ZipFile(home / "client.jar") as client:
        client.getinfo("assets/minecraft/models/block/block.json")
    with TemporaryDirectory() as temp:
        root = Path(temp)
        build(home, root / "title", jars, home / "ecj.jar")
        build_world(home, root / "world", jars, home / "ecj.jar")
        files = [root / "title/probe.jar", root / "world/world-probe.jar"]
        scan(files, root, root, home / "asm.jar", home / "ecj.jar")
        if not (root / "scan.tsv").stat().st_size:
            raise ValueError("Empty scanner output")
    print(f"Verified {len(EXPECTED)} generated jars, {len(jars)} classpath entries and both probe compilations")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("home", type=Path)
    check(parser.parse_args().home.resolve())
