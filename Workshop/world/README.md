# In-world texture checks

This client-only probe creates a disposable flat world for each group of trusted local mods, places samples
on an isolated platform and captures the actual game framebuffer. It uses Minecraft 1.21.1 with NeoForge
21.1.265. It requires a Java 21 development environment, a working OpenGL display, Python 3.10+, NumPy,
Pillow and the prepared client installation described in [the client checks](../probe/README.md).

## Run a group

Use a fresh output directory each time. The default pack directory is `out/all`, with separate `64x` and
`128x` subdirectories. The default JAR directory is `pool` under the supplied client installation.
Supply local JARs matching the filenames in [scenes.json](scenes.json). The script starts a separate
client per group and waits for it to exit before continuing.

```bat
python Workshop\world\run_world.py C:\ProbeClient out\placed64 --size 64 --only chipped chisel glass
python Workshop\world\run_world.py C:\ProbeClient out\placed128 --size 128 --only chipped chisel glass
python Workshop\world\run_world.py C:\ProbeClient out\native --baseline --only chipped chisel glass
```

Omit `--only` to run all groups. The runner also accepts `--plan`, `--release`, `--mods`, `--heap` in MiB,
`--timeout` in seconds per client and `--ecj` with an Eclipse compiler JAR instead of javac. Use
`--samples 3` to capture additional animation samples about 350 ms apart. Rendering speed limits the
actual interval. The baseline loads the same mod set with no Illustrated archives enabled.

The runner never opens an existing save. The temporary client mod stays inert unless the runner sets
the illustrated.world system property. Deep Seas can show a photosensitivity notice instead of the
title screen. The probe does not acknowledge it or change that mod's settings. The test uses a stationary
camera above a flat world and does not operate a submarine.

## Inspect results

Each group directory contains the following evidence.

* `pages.txt` lists the requested blocks from left to right, four per scene.
* `archives.json` records SHA-256 fingerprints for the selected standalone archives.
* `world-probe/packs.txt` and `renderer.txt` identify the selected packs and OpenGL renderer.
* `world-probe/index.tsv` records the requested and observed block IDs, state, block entity, fluid,
  zero-based slot and screenshot name. Each screenshot covers a full row.
* `world-probe/scene-*.png` contains the rendered views. Compare with a baseline captured using the
  same scene plan and inspect both the individual faces and the joins of neighbouring blocks.
* `client.log` includes loading diagnostics and the integrated server log.

The runner exits unsuccessfully if a client fails, a required pack is inactive, evidence is incomplete,
a requested block is absent or a capture contains a substantial patch of saturated magenta. Compare
magenta flags against the baseline because some effects intentionally use that colour.

Default-state placement can show a block entity while leaving its contents, powered states, moving
parts and multiblock interactions untested. Placing a connected sample directly also skips normal
placement and survival rules. A matching registry ID does not establish that every layer is visible.
Inspect the saved frames before reporting a visual result. Temporary game directories include the saves
and may be removed once the evidence has been retained.

## Add scenes

The plan maps group names to objects with `mods`, `targets` and `blocks` arrays. Use JAR filenames in
`mods`, all contributing pack namespaces in `targets` and full registry IDs in `blocks`. A group can include
up to 188 blocks. Split larger groups to keep the display platforms within the build height.

A tank request such as `enderio:fluid_tank@modern_industrialization:steam` fills the tank with up to
8,000 mB through NeoForge's fluid capability and verifies the fluid ID on the client. This allows
testing fluids whose nominal block uses air properties. Select `--only fluids` for this scene.

For a partial rebuild, use `--release` for the full pack tree and `--overlay` for the replacement tree.
The runner prefers each matching replacement archive and records the chosen SHA-256 digest.

## Registration and audit coverage

The scene plan separates known absent registry IDs into each group's `optional` list. Use
`--include-optional` to attempt them too. An absent ID is recorded as a mismatch and will flag the
group. These IDs remain in the plan so future versions and additional compatibility mods can be tested.

* LDLib2 registers `test_2` only in a development environment.
* Dyenamics and Friends 2.2.2 ships an aquamarine present blockstate, but its Supplementaries
  registration branch is empty.
* The five Railways compatibility tracks require their respective source materials. The plan includes
  the illustrated textures but does not supply those optional mods. Oak track serves as a control.
* The installed Create addons did not register the requested amber velvet block or the optional
  Arts and Crafts bleached dye. The separate compatibility group loads Apothic Enchanting to
  activate the Ender Woven Bag and Dyenamics to exercise additional dye colours.

Use a separate output directory for the coverage report. The optional audit input is the
`first-pass.csv` produced by [the static audit](../audit/README.md). Combine runs only when they
represent the same test condition. Mixing a stock run with an illustrated run could mask failures.

```bat
python Workshop\world\coverage_world.py out\coverage64 out\placed64 --audit out\audit\first-pass.csv
python Workshop\world\compare_masks.py out\audit\first-pass.csv C:\Mods out\all out\masks.tsv --size 64
```

The coverage report retains every attempt in `observations.tsv` and joins the latest matching observation
to each audit row in `audit.tsv`. A world target without a block ID stays untested by this count.
The mask comparison checks direct PNGs in the listed JARs and same-namespace pack files. It reports
the fraction of originally occupied pixels lost and the fraction of the entire sheet newly occupied,
using an alpha threshold of 32 at the original resolution. Custom layouts, recolouring, animation
and changes in silhouette can all produce legitimate differences. These numbers help prioritize
manual checks. They are not visual verdicts.

Add `--release out/all` to the coverage command to compare each recorded archive digest against the
current release tree. The resulting `archives.tsv` identifies groups that need rerunning after a rebuild.
Baseline runs have no Illustrated archive records.

## Optional texture checks

The two Chisel groups place the same blocks alone and with Athena. This separates the default block
model from its connected alternative. To trace direct sprite use, run the command below with the local
Chisel mod JAR and one built archive. It handles the cube and column parents used in Chisel 2.0.1.

```bat
python Workshop\world\trace_chisel.py C:\Mods\chisel.jar out\all\128x\Illustrated-chisel-128x.zip out\chisel.tsv
python Workshop\world\check_opacity.py C:\Mods out\all out\opacity.tsv --size 128
```

The trace lists explicit face, fallback, Athena, particle and item model consumers. Some paths have
several roles. A direct sprite absent from these consumers can still be used by mod code. The opacity
screen looks through direct block textures in the supplied JAR directory. It flags cases where more
than 95% of stock pixels exceed alpha 128 and fewer than 80% of packed pixels do. Doors, plants and
glass may have intentional cutouts. Review the model geometry and custom renderer before changing art.

To relate a rebuild to captured scenes, use a current audit directory containing `first-pass.csv`
and `models.jsonl`. Preserve the original ZIPs in each run. A hardlinked archive may be modified
by an in-place rebuild, so the script verifies its digest before comparing entries.

```bat
python Workshop\world\changed_scenes.py out\audit out\all out\changes.tsv out\placed64 out\placed128
```

This compares ZIP entry sizes and CRCs in changed archives and joins changed paths to model references.
A `no_static_link` result cannot rule out a change in a dynamically selected sprite or renderer.
