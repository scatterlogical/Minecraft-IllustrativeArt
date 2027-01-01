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

## Productive Trees 1.21.1-1.1.1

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
