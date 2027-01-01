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
