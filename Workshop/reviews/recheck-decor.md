# Decorative packs | second inspection

Each entry describes local raster checks at 128x and 64x. The checks used pinned JARs verified against the SHA-256
values in Workshop/setup/sources.json, model and blockstate JSON, client classes inspected with CFR, and comparisons
against the original sprites and a local PureBDcraft 128x vanilla pack. The latter supplied visual references only.
The pack checks below accept the original JAR and the directory containing the 64x and 128x release directories.
No Minecraft client playtest was performed.

## XTones Reworked 1.1.1

All 546 blockstate files resolve to 545 cube models and two lamp models. I followed 549 texture references and read
FlatLamp's six facing choices, powered state, four-tick shutoff and XGlass's no-occlusion setup. There are no
Athena selections. The references included BDcraft stone, iron, white stained glass and redstone lamps.

The previous generator applied common patterns by ordinal. That lost the different meanings of the numbers in
each family. The recipe now selects an explicit drawing for each industrial variant and separate palettes for
the colour series. Shared masonry, rock, mesh, metal, relief, glass and hardware generators supply the surfaces.
The lamp keeps a common housing in both states. Its side uses just the final three UV rows as the model requires.

I compared 279 designs with original sprites at native output sizes, including all 256 industrial variants, each
colour family's representative, the base tile and all four lamp sprites. On the first pass I found repeated
artwork in Korp, Kryp, Lave, Reds, Reed and Tank, along with poor differentiation of dark and light variants.
I separated those designs, revised the Azur sockets and Sync grilles, and corrected a four-sided highlight on
a five-sided spiral. I inspected the changes again, five 2 by 2 repeats, the assembled powered and idle lamp
fronts with side strips, and the Glaxx tint range.

Packs/xtonesreworked/check_decor.py passed at both sizes. All 549 renders were distinct, all 12 lamp state
selections retained their facing and the lamp's changed pixels stayed inside the lens. All 16 Glaxx tints
remained translucent. Kryp 7 and 8 have a near-opaque source texel and no window. They remain solid.
The industrial designs are interpretations of the motifs. The remaining palette swaps were checked by raster
tests. Shader behaviour, placement and redstone timing still require client confirmation.

## Chisel Reborn 2.0.1

I inspected the 1,293 blockstates, the direct and connected texture paths and the 2,394 block model files.
EzReg and ChiselNeoforge assign glass to cutout and ice to translucent. Athena 4.0.6's GiantBlockModel selects
the four numbered cells by position. ConnectedBlockModel and CtmUtils select between five edge roles by
neighbourhood. These are different layouts even within the Array family. Reference materials included BDcraft
stone bricks, timber, carved stone, glass, ice, iron, diamond and gold.

The recipe now owns the connected composition and uses shared primitives for direct faces. The original item
and three menu drawings compared byte-for-byte equal as drawing instructions. I restored the missing No Border
edge roles, gave Array staggered masonry, fixed drifting plank counts and clipped overview cells individually.
I matched ice's 158 alpha, added broad reflections to polished blocks, separated the two coin faces and used
jagged offset spirals for the carved designs. A second visual pass revealed misplaced quadrant trim, unrelated
gear icons in the unused mosaic guides, detached glass lattice bars, buried dungeon bolts and distracting
highlights across the star fields. I corrected these and rechecked the affected designs. Giant variants now
take quadrants from one continuous drawing. The gear pair still uses the shared pitch and phase calculation.

I compared 367 native-size design examples against original sprites at both sizes. I checked all six giant
families assembled, the crimson plank strips frame by frame and the revised glass and CTM edges. The extra
colour versions and numbered grit variations were checked programmatically. The local pixel checks passed
for 5,050 block paths per size. Packs/chisel/check_athena.py checked 306 five-role sets, 133 giant mappings
and 26 sampled rail frames per size. Packs/chisel/check_direct.py verified 5,054 paths including the four
non-block files and retained openings on 67 glass sprites. The assembly previews use the JAR's slot order.
All camera directions, negative world coordinates and the client's interpolation remain untested in game.

## Chipped 4.0.2

I inspected 6,981 blockstates, the 9,839 block models and the original sprite families. ChippedClient sets the
render layers. SpecialLanternBlock and its models choose hanging and standing geometry. Athena 4.0.6 handles
the quarter tiles, carpet and pane edge choices, giant face parity and the caps on stacked pillars. I looked
at BDcraft ice, stonework, oak logs, planks, doors, glass, torches, lanterns, redstone lamps and iron before
comparing the corresponding Chipped designs.

The first inspection found incorrect coverage in the ice and lantern families and three near-opaque spruce door
halves. The stock ice split matters. There are 61 paths with uniform alpha 191 and 61 solid paths including
the connected cells and five associated particles. The recipe preserves both. The spruce halves remain closed.
The other door apertures use the source opening bounds to place the bars or glass. Door pairs now share a
continuous 128 by 256 composition. The lamp housings stay fixed when powered. The bowl lantern has separate
standing and hanging planes. The eight large lantern variants follow their own model islands. The seven benches
use 217 UV regions with separate drawing roles for the materials, tools, flowers, book, thread and kiln.
Inkscape comparisons exposed overflow on the bench timber. I added explicit local clipping and checked it again.

