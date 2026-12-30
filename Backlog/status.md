# Production status

## Wave 1 test build

The [path ledger](wave1.csv) accounts for all 490 original candidates in 129 namespaces.

| Batch | Namespaces assessed | Standalone packs per size | New texture paths |
| --- | ---: | ---: | ---: |
| 1a | 62 | 62 | 231 |
| 1b | 67 | 31 | 112 |

The build leaves 62 native resources alone. Review remains open for 63 interface layouts, 20 mesh UVs and
two sprite geometry checks. No empty packs ship. Each illustrated path is an original texture override.
All generated ZIPs are independent of donor packs. Nothing here disables existing remaps in a client.

Both resolutions passed offline export, decoding, nonempty cell, reference, animation and ZIP checks.
The contact sheets were reviewed at both sizes. The 343 paths use 313 distinct SVG inputs. Sharing a drawing
in source does not guarantee sprite sharing in game. Raw RGBA including all frames totals 32.875 MiB at 128x
and 8.219 MiB at 64x before mipmaps, packing or compression. These are estimates of asset size, not VRAM deltas.

The Full ObservedAtlas v1.7 snapshot matched the frame count and aspect ratio of 216 outputs.
127 outputs lacked observations. The snapshot predates this build and can include legacy replacements.
No installed JAR set or live client was available. Check animation timing, fluid tint, scrolling chains,
GUI scaling and equipped item rendering in the client. Recheck unknown versions and the Nameplates alpha.2
baseline against the installed versions. Use Workshop/inventory.py --mods to gather layout evidence.
Keep unresolved paths native until their bindings are known.

## Wave 2

Each row links to the path decisions for one batch. Run Workshop/Run.cmd with the batch ID.
Atlas counts compare frame count and aspect ratio against Full ObservedAtlas v1.7.
Unobserved artwork needs client verification. Timing and UV alignment are unverified in game.
The per-mod archives were checked against the combined build at both sizes.

| Batch | Packs | Illustrated | Native | Review | Atlas matches | Unobserved |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [wave2a](wave2a.csv) | 12 | 134 | 20 | 43 | 132 | 2 |
| [wave2b](wave2b.csv) | 14 | 252 | 4 | 32 | 224 | 28 |
| [wave2c](wave2c.csv) | 3 | 560 | 0 | 0 | 560 | 0 |
| [wave2d](wave2d.csv) | 3 | 1323 | 0 | 18 | 1323 | 0 |
| [wave2e](wave2e.csv) | 3 | 800 | 51 | 2 | 800 | 0 |
| [wave2f](wave2f.csv) | 1 | 3635 | 0 | 0 | 3635 | 0 |
| [wave2g](wave2g.csv) | 1 | 11432 | 0 | 879 | 11432 | 0 |
| **Wave 2** | **37** | **18136** | **75** | **974** | **18106** | **30** |

Run `Workshop\Run.cmd wave2` to reproduce the combined packs and the 74 individual ZIPs.
The full build reproduced every individual archive from the seven batches byte for byte.
Both resolutions were reviewed on thumbnail sheets. The gallery contains 15517 distinct PNGs per size.
Raw RGBA totals 1148.69 MiB at 128x and 287.17 MiB at 64x, including all frames before mipmaps and compression.
These numbers describe the new files only. They cannot predict a client's VRAM change.

For an in-game check, disable overlapping remap packs. Compare Chisel connected glass, wood, masonry and
random grids in groups and as single blocks. In Chipped check the bordered raw metals, CTM seams,
door halves, trapdoor transparency and glass against day and night backgrounds. Also check storage
tiers in EMI, light states and moving fluid surfaces. The atlas snapshot cannot verify these behaviours.

## Wave 3

Each row links to the path decisions for one batch. Run Workshop/Run.cmd with the batch ID.
Atlas counts compare frame count and aspect ratio against Full ObservedAtlas v1.7.
Unobserved artwork needs client verification. Timing and UV alignment are unverified in game.
The per-mod archives were checked against the combined build at both sizes.

| Batch | Packs | Illustrated | Native | Review | Atlas matches | Unobserved |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [wave3a](wave3a.csv) | 1 | 2755 | 1 | 636 | 2755 | 0 |
| [wave3b](wave3b.csv) | 2 | 1198 | 49 | 307 | 1198 | 0 |
| [wave3c](wave3c.csv) | 1 | 1980 | 41 | 476 | 1980 | 0 |
| [wave3d](wave3d.csv) | 7 | 669 | 1 | 89 | 669 | 0 |

