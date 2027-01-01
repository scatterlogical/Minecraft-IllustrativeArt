# Block recheck

[Open the pack index](CHECKPOINT.md) for the last clean scan and individual review reports.
The index identifies the commit it measures. Later work can be verified by running
`node Workshop/reviews/routes.cjs` in a clean checkout. Save the JSON and use
`python Workshop/reviews/checkpoint.py <scan.json> <full-commit>` to regenerate the index.
Only the historical counts come from the old build. Do not load the old artwork into drawing recipes.

## First migration review (withdrawn)

> The pack-wide visual conclusions from e240f1e are unreliable. The original checks missed repeated bevels on
> colour cells, material misclassification and misplaced model artwork. These reports are retained as history.
> The Productive Metalworks pilot has separate evidence. Use the recheck reports for later work.

Scope is the 46,229 generated block paths across 224 namespaces on the migration branch. The ATM exclusions
are in commit f9dd82f. The shared migration is in 93dd683. See the per-pack notes in this directory.

| Review | Packs | Block paths |
| --- | ---: | ---: |
| [Actually Additions to Dyson Cube](A.md) | 70 | 8,795 |
| [Easy Villagers to Mekanism Generators](B.md) | 61 | 6,605 |
| [MekMM to RFTools Base](C.md) | 40 | 7,682 |
| [RFTools Builder to XyCraft World](D.md) | 40 | 3,517 |
| [Chipped, Chisel and XTones](decor.md) | 3 | 17,639 |
| [Dedicated pack builders](legacy.md) | 9 | 1,897 |
| [Productive Metalworks](../../Packs/productivemetalworks/block-reviews.json) | 1 | 94 |

## Release check on 1 January 2027

The migration uses 46,229 shared recipes, each with at least one library dependency. A fresh run of the
recipe planner reproduced the entire release plan. Many recipes preserve the mod-specific drawings that
define a pose or where a machine face sits on its model. In the 211 standard packs, 23,115 paths use this
composition route. It combines those layouts with shared components, surface finishes, cutouts or new
animation strips. The generation step needs no donor textures.

The reference check found 46,178 matching PNG paths in the pinned mod archives, including nested JARs.
Scatternauts supplies the other 51 through overlays for KubeJS, Modern Industrialization and Mystical Agriculture.
Those matches establish which source to compare. We inspected thumbnails across every pack, then examined
selected original and rendered pairs at larger sizes. Most overviews show the first frame. The 211 standard
packs also had raster checks at both resolutions, including 796 named state comparisons and 1,647 paths in
distinctness groups. See the decorative and dedicated builder reports for their separate checks.

The Inkscape master build used 93dd683. Nine packs received further corrections in c8b0e8f and c1bb41d.
We rebuilt each at both sizes and compared all members against the master run. Exactly 57 block PNGs
changed at each size. The file lists, remaining images and metadata matched. After recombining, both
master archives passed verification. The resource counts include metadata and non-block artwork.

| Profile | Active packs | Packs with blocks | Block paths | ZIP entries |
| --- | ---: | ---: | ---: | ---: |
| Lite 64x | 349 | 224 | 46,229 | 78,370 |
| Full 128x | 346 | 223 | 46,172 | 78,299 |

The saved ATM audit moved 16 complete namespaces into Deferred/ATM. Full also omits AE2WTLib, Akashic
Tome and XNet. Lite still needs them. XNet accounts for the 57 block paths unique to Lite. The audit used
the recorded ATM inventory. This check did not rebuild the donor merge or change the installed profiles.
AllTheOres had 100 of 124 required block paths in ATM. The separate Quark and Biomes O' Plenty packs
were outside that inventory, so both Illustrated packs remain active.

The register keeps individual evidence separate from these pack reviews. It records 46,135 generated
paths and 94 individually verified Productive Metalworks paths. Both Productive Metalworks archives
match the earlier test builds byte for byte. The migration did not include a new Minecraft run. Test Fusion
and Athena joins, tinted foliage, Chipped lantern edges, Oritech motors and moving parts on their models.

## Reproduce the contact sheets

After Build-All.cmd, run `python Workshop/reviews/evidence.py` from the repository root.
The offline report at `out/Block-Migration-Evidence.html` pairs the pack notes with the generated faces.
It uses the 128x standalone archive, falling back to 64x for Lite-only packs. No mod or donor ZIP is needed.
The report checks that the review count, register and archive path list agree. Search by namespace or texture key.
Hover over a thumbnail for its key and original export dimensions. Each page holds up to 192 textures.

The 409 sheets are compressed previews. The snapshot in reviewed.json records two fingerprints per pack.
One covers the selected preview archive's block names, PNGs and metadata. The other covers the sorted
evidence identifiers for both release sizes where applicable. The report flags a mismatch beside the original
note. A different renderer or encoding can change the bytes, so inspect flagged packs before replacing a
snapshot. These flags never suppress a build or mark an individual texture as verified.

The release checks included all 37 Python tests and the Node block checks. In Chromium, all sheets
decoded, texture search selected the Sawmill blade, pagination reached page two of Chipped and the narrow
layout fit a 380-pixel viewport. The two fingerprints were also checked separately for change detection.

## Rechecking the drawing inputs

Run `node Workshop/reviews/routes.cjs` at the repository root, optionally followed by namespace names.
It checks the exact path set against e240f1e and reports namespaces that load suspect dependencies.
The JSON baseline stores the count, SHA-256 of sorted newline-separated keys, and a regression guard.
Turn the guard on when those dependencies have been removed. A changed name, dropped path or return of a
flagged renderer in a guarded pack is an error. The inventory counts all paths in a flagged namespace, even
when some already use good components. A clean result conveys no visual judgement.

## Current recheck scope

The review inventory now contains 46,334 texture paths in 224 namespaces. The original count omitted
63 connected sheets selected outside the block folder by Mekanism and Mekanism Generators. Their 45 and 18
paths under ctm are now block inputs in both the planner and evidence tools. These files were already in
the packs. Another 39 Powah model/tile paths cover placed parts including cables, reactors and overlays.
The Powah book images stay outside this inventory. Three Refurbished Furniture misc sprites cover
electricity nodes and link tool boundaries on placed equipment.
This change places them under the same review and regression checks as the base faces.

Use the reports named recheck-*.md for the later inspections. The old thumbnail conclusions above remain
withdrawn. Run python Workshop/test_blocks.py to check the build routes, including both full sets of
contracted blocks in the dedicated-builder test.
