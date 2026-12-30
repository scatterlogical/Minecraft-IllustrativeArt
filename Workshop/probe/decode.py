"""Decode each texture in standalone or combined packs with Minecraft's own NativeImage."""
import argparse
import os
import subprocess
import tempfile
from pathlib import Path

from run import HERE, libraries


def decode(home, release, compiler=None, scatternauts=False):
    jars = libraries(home)[0]
    jars += sorted((home / "lib/net/neoforged/neoforge/21.1.265").glob("*.jar"))
    jars += sorted((home / "lib/net/minecraft/client").glob("1.21.1-*/*-srg.jar"))
    with tempfile.TemporaryDirectory() as folder:
        workspace = Path(folder)
        classpath = os.pathsep.join(path.as_posix() for path in [workspace, *jars])
        if compiler:
            build = ["java", "-Xmx192m", "-jar", compiler.resolve(), "-21"]
        else:
            build = ["javac", "--release", "21"]
        subprocess.run(build + ["-proc:none", "-cp", classpath, "-d", workspace, HERE / "Decode.java"],
                       cwd=workspace, check=True)
        # Keep the runtime class path out of the shell command, including on Windows.
        environment = dict(os.environ, CLASSPATH=classpath)
        mode = ["--scatternauts"] if scatternauts else []
        subprocess.run(["java", "-Xmx192m", "-XX:ActiveProcessorCount=2", "Decode", release.resolve(), *mode],
                       cwd=workspace, check=True, env=environment)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("home", type=Path)
    parser.add_argument("release", type=Path)
    parser.add_argument("--ecj", type=Path)
    parser.add_argument("--scatternauts", action="store_true", help="Check both combined ZIPs in release")
    args = parser.parse_args()
    decode(args.home.resolve(), args.release, args.ecj, args.scatternauts)
