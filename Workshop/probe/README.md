# Minecraft client checks

This client-only probe starts an isolated Minecraft 1.21.1 / NeoForge 21.1.265 client. It runs once at
the title screen and exits. No save, server, launcher profile or existing options file is modified.
Only supply trusted local mod jars. The probe remains inert without the illustrated.probe JVM property.

## Setup

Use a prepared local NeoForge client with Java 21, a working OpenGL display, Python 3.10+, Pillow and
NumPy. The runner expects an installation directory with these entries. It does not download the game.

* mc.json is the vanilla 1.21.1 version profile.
* version.json is the NeoForge installer client profile.
* lib contains the installed Maven library tree including client extra, srg, patched and universal jars.
* assets contains the vanilla indexes and objects directories.

The runner uses javac by default. Pass --ecj with a Java 21 compatible Eclipse compiler jar on a JRE.
The Linux test used Mesa llvmpipe, a virtual X display and the null OpenAL output driver. The client
starts in offline development mode. No multiplayer login or token is needed. Use a fresh output path.

## Run

From the repository root after the master build, run the resource pass with both sizes.

```bat
python Workshop\probe\run.py C:\ProbeClient out\check64 --size 64
python Workshop\probe\run.py C:\ProbeClient out\check128 --size 128
```

Each process loads a subset of standalone ZIPs. The default grouping budget is 460 MiB decoded RGBA.
Use --limit to adjust. A single oversize pack runs alone. Actual memory includes atlas padding, Java heap
and renderer allocations. The resource pass verifies the active provider of every PNG, decodes it with
Minecraft and records membership in the block atlas. Other atlases and loose textures are valid too.

For real mod models, use --mods with a local jar directory and --plan with a JSON array of batches.
Include the required dependencies in each batch. A pack namespace can differ from its mod ID.

```json
[
  {
    "targets": ["chipped"],
    "mods": [
      "chipped-neoforge-1.21.1-4.0.2.jar",
      "athena-neoforge-1.21.1-4.0.6.jar",
      "resourcefullib-neoforge-1.21-3.0.12.jar"
    ]
  }
]
```

```bat
python Workshop\probe\run.py C:\ProbeClient out\models --plan batches.json --mods C:\Mods
python Workshop\probe\run.py C:\ProbeClient out\native --plan batches.json --mods C:\Mods --baseline
```

In each batch folder, inspect client.log and probe/summary.json. The review.tsv rows point to registry
IDs and 64-pixel screenshot cells. Compare by ID across runs since registry iteration order can vary.
The client exits after recording index.tsv. An incomplete batch or bad provider causes a nonzero exit.
Visual candidates need triage and remain in the report even when the process succeeds.

A missing quad sprite can be invisible or replaced by custom rendering. The checker colour test also
catches some legitimate purple and black art. Empty stacks may require components or a world. The probe
samples one seed and empty model data for each block state. It cannot validate adjacency, placed entities,
animation over time, shader packs, inventories with populated components or live HUD behaviour.