Wave 3 adds 6602 illustrated paths in 11 standalone packs. At that point the queue contained
27528 candidate paths across 163 namespaces. See the linked CSVs for paths left native or awaiting review.

Check orchard leaf tint, staged fruit and door alignment in the client. Test furniture with connected
drawers and shelf overlays. The Design n Decor medium and large containers assume a 4 by 4 layout
from the atlas dimensions, with repeated panels. Verify connected vault faces and catwalk cutouts.
Check Macaw's door and shutter transparency, particularly with shaders.

## Wave 4

Each row links to the path decisions for one batch. Run Workshop/Run.cmd with the batch ID.
Atlas counts compare frame count and aspect ratio against Full ObservedAtlas v1.7.
Unobserved artwork needs client verification. Timing and UV alignment are unverified in game.
The per-mod archives were checked against the combined build at both sizes.

| Batch | Packs | Illustrated | Native | Review | Atlas matches | Unobserved |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [wave4a](wave4a.csv) | 1 | 604 | 1 | 848 | 604 | 0 |
| [wave4b](wave4b.csv) | 1 | 921 | 0 | 70 | 921 | 0 |
| [wave4c](wave4c.csv) | 1 | 795 | 0 | 131 | 787 | 8 |
| [wave4d](wave4d.csv) | 8 | 971 | 0 | 53 | 971 | 0 |
| [wave4e](wave4e.csv) | 8 | 487 | 0 | 115 | 487 | 0 |
| [wave4f](wave4f.csv) | 1 | 493 | 0 | 737 | 490 | 3 |
| [wave4g](wave4g.csv) | 8 | 641 | 9 | 131 | 641 | 0 |
| [wave4h](wave4h.csv) | 10 | 454 | 1 | 114 | 454 | 0 |
| [wave4i](wave4i.csv) | 2 | 521 | 0 | 229 | 512 | 9 |

Wave 4 covers 8326 candidate paths in 40 mods. It adds 5887 illustrations at each resolution.
The 20 unobserved paths are status effects. The 2428 review paths and 11 native paths keep the
underlying assets. The queue now has 19202 candidates across 123 namespaces, excluding review work.

The master build includes 190 packs and 35073 PNG paths per size. The 64x and 128x versions
are alternatives. Check track junctions, connected faces, hanging signs, layered equipment,
compass direction and crop stages in game. The automated checks cannot verify model alignment.

A pack can include a distinct.json file listing groups of texture paths that must render differently.
The verifier compares decoded pixels within each group at both resolutions. Other artwork can be reused.

## Wave 5

Each row links to the path decisions for one batch. Run Workshop/Run.cmd with the batch ID.
Atlas counts compare frame count and aspect ratio against Full ObservedAtlas v1.7.
Unobserved artwork needs client verification. Timing and UV alignment are unverified in game.
The per-mod archives were checked against the combined build at both sizes.

| Batch | Packs | Illustrated | Native | Review | Atlas matches | Unobserved |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [wave5a](wave5a.csv) | 7 | 559 | 1 | 372 | 543 | 16 |
| [wave5b](wave5b.csv) | 3 | 770 | 0 | 469 | 757 | 13 |
| [wave5c](wave5c.csv) | 9 | 556 | 0 | 331 | 517 | 39 |
| [wave5d](wave5d.csv) | 5 | 155 | 0 | 690 | 146 | 9 |
| [wave5e](wave5e.csv) | 1 | 723 | 0 | 202 | 704 | 19 |
| [wave5f](wave5f.csv) | 1 | 634 | 1 | 430 | 633 | 1 |

Wave 5 covers 5893 candidate paths across 26 mods. The 3397 illustrated paths include 3300 matches
and 97 status effects absent from the atlas capture. The other 2494 review paths and two native
paths keep their existing resources. This leaves 13309 queued candidates across 97 namespaces,
excluding the review backlog. The full build contains 216 packs and 38470 PNG paths per resolution.

Client checks for this wave include yellow archwood leaf tint, spell and equipment layers, rod and
compass directions, Tempad charge placement, NeoVitae casings and Twilight Forest moon phases.
The animated yellow archwood logs, most Relics equipment and the Waystones model sheets still
use their original textures. The per-batch CSVs list the individual decisions.

