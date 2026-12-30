# Illustrated packs | 31 December 2026

The release contains 365 independent packs at each of 64x and 128x for Minecraft 1.21.1. The
[archive inventory](standalone.csv) gives the texture count, byte length and SHA-256 of every inner ZIP.
Extract the outer distribution archives once. Keep individual ZIPs intact. Choose one size for an installed
mod and place it above competing remaps and Moonlight's merged pack. The latter can override five
Supplementaries textures. Do not install the historical test mod pool into a live instance.

## A. Artwork and scope

The frozen source pool uses the [reference setup](../../setup/README.md) at Scatternauts revision 938670be.
There are 512 current JARs, five historical dependencies, an overlay containing 137 KubeJS resources and
298 distinct embedded archives. The scope check excludes the minecraft and realms namespaces.

| Disposition | Paths per size |
| --- | ---: |
| Illustrated in active inputs | 75,770 |
| Retained native in active inputs | 1,023 |
| Total active | 76,793 |
| Illustrated only in historical inputs | 109 |
| Total packaged | 75,879 |
| Unclassified | 0 |

The 1,023 native decisions include indexed palettes, transparent passes, fonts, logos, documentation images,
Scatternauts illustrations and 139 loose cells replaced by the Uru animation strip. The 1,002 excluded ATM
quest images and three branding or reference entries are outside this inventory. The source manifests and
[native decisions](../../audit/native.json) supply the reasons. The verification command also writes scope.csv.

The visual pass used 53 paired contact sheets with 103,881 paired samples, including animation cells.
All paths and cell counts in that index were checked against the final build. Subsequent edits were
inspected on separate change sheets. Thumbnails served as the first pass, with enlarged reviews of flagged
details, interfaces and placed scenes. Coverage by sheet does not imply full-size inspection of each pixel.

## B. Archive and rendering checks

The strict audit found a source for every packaged path and reported zero replacement errors. Minecraft's
NativeImage decoded all 151,758 exported textures. All independent archives matched the corresponding
combined resources, including the ordered atlas source lists. All 59 Python unit tests passed across
Workshop, audit, probe, world and qa. The connection and item variant tests also completed.

| Check | Result |
| --- | --- |
| Model face regions | 166,758 tested, zero newly empty, 106 targeted face checks across the two sizes |
| Coverage differences | 350 regions across 92 images, inspected in stock and both releases |
| Metadata | 213 changes including 170 GUI variants and 43 explicit Fusion layouts, zero dropped sections |
| Playback | 31 classified frame or timeline repairs, including 20 rectangular strips |
| Source comparison | All 7,100 GUI PNGs matched independent Inkscape renders byte for byte |
| Panels per size | 1,146 sheets, 7,947 regions, 676 targeted slots and 147 control states |
| Additional checks per size | 1,519 slot borders, 2,946 UV sheets, 1,402 skin sheets, 236 glass cutouts |
| Connected models per size | 989 Chipped and 306 Chisel slot sets, 48 bordered families, 32 dyed glass variants |
| Canopies per size | 151 species palettes and 10 neutral masks, plus separately authored animations |

The [parent and provider analysis](parent-summary.json) traced 653 flagged textures. No unresolved parent
was owned by this release. Five upstream model files contain trailing content. Of 127 competing texture
providers, 125 were identical. Both other cases were reviewed. Upstream missing models, optional integrations,
alpha thresholds, custom renderers and runtime-generated resources remain relevant when diagnosing a new client.
The scan lists 11,062 unbound class candidates. This is a heuristic count, not a count of broken textures.

## C. Live checks

All captures used isolated NeoForge 21.1.265 clients. The [primary comparison](world-summary.json) covers
19 groups, 175 ordinary placements, 64 extra block arrangements, 12 mobs, 20 armour poses, four door states
and four lighting states. Repeated captures cover fluids, glass, layouts and spells. The [tank checks](tanks.tsv)
compare three frames of each fluid against a static neighbour. The [inspection ledger](inspected.tsv) records
SHA-256 and visual observations for every stock, 64x and 128x frame, including a separate inventory world.

* Each condition produced 120 primary frames and one world inventory frame, for 363 checked screenshots.
  The two extra stacks were the Exposure interplanar projector and Just Dire Things pocket generator.
* Per resolution, the combined placed tests used 86 different archives and traced 351 distinct selected
  resources. All 281 missing-sprite references also occurred in stock default-model queries. None came
  from the placed tests. Domum dark brick selected a different stock material, preventing a direct colour
  comparison. Occultism otherglass was intentionally invisible.
* The [interface-only changes](ui_changes.tsv) list every accepted difference in a retained capture ZIP.
  We compared the complete entry sets and decompressed contents. Changes were limited to untraced GUI
  and JEI PNGs. We repeated the affected in-world tests for non-interface changes.
* The inventory plan compared 2,673 items and 39,081 block states. There were 107 stock flags, zero
  new ones at either size, and all 15 targeted atlas entries were present. A separate reload plan checked
  1,209 resources twice per size.
* The GUI client drew 1,621 textures in 3,186 draws on 122 pages per size after two reloads. Both
  resolutions passed. The offline gallery combines 244 pages and 608 embedded images, including the
  default stack contact sheet. Image integrity and controller behaviour were checked locally.

The generated first-pass list is a diagnostic index. It has 780 entries on this build, including optional
models and non-placeable paths. The client captures above sample actual renderer behaviours. They do not
cover every diagnostic entry, interactive screen, animation tick, NBT or component value, shader combination,
or a synchronized multiplayer Scatternauts session.

## Reproduce

Use the [bootstrap and mod pool instructions](../../setup/README.md). From the repository root, install
Node, Sharp and Inkscape, make the prepared client available as probe-client and run the following.

~~~bat
call Build-All.cmd
call Workshop\qa\Verify.cmd
python Workshop\review.py out\all out\sheets --size 24 --columns 38 --rows 52 --frames
python Workshop\qa\bundle.py out\all out\distribution
~~~

The Windows launcher accepts a fresh output directory as its optional argument. On other systems run
`python Workshop/qa/verify.py probe-client out/verification`. The component checks were run on Linux.
The Windows wrapper was not run here. For the opacity review, run the following after verification.

~~~bat
python Workshop\audit\review_regions.py out\verification\audit probe-client\pool out\all out\regions
node Workshop\audit\region_sheet.cjs out\regions
~~~

Follow the [inventory, GUI and reload plans](../../probe/README.md) and the
[world comparison](../../world/REVIEW.md). Use separate output folders for all runs. For the world tests,
use the three-sample option for fluids, glass, layouts and spells. Compare the inventory scene separately.
With the primary comparison in out/qa and the inventory scene comparison in out/active-stacks, run the following.

~~~bat
python Workshop\probe\gui_pairs.py out\gui64\batch-000 out\gui128\batch-000 out\control-sheets
python Workshop\qa\gallery.py out\review.html out\qa out\active-stacks ^
  --gui out\gui64\batch-000 out\gui128\batch-000 --items out\cells\items.png
python Workshop\qa\check_gallery.py out\review.html
~~~

## Distribution fingerprints

These SHA-256 values identify the outer archives of individual ZIPs.

~~~text
723c0f3a56b98a85cfbec278059dfeb84651a8a8d9c5614179ad7a666f908e8e  Illustrated-Individual-64x.zip
ba22824723d6f9f6ac555e19bea8fb149a19ef8d31627b83e3f82c97f15d0d80  Illustrated-Individual-128x-A-I.zip
bbc7023d5ce59eadc789d88568e36258d5e50caeec6786122372ac1dfc9e55e1  Illustrated-Individual-128x-J-Z.zip
~~~
