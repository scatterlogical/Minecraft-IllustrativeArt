"""Prepare an isolated probe home for Java 21, Minecraft 1.21.1 and NeoForge 21.1.265."""
import argparse
import hashlib
import json
import os
import platform
import re
import shutil
import subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import urlopen
from zipfile import ZipFile


MAVEN = "https://repo.maven.apache.org/maven2/"
NEO = "https://maven.neoforged.net/releases/"
PINS = {
    "mc.json": (
        "https://piston-meta.mojang.com/v1/packages/46a0d7e24a0c94496e0390bbe6e6c416d1ee16be/1.21.1.json",
        "39fb0b695cd3082fa60bc0a24383c8e9d342126e0565e6392e0692a76d87b907",
    ),
    "neo.jar": (
        NEO + "net/neoforged/neoforge/21.1.265/neoforge-21.1.265-installer.jar",
        "a547ccc30a80a675d1c61d04b55d10c45c39a86971e09731482c50a24399d1a2",
    ),
    "ecj.jar": (
        MAVEN + "org/eclipse/jdt/ecj/3.40.0/ecj-3.40.0.jar",
        "05cc22a24e7982970f63a405fc6c820bc80b806f27f3c5a6236fc475f8f7152b",
    ),
    "cfr.jar": (
        MAVEN + "org/benf/cfr/0.152/cfr-0.152.jar",
        "f686e8f3ded377d7bc87d216a90e9e9512df4156e75b06c655a16648ae8765b2",
    ),
}


def valid(path, digest):
    if not path.is_file():
        return False
    state = hashlib.new({40: "sha1", 64: "sha256"}[len(digest)])
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            state.update(chunk)
    return state.hexdigest() == digest


def copy(source, target):
    try:
        os.link(source, target)
    except OSError:
        shutil.copyfile(source, target)


class Fetch:
    def __init__(self, home, cache, offline):
        self.home, self.cache, self.offline = home, cache, offline

    def obtain(self, job):
        relative, digest, urls = job
        path = self.home / relative
        if not path.is_relative_to(self.home) or ".." in Path(relative).parts:
            raise ValueError(relative)
        path.parent.mkdir(parents=True, exist_ok=True)
        if self.cache and valid(self.cache / relative, digest):
            copy(self.cache / relative, path)
            return
        if self.offline:
            raise ValueError(f"Missing or corrupt cache entry {relative}")
        errors = []
        for url in dict.fromkeys(urls):
            if not url.startswith("https://"):
                continue
            try:
                with urlopen(url, timeout=90) as response, path.open("xb") as out:
                    shutil.copyfileobj(response, out)
                if valid(path, digest):
                    return
                errors.append("checksum mismatch")
            except OSError as exc:
                errors.append(str(exc))
            path.unlink(missing_ok=True)
        raise OSError(f"Failed to retrieve {relative} from {urls}. {errors}")

    def batch(self, jobs, workers):
        with ThreadPoolExecutor(max_workers=workers) as pool:
            list(pool.map(self.obtain, jobs))


def coordinate(home, name):
    base, _, extension = name.partition("@")
    group, artifact, version, *classifiers = base.split(":")
    stem = "-".join([artifact, version] + classifiers)
    return home / "lib" / group.replace(".", "/") / artifact / version / (stem + "." + (extension or "jar"))


def library_jobs(profiles, system):
    jobs = {}
    for profile in profiles:
        for library in profile["libraries"]:
            if any(rule.get("os", {}).get("name", system) != system for rule in library.get("rules", [])):
                continue
            artifact = library["downloads"]["artifact"]
            name = artifact["path"]
            data = (Path("lib") / name, artifact["sha1"], [artifact["url"], NEO + name, MAVEN + name])
            if name in jobs and jobs[name][1] != data[1]:
                raise ValueError(f"Conflicting library fingerprints for {name}")
            jobs[name] = data
    return list(jobs.values())


def asset_jobs(index):
    jobs = {}
    for name, item in index["objects"].items():
        if not name.startswith(("icons/icon", "minecraft/font/", "minecraft/lang/en_us", "minecraft/textures/",
                                "minecraft/resourcepacks/")):
            continue
        key = item["hash"]
        suffix = key[:2] + "/" + key
        jobs[key] = ("assets/objects/" + suffix, key, ["https://resources.download.minecraft.net/" + suffix])
    return list(jobs.values())