## Wave 6

Each row links to the path decisions for one batch. Run Workshop/Run.cmd with the batch ID.
Atlas counts compare frame count and aspect ratio against Full ObservedAtlas v1.7.
Unobserved artwork needs client verification. Timing and UV alignment are unverified in game.
The per-mod archives were checked against the combined build at both sizes.

| Batch | Packs | Illustrated | Native | Review | Atlas matches | Unobserved |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [wave6a](wave6a.csv) | 1 | 324 | 0 | 265 | 324 | 0 |
| [wave6b](wave6b.csv) | 2 | 653 | 0 | 345 | 652 | 1 |
| [wave6c](wave6c.csv) | 4 | 458 | 0 | 461 | 458 | 0 |
| [wave6d](wave6d.csv) | 10 | 410 | 0 | 194 | 352 | 58 |
| [wave6e](wave6e.csv) | 2 | 422 | 0 | 102 | 422 | 0 |
| [wave6f](wave6f.csv) | 4 | 268 | 0 | 88 | 268 | 0 |

Wave 6 adds 2535 illustrated paths across 23 mods. Of the 3990 candidates, 1455 retain their original
resources pending review. The queue now contains 9319 candidates across 74 namespaces, excluding review work.
The new images alone total 158.44 MiB at 128x and 39.61 MiB at 64x as raw RGBA before mipmaps or compression.
These figures do not measure client VRAM usage.

The master build produced 239 packs and 41005 PNG paths per size. All 46 Wave 6 standalone archives
matched their batch and master copies byte for byte. Both combined builds preserved the assets of the
individual packs and the 922 atlas source entries.

Of 2535 new paths, 2476 matched the captured frame count and aspect ratio. The 59 unobserved paths
include all 30 Dash Panels textures, all 27 Let It Walk textures and the Incognito and Suffocation icons.
Client checks should cover those first, then Railcraft gauge joins, Just Dire Things canister layers,
Create control surfaces and the transitions between illustrated machine faces and original active animations.

## Wave 7

Each row links to the path decisions for one batch. Run Workshop/Run.cmd with the batch ID.
Atlas counts compare frame count and aspect ratio against Full ObservedAtlas v1.7.
Unobserved artwork needs client verification. Timing and UV alignment are unverified in game.
The per-mod archives were checked against the combined build at both sizes.

| Batch | Packs | Illustrated | Native | Review | Atlas matches | Unobserved |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [wave7a](wave7a.csv) | 1 | 312 | 1 | 71 | 312 | 0 |
| [wave7b](wave7b.csv) | 1 | 712 | 0 | 478 | 709 | 3 |
| [wave7c](wave7c.csv) | 1 | 226 | 0 | 563 | 214 | 12 |
| [wave7d](wave7d.csv) | 1 | 216 | 0 | 138 | 216 | 0 |
| [wave7e](wave7e.csv) | 1 | 157 | 0 | 229 | 157 | 0 |

Wave 7 adds 1623 illustrated paths across five mods. Of 3103 candidates, 1479 retain their original
resources pending review. MerryMaking's intentionally blank texture remains native. The remaining
queue has 6216 candidates across 69 namespaces, excluding review work. The new images total 101.44 MiB
at 128x and 25.36 MiB at 64x as raw RGBA before mipmaps and compression. Client VRAM usage is unmeasured.

The master build produced 244 packs and 42628 PNG paths at each resolution. All ten Wave 7 independent
archives matched the batch and master copies byte for byte. Both combined archives preserved the
individual assets and all 922 atlas source entries.

Of 1623 new paths, 1608 matched the captured frame count and aspect ratio. The remaining 15 are status
effects from Supplementaries and Cataclysm absent from the capture. In-game checks should also cover
MerryMaking garland and wreath alignment, Supplementaries displays and turntables, Cataclysm trap states,
SecurityCraft glass and scanners, and Draconic Evolution bow layers. No in-game checks have been run here.

## Wave 8

Each row links to the path decisions for one batch. Run Workshop/Run.cmd with the batch ID.
Atlas counts compare frame count and aspect ratio against Full ObservedAtlas v1.7.
Unobserved artwork needs client verification. Timing and UV alignment are unverified in game.
The per-mod archives were checked against the combined build at both sizes.

