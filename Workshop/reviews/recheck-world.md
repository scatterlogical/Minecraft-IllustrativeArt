# Block replacement review

The notes below refer to the replacement recipes. I inspected native 128 px renders against the mod sprites,
using vanilla BDcraft as the style reference. Sharp raster checks at both 128 and 64 cover the registered
paths and their declared contracts. These are offline checks. The first frame of a sheet does not establish
in-game playback, lighting or runtime tint. No client playtest has been performed for these changes.

## Allthemodium

124 recipes, including the compatibility assets. I checked the 3.2.1 models, state references and sprite
layouts, then inspected each initial frame. Retained shared metal, masonry and timber construction where it
fit. The first fern resembled wheat. Replaced it with branching fronds, broke up the bookshelf silhouettes
and corrected the door mullion and lower edge. The teleport pad side model reads y=13..16. Moved the
trim into that strip and rechecked the affected renders. Check animated effects and the placed pad in game.

## Ars Elemental

53 recipes for 1.21.1-0.7.10.4. Checked the original sheets, model and item UVs, blockstates and PrismRenderer.
Viewed every first frame. The arc and homing prism models sample six small faces. Replaced the initial
single jewel on these atlases with separately placed facets. Rechecked the pod stages with brighter caps.
The archwood effects use the source playback sequences. The urn, shrine, mirror, relays and pods use the
original occupied regions to bound new drawing. Verify installed lenses, changing prism angles, glow layers
and the full animation cycles in the client.

### Correction after the assembled urn check

I missed a hole in the Everfull Urn during the first review. The clip applied a 16 by 32 strip to each
square frame. Projecting the model revealed the lower part of the pot floating below its body. The common
collection reader now splits a strip mask at the physical frame boundaries, even when a run crosses the cut.
I also placed the ceramic rim, opening, neck and foot into their separate slots. I viewed both drawn frames
on the model, including the repeated first frame in the playback sequence. The 250 comparable solid regions
passed at both sizes and the 179 other texture files were unchanged at each size. The same error would affect
the eight Everything Copper lanterns. No other registered non-square masks were paired with motion in the
model-input files scanned at this checkpoint.

## Productive Trees 1.21.1-1.1.1

See the [sign follow-up](recheck-signboards.md) for 328 additional sheets and the revised archive hashes.

2,270 generated block paths and one native empty sprite. I inspected blockstates, fruit parents, the separate
dangler atlases, crates, door and log models, the display renderer and ClientEventHandler. Compared with the
vanilla oak, sapling, sweet berry, cocoa, shelf, door and trapdoor references. The tree canopy, stem and fruit
on saplings are separately tinted. The full-grown fruit overlays have their own pigments. The crate needs an
opaque layer of produce behind a separate wooden frame. The display needs a transparent centre for the item.

I inspected native examples of the timber, glazing, blossom stages, atlas regions, crate goods, saplings and
display, including assembled doors, colourised saplings, overlay crates and two eight-stage canopy sequences.
The first renders had horizontal bark and the coconut sprout ignored its three husk regions and shoot UVs.
The first glass masks were coarse and clipped handles. Fitted pane and mullion shapes within each opening,
moved the latch to the stile, turned the bark and divided the sprout. Restored motion to the display.
Thunder Bolt has a 25-frame top and a 24-frame bottom. Each keeps its own timeline.

The assembled view also exposed animation frames painting over their neighbours. Fixed the shared sheet
builder, rebuilt and rechecked the affected samples, including Time Traveller end grain. Both production sizes
passed for 3,391 paths. Checked the 2,270 block contracts and compared 1,122 other texture and metadata files
at each size with the frozen build. No changes to those files. The same production runs for Allthemodium and
Ars Elemental passed, with 142 and 179 matching unrelated files respectively.

Open visual work includes cultivar-by-cultivar comparisons, animated colour progression and in-game confirmation
of cutouts and tint. Three spare fruit sheets (baobab_mid, coconut_fruit_teen and pandanus) had no direct
match in the fruit models examined. They use the appropriate pod material inside their own occupied regions.

## Refined Storage 2.0.9

