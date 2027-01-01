# Decorative packs

I checked the mod textures and model data from the pinned Chipped 4.0.2, Chisel 2.0.1 and XTones Reworked 1.1.1
JARs. I compared 80 evenly spaced originals and renders per pack, then examined doors, workbenches, glass,
gear pairs, plank edges and XTones motifs at larger sizes. I reviewed the final set as thumbnail sheets covering
all 17,639 block paths. Those sheets use the first frame for animated textures. Small thumbnails reveal groups
with the wrong material or transparency more readily than individual bad pixels.

I rasterised the recipes independently with Sharp at 128x and 64x. I checked frame counts and playback against
the original metadata and checked the generated SVGs for duplicate element IDs. I ran the existing Athena and
glass tests against temporary ZIPs made from those renders. The ZIPs used the original animation metadata after
comparison with the recipes. I did not test in Minecraft, so neighbour selection, moving parts and model lighting
still need an in-game check.

## Chipped | 12,040 block paths

The first leaves were too solid, including the gold cherry variants. Replaced them with layered, cut-out foliage.
Several doors had panels across their window openings. Classified the originals by opening size and position and
reworked the openings and bars. Added continuous backing under opaque blocks. The first frame of the clear
leaded-glass set is intentionally empty, matching the original. A tiled stone brick check showed a continuous bond.

Both sizes passed checks for 989 Athena slot sets, 48 bordered families, 32 glass designs and the declared groups
of distinct variants. All 30 animation definitions matched. The seven workbench sheets use 217 distinct model UV
regions. Wood and metal parts follow those regions, but small props such as flowers and bottles are simplified.
Ice is more translucent than stock. Sixteen lantern textures and three spruce door halves use solid backing
where the originals have some transparency. Check their model edges in game.

## Chisel | 5,050 block paths

The initial opaque strips had hairline gaps. Added continuous backing and rechecked the horizontal oak repeat,
crimson log borders, chaotic stone and bubble glass. Replaced the two decorative gear arrangements with
paired wheels using the shared tooth pitch and phase. Rechecked the meshing and cleared duplicate SVG IDs.

Both sizes passed 306 Athena slot sets and 26 rail frame checks. The direct check covered all 5,054 sprites
including the four non-block entries. All 67 tested glass sprites retained openings. All five animated block
definitions matched. Connected trim can still depend on the in-game neighbour resolver.

## XTones Reworked | 549 block paths

The initial renderer reused the same sequence of designs across families. The original catalogue showed that
some families change colour by index while others change the geometry. Replaced the common sequence with
family-specific choices and compared the full index grid. The skull face in Zkul, panel centres in Zech, grid
and inset variations in Tank and the Zest repeat now read separately. Glaxx now has 16 low-opacity panes.
The other 533 drawings are opaque, including two Kryp and one flat lamp source with minor transparency.
