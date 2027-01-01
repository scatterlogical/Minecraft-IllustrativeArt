# Block migration review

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

## Verification checkpoint

The thumbnail reviews cover all block paths. The notes distinguish individual fixes and shared material
changes. Detailed visual comparisons were sampled. They do not certify every frame or model in Minecraft.
Keep the per-path register independent of this pack review. Its verified status requires individual evidence.
The Productive Metalworks pilot was rebuilt and both ZIP files match the previously tested versions exactly.

The 211 standard packs have dual-size raster checks, including animation geometry, 796 named state comparisons
and 1,647 paths in explicit distinctness groups. Checked 26,522 matching mod PNGs for alpha coverage.
The nine dedicated builders and three decorative packs have separate checks documented in their notes.

The full master rebuild started from the 93dd683 snapshot. Four late visual changes to Crystalix, Sawmill,
Mekanism Generators and Productive Trees passed separate 64x and 128x Inkscape builds. Verify the final
combined release with these four replacements before distributing. Run Build-All.cmd on this branch to
reproduce the release from scratch. Leave the existing vanilla packs and deployed profiles in place.

## Reproduce the contact sheets

After Build-All.cmd, run `python Workshop/reviews/evidence.py` from the repository root.
The offline report at `out/Block-Migration-Evidence.html` pairs the pack notes with the generated faces.
It uses the 128x standalone archive, falling back to 64x for Lite-only packs. No mod or donor ZIP is needed.
The report checks that the review count, register and archive path list agree. Search by namespace or texture key.
Hover over a thumbnail for its key and original export dimensions. Each page holds up to 192 textures.

The images are compressed previews. The block set fingerprint covers sorted paths, PNGs and metadata in
the selected standalone pack. The written observations apply to this migration, even if someone later rebuilds
the proof against newer artwork. Use the evidence identifiers in block-register.csv for per-path sign-off.