453 block paths. Resolved state and model parents and reviewed the cable, drive, interface and portable
grid baked models. Compared the mod sheets against vanilla BDcraft observer, lamp, iron, hopper, detector
and redstone references. Inspected the distinct device designs, shared sides and portable parts at 128 px
and assembled the light layers on their housings. Colour variants share the drawing.

The first interface had eight slots. DiskInterfaceBakedModel places six starting at y=6, whereas the drive
places eight starting at y=2. Corrected the racks, moved the portable grid indicator to its exact UV and
differentiated the relay output from the transmitter. The 64 px render showed fractional cutout boundaries.
I realigned them and rechecked the assembled faces. The nearly powered and nearly depleted controller states
swap two quads. Each needs blank frames while the other is lit. Preserved their opposing intervals and
playback orders. The shared collection helper now accepts explicit blank intervals.

Production builds and pixel checks passed at both sizes. Run check_layers.py here after a standalone build.
At each size it checked 545 overlay frames for gaps and overlap, 24 pairs of controller phases, four LED
samples, 14 slot placements and the portable indicator. All 231 other texture and metadata files matched the
frozen build at each size. The detector and wireless aerial use separate geometry and are outside the
complementary mask test. In-game cable connections, emissive appearance and installed disks remain untested.

### Handcrafted

I checked 917 paths against the mod sprites and resolved cuboid UVs. The model sheets put chair rails, legs,
upholstery, crockery and trophy features in different places. The cupboard, drawer and oven use whole faces.
The crockery renderer also positions items above the surface. I studied the vanilla wood, furniture, stone
and cloth references and used shared joinery, carving, upholstery and cabinet parts. The faces for each
drawer arrangement, paired cupboard handles, shelf contents and lit oven have their own compositions.

I inspected the flat artwork, then projected the mod models with the new model-check.cjs tool. I compared
all 19 trophy assemblies with the originals and checked eight oak furniture assemblies including the counter,
three seat types and the book and web shelves. I strengthened the webs and changed the fire shape after the
first pass. The assembled comparison caught coloured features on carved statues, missing mounting details,
and the missing skull, bones and TNT on the half-open Creeper. I fixed them and checked the revised models.

A follow-up flagged one fractional UV on the tropical fish trophy wall. All seven references to that
region are upward faces of fins with zero X or Z thickness. They have no drawable area. I checked the
top projection against the JAR at both sizes and kept the existing plate and fin boundaries.

The two production renders passed the workshop checks. All 917 aspect ratios matched. All 553 constrained
masks matched the source at an alpha threshold of 128 in both sizes. The 16 shelf overlays have newly drawn
silhouettes. Both sizes preserved all 60 non-block paths byte for byte. The preview uses textured cuboids
with a fixed camera, without client lighting, dynamic item stacks or the full set of wood and dye combinations.

### Hex Casting compatibility tracks

These five files are supplied by Railways 0.2.1. I checked HexCastingTrackCompat, the edified track
parents, the ascending material map, the stock sprites and the vanilla BDcraft rail. I used the same
32-unit track layout as Steam 'n' Rails, with purple sleepers and the portal fade. I inspected all five
full sheets, then added opaque end-cap corners and the extra narrow strip at the right of the edified
portal. Both resolutions passed the workshop checks and all six non-block entries matched at both sizes.
An isolated stock texel outside the standard rail strips is left clear. I did not test portal travel.

### Dyenamics 3.5.0

I checked the 180 sprite definitions, candle variants, glass pane edges, carpet and glazed facing models
and the shulker renderer. Its box texture here is the particle. The entity uses a separately selected sheet.
The mod supplies the same 18 dyes as the furniture set. I reused that palette, studied the vanilla dyed
materials, and drew 18 individual glazes from the stock motifs. I inspected all of those at 128x plus
the material and wax families. I added broad reflections to the fired glaze after the first pass and
continued the glass diagonals onto opposite edges. I checked the updated glazes and dye samples again.

Both production sizes passed, including lit and unlit candle distinctions and matching silhouettes.
The glass reflection silhouettes and opacity intentionally differ from the flat stock panes.
All 90 unrelated assets matched in each size. The mod points to vanilla candle template parents.
Those parent JSONs were unavailable locally. I used the original wick and body bounds and inspected
the sheets. I did not verify the four candle counts in a client or every combination of rotated tiles.
