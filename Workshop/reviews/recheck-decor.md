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