| Batch | Packs | Illustrated | Native | Review | Atlas matches | Unobserved |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [wave8a](wave8a.csv) | 6 | 243 | 0 | 35 | 172 | 71 |
| [wave8b](wave8b.csv) | 7 | 188 | 0 | 455 | 188 | 0 |
| [wave8c](wave8c.csv) | 5 | 235 | 0 | 198 | 235 | 0 |
| [wave8d](wave8d.csv) | 4 | 274 | 0 | 669 | 274 | 0 |
| [wave8e](wave8e.csv) | 6 | 219 | 0 | 113 | 219 | 0 |
| [wave8f](wave8f.csv) | 13 | 129 | 9 | 1064 | 114 | 15 |
| [wave8g](wave8g.csv) | 2 | 10 | 0 | 18 | 10 | 0 |

Wave 8 assessed 3859 paths across 45 namespaces. Of 1379 static candidates in the standard item,
block and effect folders, 1288 received illustrations, nine stay native and 82 need review.
Those 82 include gate overlays, model sheets, connected tiles, fluids and technical placeholders.
Simple Magnets and Trash Cans contribute another ten sprites outside the standard folders.

The 1298 new paths total 81.13 MiB at 128x and 20.28 MiB at 64x in raw RGBA before mipmaps and
compression. Client VRAM usage is unmeasured. Across all folders in this wave, 2552 paths retain
their original resources pending review. The separate queue has 2357 paths across 24 namespaces,
including 1002 ATM quest pictures. No standard static item, block or effect candidates remain queued.

All seven batches were rendered and visually reviewed at both sizes. Of the new paths, 1212 matched
the captured frame count and aspect ratio. The other 86 were absent from the capture, including 42
from Vegan Delight and 22 from Gastronomancy. In-game testing is still needed for Aquaculture fish
buckets, PneumaticCraft armour overlays, KubeJS bucket tint, Exposure frames and Energy Meter joins.

The master build produced 287 packs and 43926 PNG paths per size. All 86 independent Wave 8 archives
matched their batch and master copies byte for byte. Both combined archives passed CRC checks and
preserved the individual assets and all 922 atlas source entries.

## Wave 9

Each row links to the path decisions for one batch. Run Workshop/Run.cmd with the batch ID.
Atlas counts compare frame count and aspect ratio against Full ObservedAtlas v1.7.
Unobserved artwork needs client verification. Timing and UV alignment are unverified in game.
The per-mod archives were checked against the combined build at both sizes.

| Batch | Packs | Illustrated | Native | Review | Atlas matches | Unobserved |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [wave9a](wave9a.csv) | 3 | 139 | 8 | 15 | 0 | 139 |
| [wave9b](wave9b.csv) | 4 | 197 | 4 | 12 | 0 | 197 |
| [wave9c](wave9c.csv) | 3 | 112 | 4 | 58 | 0 | 112 |
| [wave9d](wave9d.csv) | 2 | 106 | 6 | 4 | 0 | 106 |
| [wave9e](wave9e.csv) | 5 | 105 | 14 | 99 | 10 | 95 |

The five new batches add 659 paths across 17 packs. Another [420 controls](controls.csv) ship inside
21 existing packs. Those paths moved from review to illustrated in their original batch CSV files.
Earlier wave summaries record the counts at the time of each release. Build-All.cmd includes both
groups. Workshop/Run.cmd wave9 rebuilds the five new batches only. Use the listed mod or original
batch ID for an existing pack.

The 1079 new sprites were visually reviewed in pairs at 128x and 64x. They total 66.875 MiB and
16.719 MiB respectively as raw RGBA before mipmaps, packing or compression. Client VRAM is unmeasured.
Both sizes passed 226 groups of state checks. All 170 nine-slice panels have an opaque, uniform
centre and scaling metadata. The atlas capture includes only ten of the new sprites, all matching.
The other 1069 paths were not observed. No Minecraft client was run.

Client checks should cover JEI and Olympus panel scaling, light and dark text contrast, tooltip font
spacing, voice mute status, camera timers, waypoint tinting and equipment slot placement. Uncertain
sheets and overlays remain in review. Original brand marks and technical helpers remain native.

Seven unassigned namespaces have 1474 candidates, including 1002 ATM quest pictures. This count
excludes review paths in assigned packs, including 188 in the five batches above.