def patch(home, profile):
    values = {
        "MINECRAFT_JAR": home / "client.jar",
        "BINPATCH": home / "patch",
        "MOJMAPS": home / "client_mappings",
    }

    def resolve(key):
        if key.startswith("["):
            return coordinate(home, key[1:-1])
        if key.startswith("{"):
            return values[key[1:-1]]
        return key

    for name, pair in profile["data"].items():
        values.setdefault(name, resolve(pair["client"]))
    for name in ("MAPPINGS", "MERGED_MAPPINGS", "MC_SLIM", "MC_EXTRA", "MC_SRG", "PATCHED"):
        values[name].parent.mkdir(parents=True, exist_ok=True)
    # This installer is pinned. Run only the five client transform steps. The mappings have already
    # been obtained and verified against the same Minecraft version JSON, including in offline mode.
    with (home / "install.log").open("wb") as log:
        for index in [3, 5, 6, 8, 9]:
            processor = profile["processors"][index]
            if "client" not in processor.get("sides", ["client"]):
                raise ValueError("Unexpected installer processor")
            jar = coordinate(home, processor["jar"])
            with ZipFile(jar) as source:
                manifest = source.read("META-INF/MANIFEST.MF").decode().replace("\r\n ", "")
            main = re.search(r"(?m)^Main-Class: (.*)", manifest).group(1).strip()
            classpath = [jar] + [coordinate(home, name) for name in processor["classpath"]]
            command = ["java", "-XX:ActiveProcessorCount=4", "-Xmx1200m", "-cp",
                       os.pathsep.join(map(str, classpath)), main, *map(resolve, processor["args"])]
            print("Installing", processor["jar"], flush=True)
            subprocess.run(command, cwd=home, check=True, stdout=log, stderr=subprocess.STDOUT)
    for name in ("MC_SLIM", "MC_EXTRA", "MC_SRG", "PATCHED"):
        with ZipFile(values[name]) as archive:
            if not archive.namelist() or archive.testzip() is not None:
                raise ValueError(f"Corrupt installer output {name}")


def bootstrap(home, cache, offline, workers):
    system = {"Windows": "windows", "Linux": "linux"}[platform.system()]
    java = subprocess.check_output(["java", "-version"], stderr=subprocess.STDOUT, text=True)
    if not re.search(r'version "21[."]', java):
        raise RuntimeError("Use Java 21 on PATH")
    home.mkdir(parents=True, exist_ok=False)
    fetch = Fetch(home, cache, offline)
    fetch.batch([(name, digest, [url]) for name, (url, digest) in PINS.items()], workers)
    with ZipFile(home / "neo.jar") as installer:
        profile = json.loads(installer.read("install_profile.json"))
        version = json.loads(installer.read("version.json"))
        (home / "profile.json").write_bytes(installer.read("install_profile.json"))
        (home / "version.json").write_bytes(installer.read("version.json"))
        (home / "patch").write_bytes(installer.read("data/client.lzma"))
    mc = json.loads((home / "mc.json").read_bytes())
    if version["id"] != "neoforge-21.1.265" or mc["id"] != "1.21.1":
        raise ValueError("Incompatible profiles")
    index = mc["assetIndex"]
    files = {"client.jar": mc["downloads"]["client"], "client_mappings": mc["downloads"]["client_mappings"],
             "assets/indexes/17.json": index}
    fetch.batch([(name, entry["sha1"], [entry["url"]]) for name, entry in files.items()], workers)
    resources = asset_jobs(json.loads((home / "assets/indexes/17.json").read_bytes()))
    libraries = library_jobs((profile, version, mc), system)
    print(f"Verifying {len(libraries)} libraries and {len(resources)} visual assets", flush=True)
    fetch.batch(libraries + resources, workers)
    copy(coordinate(home, "org.ow2.asm:asm:9.10.1"), home / "asm.jar")
    patch(home, profile)
    print(f"Probe home prepared at {home}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("home", type=Path, help="A new directory dedicated to the probe client")
    parser.add_argument("--cache", type=Path, help="Reuse verified inputs from an earlier probe home")
    parser.add_argument("--offline", action="store_true", help="Read only from the specified cache")
    parser.add_argument("--workers", type=int, default=6)
    args = parser.parse_args()
    if args.offline and not args.cache:
        parser.error("--offline requires --cache")
    if args.workers < 1:
        parser.error("--workers must be positive")
    bootstrap(args.home.resolve(), args.cache.resolve() if args.cache else None, args.offline, args.workers)


if __name__ == "__main__":
    main()
