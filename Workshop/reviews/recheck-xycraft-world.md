# XyCraft World 0.7.53

## Scope and decisions

Read the matched World and Core resources, including 332 state files, 133 block models, OBJ material
and visibility tables, tint selection, ConnectedTextureModel and the cloud layer. The 22 connected
bindings each use a single sprite and a four-cell matrix. The extra iron plate, light, trimmed kivi
and RGB frost pairs have no direct block model reference. Preserved those sheets too. Machines
also refers to World kivi and smooth kivi. I found no direct sprite competitor in the supplied pack
inventory. I kept the ten inventory and two particle inputs unchanged.

Compared the JAR artwork and PureBDcraft stone, deepslate, ore, masonry, glass and torch references.
Retained the shared aluminium ore scatter and the Xychorium deposit layout. Matched each to its own
host and cut faceted openings for the coloured layer. The minerals, masonry, inverted joints, lamp
frames, tints and linked edges are drawn through the shared components. The connected checks now
compare layer occupancy with stock because a completely surrounded pane can have a blank foreground.

## Review and adjustments

Looked at all 104 drawings at both production sizes, including the 32- and 64-texel originals,
assembled walls, repeated masonry, contrasting backings and the separate glass, frame and mount UVs.
Compared ten sets of OBJ bindings from above and below. Reopened the pole lamp's central aperture,
removed the excess bevel from the geyser's separate stones, reworked the immortal border engraving
and corrected the torch cap and wall bracket islands. Verified the updated renders and all UVs of
both PureBDcraft torch parents. The brighter staff tips are intentional for the extended parent.
The mod's runtime cloud, colour and light passes remain under mod control.

## Evidence and limits

Ran production packaging and the route audit. Both ZIPs passed membership, scale, alpha extrema,
47 neighbourhoods per bound pair, centre-strip agreement and 158 distinct populated OBJ UV boxes
across 12 sprites. Digests use sorted block paths, NUL and packaged bytes.

| Size | SHA-256 |
| --- | --- |
| 128x | `51ce51db18710f367a11f6d3be4e175ea0f9b75f5b84f88575ea593f2d78721c` |
| 64x | `124328b88125e54c706ab026104e21564f0648fd76e98d96f87be6c58a14e9ed` |

Run `python Workshop/reviews/check_xycraft.py xycraft_world ../stock --evidence <folder>` and
`python Workshop/reviews/xycraft_obj.py xycraft_world ../stock --evidence <folder> --bd <vanilla-zip>`.
The OBJ probes combine all parts from a mesh for UV inspection, including alternatives such as the
two mount sizes. They omit external samplers, layer sorting, dynamic visibility and lighting.
No client playtest or shader validation.