Across all assigned waves, 522 paths under gui/sprites/ remain in review. These include HUD meters,
progress animations, skin portraits, camera overlays and machine-specific controls.

The master build produced 304 packs and 45005 PNG paths at each size. After the hover and padding
pass, the 38 affected packs were built independently and the combined archives regenerated with the
master combiner. Every pre-existing asset was checked against the previous release by content.
Silent Gear and Metalworks regenerate ZIP timestamps. Their contents were unchanged.
Both combined archives passed CRC checks and preserved all 922 atlas source entries.

## Wave 9 - creatures, armour and entity UVs

The earlier GUI pass remains in place. The [sheet ledger](surfaces.csv) maps each new texture
to its mod, original production batch and layout. Build with Build-All.cmd or run
`python Workshop/produce.py <namespace>` for an individual mod.

| Group | New paths per size |
| --- | ---: |
| Productive Bees, 59 species with four states each | 236 |
| Humanoid armour, 18 layer pairs | 36 |
| Critters and Companions, including variants and accessories | 138 |
| Signs and hanging signs | 364 |
| Single and double chest sheets | 61 |
| Aquaculture | 32 |
| Boats, chest boats and elytra | 32 |
| Total across 17 packs | 899 |

Geometry references include JDKDigital/productive-bees (dev-1.21.0) and
bonsaistudi0s/CrittersAndCompanions (1.21.1/main) entity geometry, TeamMetallurgy/Aquaculture
(AQ2-1.21.1) AquaItems and client models, and the vanilla renderer and model layouts.
Bee colours use the builder's Full-BeeTint report. Upstream branch checks do not establish an
exact match to installed jars. The observed atlas covered 61 chest sheets, all matching.
The remaining 838 sheets had no observation in that report.

Both sizes were rendered and inspected offline. The isolated surface test checks ledger consistency,
rendering without fallback art, distinct groups and archive contents. The incremental release check
rebuilt affected packs, reused unchanged packs and compared the master output against all 304 packs.
Each size contains 45904 PNG paths and 922 atlas sources. Pre-existing assets were unchanged.
The new sheets total 43 MiB at 128x or 10.75 MiB at 64x in decoded RGBA before mipmaps and packing.
These are pixel budgets, not measured client memory usage.

Client checks remain for bee state changes, creature overlays, armour seams, paired chest lids,
hanging sign chains, boat oars and folded wings. At this pass 2868 candidates remained for review
across entity, armour and trim directories in assigned packs plus the Shiny and Placebo queues.
Custom layouts such as Ice and Fire dragon armour retain their original textures pending UV checks.

## Wave 10 - remaining gaps and visual refinement, Chipped

Rebuild with `python Workshop/produce.py chipped` or the master build. The original
[wave2g inventory](wave2g.csv) still owns these paths. The four lists in Packs/chipped
choose the new renderers without registering Chipped twice.

| Source list | Additions | Scope |
| --- | ---: | --- |
| harvest.json | 278 | Crops, carvings, foliage, bone and ground materials |
| craft.json | 403 | Joinery, masonry, ironwork, glazing, lighting and furnishings |
| garden.json | 140 | 132 plants and eight special lantern item icons |
| lights.json | 37 | Nine animated stems, 20 animated lanterns and eight special lantern sheets |