I inspected 956 representative family sprites at both native sizes beside the originals, plus 23 assembled
door styles, 26 trapdoor styles, 29 multiframe strips, giant and column assemblies and repeat views. The
second pass exposed sideways bark, undifferentiated warning marks, wood grain on metal, masonry on cloth,
torch artwork outside the model, a wheel-like web and incorrect mushroom spots. I revised these, adjusted
the glazed accents, reworked the stone courses and checked the affected designs again. A further pass
broke up the straight rows of fungi, restored brown and lead lattice bars and verified the ice alpha split.

Both sizes passed the local pixel checks over 12,040 paths and the distinctness checks. The 259 inventory
drawing instructions compared byte-for-byte equal with the earlier version. Packs/chipped/check_athena.py
verified 1,037 edge mappings, 48 border sets, 108 giant layouts and continuity at the middle of 282 pillar
sets. Packs/chipped/check_glass.py checked 32 glass designs. Packs/chipped/check_surfaces.py compared 694
door and trapdoor paths, 34 lanterns, 19 torches, 122 ice paths, seven benches and all 30 playback records
with the JAR. Colour swaps and repeated CTM combinations were checked programmatically. The native-size
review used representative materials for each family. It did not inspect every tint, every face on a 3D
bench or each possible neighbour combination in a running client.

## Shared drawing boundary

The initial Chisel and Chipped compositions called Workshop/fittings.cjs for transforms, rings, arrows and
wood swatches, and Workshop/finishes.cjs for dye and stone swatches and hand-drawn paving. Chipped also
used the cushion helper. I separated these drawing primitives into BlockGenerators/decor/geometry.cjs.
It selects named SVG and palette functions from Workshop/base.cjs and hand-drawn motifs and frame clips
from Workshop/forge.cjs. Shared timber, masonry, textile, foliage, hardware and spiral generators supply
the surfaces and detail. Neither block recipe invokes pack inventory artwork, colour-run tables, pose data,
texel bevels or the production fallback. I compared the ordered key, coverage and complete drawing output
before and after separating the helpers. SHA-256 matched over all 17,090 Chipped and Chisel recipes.
The dependency audit in Workshop/reviews/routes.cjs reported no flagged dependencies in the three packs.

### Chipped torch follow-up

The earlier shaft check missed two issues. PureBDcraft's standing and wall templates sample
separate cap islands that the held sprite does not have. The JAR routes lit and unlit states
to the same model on all five redstone varieties. ModBlocks registers RedstoneTorchBlock and
RedstoneWallTorchBlock, so both states are live. ChippedClient selects the cutout layer.

I redrew the 19 sprites using the original wood and flame pairings, separate signal crystals
and capped light sticks. Both orientations take their bands and caps from the continuous
item drawing. Ten multipart bindings select the existing on paths with the original rotations.
The first pass sampled the tip of the flame on the upper cap. I shortened the UV to stay
inside the flame and moved the light stick wall bracket onto the metal end of the tube.

I inspected the source, the held sprites, all 95 trial poses and the affected final pairs.
chipped-torches.cjs tested the 95 combinations against both actual archives. All 3,192 face
samples per size stayed in opaque regions. check_surfaces.py passed again. The full production
rebuild changed 19 existing PNGs and added 38 models and ten state bindings per pack. All
other archive entries were byte-identical. These comparisons use offline model projections.
Particle placement, light levels and redstone timing have not been checked in a game client.

### Chipped lantern and workbench follow-up

The occupancy check hid small gaps on the loom, cap corners and model walls. I compared Chipped 4.0.2
with the PureBDcraft lantern templates and the actual UVs. The ring lantern already has a physical
opening. A second hole in the drawing cut through its inner walls. I backed the metal, redrew the
windings, changed the botanist's drape and book to blue and green, and added paper curls and tassels.

Three hanging variants take the chain and cap from the pane. Their common parent omits the north
glass face. The wrought iron hook samples the lid. Four local child models now use the existing
dimensions, separate cap and chain UVs and complete panes. The tube faces now light up. On a second
comparison the checkered lantern looked identical to the burning coal from the front. I separated
iron lattice and embers, covered the lid UV required by PureBDcraft and moved the jar light off the cork.

I compared 90 poses from the source and both exports, inspecting changed views again after the second
build. Run chipped-lamps.cjs with the extracted assets directory and output PNG. Include the vanilla
reference pack's lantern parents in all trees and overlay the full Illustrated ZIP on the export trees.
The helpers now follow bare numeric face slots when the named texture exists. These are offline
projections. Client layer handling, numeric binding at runtime and actual illumination remain untested.

Relative to the torch checkpoint, each ZIP changed 34 lantern sheets and two bench sheets and added
four models. The other entries matched. check_surfaces.py and the 12,040-path recipe check passed.
check_uv.py found no gaps across 463 solid source regions. Its 152 partial or subpixel regions are
outside that count. That test uses stock geometry. The projections use the packaged models.
