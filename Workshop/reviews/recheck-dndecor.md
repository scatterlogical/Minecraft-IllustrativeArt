# Design n' Decor 2.2b

The 2,469 block drawings use shared SVG components for machining, metalwork, straps, glazing, stone, wood
and foliage. Block recipes select the model parts and placements. I removed the old block layout and pose
data. The inventory belt connector still returns byte-identical drawing instructions. The 27 native templates
in .new and temp remain untouched. None was referenced by a model.

## Source and drawing

I checked the pinned DnDecor and Create 6.0.10 JARs. I inspected blockstates and model parents, resolved the
explicit UV rectangles including inherited Create geometry, and inspected the OBJ materials and V coordinates
of flywheels and crushing wheels. I followed DnDecorBlocks, DnDecorSpriteShifts, DyedContainerCTBehaviour,
BlockPattern and Create AllCTTypes for the connection maps. The shared topology component reads the
neighbourhood indices from Workshop/connections.cjs and draws its own cells with explicit clipping.

I checked FullBeltRenderer, DnDCogwheelRenderer and its visual, plus the boiler, breaker, stepped lever and
text plate renderers. The industrial cog models supply four and eight opposed tooth pairs at 45 and 22.5
degree spacing. I kept the teeth on their model bars and left phase and motion to Create. The display
board parent references singular block/display_board, absent in the JAR. The coloured children replace
that slot and the particle with their own existing plural-path sprites. I left the key set intact.

The visual comparisons used the original sprites and local vanilla BDcraft material examples including iron,
gold, bars, glass, lamps, lanterns, quartz, masonry, logs, planks and doors. No reference archive is needed
for drawing. I inspected 250 representative design paths at both native resolutions, using occupied tiles
for connected sheets. I checked nine assembled connected examples, ten full-length belt strips and all
25 pairs of lit and unlit lamps. Seventeen SVGs compared closely in Sharp and Inkscape. Mean absolute
channel differences after compositing on grey were below 0.05 on a 0 to 255 scale.

## Corrections and checks

I replaced an accidental grain head on the rubber sapling with curved branches and leaves, restored the
missing rear display-board strip, differentiated the two beam flanges, and redrew the bond and herringbone
courses. In the assembled view the large girder had bolts floating at internal joins. I moved the studs to
the perimeter and widened thin borders that blended away at 64x. I checked the changed faces again.
Create never selects slot 7 on the packed mud cap sheet. The source has a 12-pixel smear there which the
drawing leaves transparent.

Both sizes passed alpha and aspect checks on 977 solid and 1,492 cutout drawings. The coverage test sampled
3,408 explicit model rectangles across 662 live paths. Slot checks covered 283 eight-by-eight sheets,
619 four-by-four sheets including 520 storage faces, and 29 two-by-two sheets. The eight-by-eight sheets
also passed the cardinal border checks. All 66 scroll strips repeat at the renderer offsets of 0.375 or
0.5 of the sprite height. Each lamp pair changed all four lenses and preserved the housing.

The solid UV follow-up caught corner cutouts on nine catwalk edge strips and isolated antialiasing
losses at fractional UVs on the diagonal support and stepped lever. Backed the full edge and widened
the two small islands. Compared the eleven changed sprites, the two andesite catwalk states, support
and lever with stock at both production sizes. Both ZIPs preserved coverage on all 1,690 solid UVs
in the local block-model scan. The wider check including Create geometry also passed.

Run `python Workshop/reviews/check_dndecor.py OUTPUT PINNED_JARS` on the PNG tree. Ordered path and PNG
hashes for the production Inkscape renders were

- 128x `04a4a5f741d95adfcebe24347800188764761824d3ae6e6d4953b9e357315cd5`
- 64x `fc64dcaae431e9eada89bcc727100fa3175fd3f9d26464d22e9692f51c57c571`

This is a two-dimensional inspection. Material swaps were sampled by design and code checks covered the
remaining colours and slot combinations. Unbound assets including the wood palettes were reviewed from
their sprites. The model check excludes implicit vanilla parent boxes. Client motion, gear phase, lettering,
tint and lighting still need an in-game check.
