# Reproduce the isolated client

Run from the repository root. The bootstrap creates a new client directory without touching a launcher
profile, existing world or Minecraft installation. Use an account entitled to Minecraft Java Edition.
Keep the resulting game files local. The installation excludes the separate mod pool and built packs.

## Runtime

Use 64-bit Java 21 on PATH and CPython 3.12. These reference Linux commands use Debian 13 packages.

```sh
sudo apt-get install openjdk-21-jre python3-venv libgl1-mesa-dri libglx-mesa0 libxrandr2 libxi6 libxcursor1
sudo apt-get install libxinerama1 libxxf86vm1 libxkbcommon0 libopenal1 fonts-dejavu-core xvfb xauth x11-utils
python3 -m venv .probe-env
. .probe-env/bin/activate
python -m pip install -r Workshop/setup/requirements.txt
python Workshop/setup/bootstrap.py probe-client
python Workshop/setup/check_setup.py probe-client
```

The bootstrap itself needs only Python's standard library and Java. Windows users can run the same two
Python commands in a Java 21 environment after installing the Python dependencies. Windows uses native
graphics. The software wrapper is Linux-only.

## Inputs and checks

The bootstrap verifies the Minecraft 1.21.1 version profile, NeoForge 21.1.265 installer, Eclipse compiler
3.40.0 and CFR 0.152 against pinned SHA-256 values. It verifies client, client mappings, libraries and
visual objects using the hashes in the pinned profiles. It reads the installer profiles, runs the five
client transformation steps and tests the generated archives. The reference Linux installation needs
114 library downloads and 17 visual objects. This minimal asset index selection covers icons, fonts,
panoramas and bundled resource packs. Audio and unrelated translations are excluded.

The probe and world runners accept this directory as their first positional argument. Pass
`--ecj probe-client/ecj.jar` when using a JRE. The audit accepts
`--client probe-client/client.jar --asm probe-client/asm.jar --ecj probe-client/ecj.jar`.
CFR is available for inspecting a candidate class. See the probe, world and audit READMEs for full runs.
The setup check compares all four generated JAR fingerprints to the reference run, resolves the runtime
classpath, compiles both probe mods and scans them with ASM. It does not launch a client.

To reproduce from previously downloaded files without network access, run the following commands.
Only verified inputs are reused. On the same filesystem they are hard-linked, so keep them read-only.
The generated client jars are rebuilt. Choose a fresh destination for each attempt.

```sh
python Workshop/setup/bootstrap.py probe-copy --cache probe-client --offline
python Workshop/setup/check_setup.py probe-copy
```

## Software renderer and smoke test

After the master build, this command checks the pack provider and PNG decoding for one namespace.
An empty mod list deliberately exercises the resource loader without custom mod code.
Use the mod-enabled plans to exercise models. Run a fresh output directory each time.

```sh
mkdir -p out/probe-inputs
echo '[{"targets":["productivebees"],"mods":[],"heap_mib":1200}]' > out/probe-inputs/smoke.json
sh Workshop/setup/software.sh python Workshop/probe/run.py probe-client out/smoke \
    --ecj probe-client/ecj.jar --plan out/probe-inputs/smoke.json --mods out/probe-inputs --size 64
```

The wrapper sets Mesa software rendering, three llvmpipe threads and OpenAL null output. It reuses DISPLAY
when set. Otherwise it starts an isolated Xvfb display with GLX, 24-bit colour and 1364x1024 pixels.
For a host with the Xorg dummy driver already configured, it can run Xorg instead.
In the isolated Linux reference container, local X sockets were unavailable. The reference run used
a preconfigured Xorg dummy display with `DISPLAY` unset and `ILLUSTRATED_XORG_TCP=1`. This opt-in
backend enables an IPv4 TCP listener with a temporary Xauthority cookie. Use it only in a network-isolated
environment. A software renderer can expose different shader limits from the player's GPU.

## Restore the reference mod pool

The asset audit uses the 512 active JARs from the private Scatternauts checkout at
[938670be](https://github.com/scatterlogical/Minecraft-Scatternauts/commit/938670be6246a7974a97da893a8dfa1aca34eefb),
five historical dependencies used by the original isolated tests and a local resource-only overlay archive.
Keep this pool separate from the live instance. The runners copy selected groups to disposable clients.
Loading everything together would enable conflicting versions and superseded mods.

Provide a checkout of that revision, including its local mod files, or an already restored instance.
The lock contains hashes and public download locations. It contains no mod binaries, game files or secrets.
The setup needs 17 local mod files and 137 KubeJS resources. Public JARs use their original provider URLs.
The optional cache takes precedence only where content matches the pinned SHA-256.

```sh
python Workshop/setup/pool.py probe-client/pool --checkout ../Minecraft-Scatternauts
python Workshop/setup/check_setup.py probe-client
```

For a completely cached run, pass a previous reference pool. Use a new output path.

```sh
python Workshop/setup/pool.py probe-copy/pool --cache probe-client/pool --offline
```

An installed instance can be supplied with `--instance /path/to/minecraft`. Supply additional caches with
`--cache` if some of the historical versions are absent. Only explicitly listed resources go into the
synthetic overlay archive. Do not install that archive or the full reference pool into a game instance.
