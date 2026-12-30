# Illustrated pack production

The [inventory](../Backlog/inventory.csv) records exact-path gaps in the supplied Scatternauts Full Max report
from 30 December 2026. It excludes all generated donor remaps. A namespace may belong to an addon or library.
Earlier packs retain their own build scripts. Gaps are candidates, never a count
of verified visual defects.

## Build

Install Node.js 22.12+, Inkscape 1.4 and Python 3.10+. Run npm install at repository root for sharp.
Use a short checkout path on Windows. From the root run `Workshop\Run.cmd wave2` for the entire second wave.
Use `Workshop\Run.cmd wave2f` for a single batch or `Workshop\Run.cmd chisel` for one mod.
Each pack with art has its own Packs/<namespace>/Rebuild.cmd. On Linux run python3 Workshop/produce.py wave1.
Wave packs use Workshop and Backlog. The nine earlier packs have build instructions in their own directories.
Silent Gear and Metalworks share the gear generator here. Each game ZIP is independent.
The out folder contains editable SVG exports, an offline gallery, checks, a per-path report, standalone ZIPs
and both combined resolutions for multi-pack builds. Rebuilds regenerate exports from text. Keep edits in source.
Install one resolution per namespace. Disable legacy model and atlas remaps that cover the same namespaces.

## Resume work

1. Read inventory.csv, the wave manifest and the latest status in Backlog. Choose open paths or the next queued
   family. Use python3 Workshop/produce.py wave1 --audit to list pending work without exporting artwork.
2. Refresh from a builder report with python3 Workshop/inventory.py --reports PATH --log LOGFILE.
   Compare out/inventory with the checked-in baseline. Review drift before replacing any active manifest.
   Use --mods PATH to inventory dimensions, duplicates and metadata for every assigned batch from local jars.
3. For a new wave, group the relevant rows from gaps.csv into a waveN.json mapping namespace to texture keys.
   Put each namespace in just one manifest. A wave can be split into wave2a.json, wave2b.json and so on.
   The wave number selects all of its batches. Keep technical exclusions in native and unresolved layout work in review
   in its pack.json. Do not count those paths as finished artwork. Unknown versions require extra scrutiny.
4. Supply art.cjs exporting a function of the toolkit that returns a drawing function of the texture key.
   Return SVG body text or an object with body, w, h and mcmeta. Draw every remaining key. Preserve native
   model lookup names, frame sizes, animation indices and tint masks. No cross-mod donor dependencies.
5. Build the wave. Inspect both sizes together after export. Check the gallery, special layouts and duplicates.
   Correct defects in source and repeat. Raw RGBA sizes exclude mipmaps, packing, compression and runtime sharing.
   Validate in game separately. Never infer model binding correctness from a decoded image alone.
6. Record outcomes, open checks and next work in Backlog. Commit the batch sources separately after verification.
   Exclude generated output and mod jars. Verify the new remote head. Deliver both resolutions and the review files.

## Art direction

Draw a clear silhouette with asymmetric detail, a local dark outline, broad colour planes and a small glint.
Test at inventory scale. Share a drawing only when the object has the same role. Give functionally different
items distinct silhouettes or symbols. Preserve transparent slots and emissive masks. Check every colourway at 64x.
Use a vanilla model binding only for a verified equivalent with compatible UVs and tint. Keep runtime texture lookups
at their named paths. Leave noise maps, lookup tables, fonts, brand art and empty sentinels intact.

## Compare with a captured atlas

After export run `python Workshop/check_atlas.py wave1 Full-ObservedAtlas-v1.7.csv` with the path to a capture.
The resulting out/wave1/atlas.csv distinguishes absent observations from matches. A different frame count
or frame aspect ratio exits with failure. A match alone cannot establish correct timing, tint or UV sampling.
