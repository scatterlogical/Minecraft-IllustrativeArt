# Minecraft client checks

This client-only probe starts an isolated Minecraft 1.21.1 / NeoForge 21.1.265 client. It runs once at
the title screen or over the Deep Seas launch notice and exits without acknowledging it. No save, server, launcher profile or existing options file is modified.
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

## Scatternauts model pass

The optional scatternauts.json plan lists the exact jar filenames used for the completed model batches.
It supplies no binaries. Point --mods at a directory containing the matching local files. Run the default
resource pass as well, since some namespaces have no compatible model batch. Use a distinct output
directory for each resolution and the control pass.

```bat
python Workshop\probe\run.py C:\ProbeClient out\models64 --mods C:\Mods --plan Workshop\probe\scatternauts.json
```

The plan targets 64x. The runner executes batches sequentially and accepts an optional heap_mib
per batch. For 128x, split batches further if required by available memory. The --limit option only
controls automatic grouping for the resource pass. Run python Workshop/probe/test_probe.py to test
the screenshot classifier, provider check and grouping logic without launching a client.

The Supplementaries batch reproduces a precedence issue with five files, including the Christmas party hat.
The plans put moonlight:merged_pack before the illustrated ZIPs in options.txt. In the resource pack UI
keep the illustrated packs above Moonlight. The runner fails on an unexpected provider.

## Inventory, reloads and GUI draws

Run the targeted stack plan against a clean client and each resolution. The comparison requires matching
mods, identical registry IDs and unchanged pack digests. It rejects new findings and missing atlas targets.
The contact sheet uses Sharp and groups stock, 64x and 128x cells from left to right. A rendered default
stack and a loaded alternative sprite do not exercise every possible component value.

~~~bat
set "RUN=python Workshop\probe\run.py C:\ProbeClient"
set "P=Workshop\probe"
%RUN% out\stock --mods C:\Mods --plan %P%\inventory.json --baseline
%RUN% out\items64 --mods C:\Mods --plan %P%\inventory.json --size 64
%RUN% out\items128 --mods C:\Mods --plan %P%\inventory.json --size 128
python %P%\compare_inventory.py out\all out\cells --stock out\stock --small out\items64 --large out\items128
node %P%\review_items.cjs out\cells
python %P%\gui_plan.py out\all out\gui
for %%S in (64 128) do (
    %RUN% out\reload%%S --mods C:\Mods --plan %P%\reload.json --size %%S
    %RUN% out\gui%%S --mods C:\Mods --plan out\gui\plan-%%S.json --release out\gui --size %%S
)
~~~

Use a .cmd file for the loop. Both reload and GUI plans wait for two resource reloads before capture.
The GUI plan extracts only the selected images and their metadata. It uses the real client renderer to
draw texture sheets and GUI sprites, including scaled variants. Inspect probe/gui-*.png and gui-review.tsv
in each batch. It does not open the mod-specific screens or simulate clicks. To keep only the reports,
captures and hashes after a batch, add --clean-inputs. Add --compact for low-memory environments.
Run python -B -m unittest discover -s Workshop/probe for the offline tests.

## Full native decode

Run the following before live sampling. This opens both complete standalone sets through Minecraft's
NativeImage stream reader, compares decoded dimensions to each PNG header, rejects duplicate keys,
checks equal texture sets, and frees every native buffer. It needs the client libraries but no display.
Use --ecj with the bootstrap compiler on a JRE.

~~~bat
python Workshop\probe\decode.py C:\ProbeClient out\all --ecj C:\ProbeClient\ecj.jar
~~~