All 858 additions matched the observed frame counts and aspect ratios. Both sizes were
rendered and inspected in batches. No new sheet duplicated another Chipped sheet at either size.
The [Chipped 4.0.2 resources](https://github.com/terrarium-earth/Chipped/tree/1.21.1/common/src/main/resources/assets/chipped)
supplied lantern face coordinates and animation timing. Both exports matched all 29 animation
metadata records. Stems interpolate at ten ticks per frame. Lanterns use eight ticks except
the ordinary iron bowl lantern, which uses two. All drawings are generated from text.

The full Chipped build includes 12301 of 12311 paths. The atlas report matched 12290 and had
no observation for 11 older paths. No mismatches. Remaining review includes seven workbench
sheets with model-specific cutouts, their GUI, flowered crimson roots and high nether sprouts.
The last two were observed at 128 by 256. Verify their mapping before overriding them.

The added sheets contain 934 frames, or 58.38 MiB at 128x and 14.59 MiB at 64x as decoded
RGBA before compression or mipmaps. Client memory use is unmeasured. Check hanging and standing
lanterns, tube transparency, doors, iron bars, vines and plant placement in game.

The incremental master build reused 303 unchanged packs and rebuilt Chipped. Existing Chipped
files matched the prior release byte for byte. The combined archives passed CRC checks, matched
all individual assets and preserved 922 atlas entries with 46762 PNG paths per resolution.

## Wave 10 - cross-mod artwork and refinement

Seven batches added 2032 texture paths across 40 namespaces. Better Combat and Integrated
Tunnels are new standalone packs in wave10g. Existing packs retain their original batches.

| Batch | Paths | Work |
| --- | ---: | --- |
| 10e | 456 | Design n' Decor, 390 connected sheets and 66 scrolling belt strips |
| 10f | 617 | Particle sprites across 32 mods |
| 10g | 271 | Better Combat trails, Integrated Tunnels parts and aspects, Apothic Enchanting glyphs |
| 10h | 360 | Draconic Evolution modules, Integrated Dynamics parts and aspects, FTB Library icons |
| 10i | 73 | Animated items with 365 physical frames across five mods |
| 10j | 53 | Twilight Forest and Supplementaries map decorations |
| 10k | 202 | HUD, filter and portrait sprites across five mods |

Both resolutions were rendered and reviewed in batches. ObservedAtlas matched 980 new paths
with zero mismatches. The other 1052 were absent from the capture. Check particle sequences,
trails, glyphs, map markers and HUD alignment in game. Ordinary particles assume square cells.
HUD dimensions preserve upstream ratios. Half sprites and the cannon reticle passed alpha checks.
Explicit animation sequences count repeated playback steps while indices address physical cells.

Connected sheets use 64px tiles in the 128x build and 32px tiles in the 64x build to limit memory.
Check corners, seams and belt motion in game. Added decoded RGBA totals are 431.49 MiB at 128x
and 107.87 MiB at 64x before mipmaps, compression and atlas packing. VRAM impact is unmeasured.

The incremental master build rebuilt 40 packs and reused 266 unchanged packs. Each resolution
passed CRC checks and matched all standalone assets, with 922 atlas sources and 48794 PNG paths
across 306 packs. Previously shipped assets in rebuilt packs were byte-identical.

Run python -m unittest discover -s Workshop and node Workshop/test_connections.cjs for regression checks.
Queued namespaces remain allthetweaks, atm, laserio, placebo and shiny. Individual pack review
lists still include model-specific artwork, overlays and interface sheets.

## Wave 11 - final queued namespaces and specialised artwork

Six batches added 524 texture paths across 13 namespaces. All five remaining queued namespaces
now have standalone packs. The queue is empty, but the review lists still contain 9872 entries
across 213 namespaces. Review entries can include assets best left native.

| Batch | Paths | Work |
| --- | ---: | --- |
| 11a | 28 | 17 Placebo wings, 10 ATM button sheets and the 11-frame AllTheTweaks Greg Star |
| 11b | 42 | 36 Shiny entity skins and 6 LaserIO diagrams |
| 11c | 154 | 96 Relics ability icons and 58 Integrated Dynamics aspects |
| 11d | 239 | 134 FTB Library and 105 Quark portraits |
| 11e | 30 | 9 FTB Quests shapes with three layers each and 3 interface icons |
| 11f | 31 | 229 physical frames for Cataclysm, Ender IO and Theurgy items |

Placebo covers all 17 inventoried paths. LaserIO keeps 11 instructional screenshots native.
ATM has 1002 quest images in review and retains its logo. AllTheTweaks has 15 paths in review
and 16 native. Shiny has 186 remaining paths in review. FTB Quests retains its invisible node.

Both scales passed batch renders and visual review. Additional checks covered wing UV symmetry
and unused space, distinct menu button states, neutral quest masks and animation timing.
ObservedAtlas matched 32 paths with zero mismatches. The other 492 were absent from the capture.
Check entity UVs, wing motion, menu labels and quest tinting in game. Added decoded RGBA totals
are 46.96 MiB at 128x and 11.74 MiB at 64x before mipmaps, compression and atlas packing.
Actual VRAM impact and in-game appearance remain untested.

The incremental master build rebuilt 13 packs and reused 298 unchanged packs. Both combined
archives passed CRC checks and matched all standalone assets and 922 atlas sources per scale.
Each resolution contains 49318 PNG paths across 311 packs. Earlier artwork was byte-identical.
