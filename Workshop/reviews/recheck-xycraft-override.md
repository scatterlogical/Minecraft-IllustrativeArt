# XyCraft Override 0.7.53

## Scope and bindings

Inspected the pinned mod and Core JARs, 133 namespace states, 142 block models, built-in packs,
XyOverrideClient, ConnectedTextureModel and CloudFX. Two smooth blocks use the connected loader
directly. The required glass and metal packs add 17 and six vanilla model substitutions respectively.
The glass set includes regular and tinted glass plus 15 dyes. Yellow is absent upstream. The stone
pack selects the observer backs and the powered state changes the cloud tint. No block model used
the loose three-panel matte_temp. Left it static, consistent with its missing animation sidecar.
No new mounted item sprites. Preserved both rain assets.

The reference inventory had no direct competing XyCraft sprites. The vanilla PureBDcraft glass
model does overlap the movable built-in model. Its winning order can prevent XyCraft glass from
being selected. I left resource order and all model bindings intact.

## Visual review

Compared all 82 designs at both production sizes with the JAR and the PureBDcraft material families,
including rock, dark brick, glass, metals and the observer. Used shared masonry and rock with open
joints over the mod's fullbright cloud, individual carved motifs and a shared connected matrix.
Checked 2 by 2 repeats, alternate observer states and assembled walls with straight, convex and
concave joins. The initial matte corners were transparent. Added a backing, tightened the prismarine
arches, joined the tuff curls across the tile, reduced the stained highlights and made the polished
metal and tinted reflections periodic. Rechecked the revised UV slots, aperture views and joins.

## Evidence and limits

Ran production packaging, the route audit and
`python Workshop/reviews/check_xycraft.py xycraft_override ../stock --evidence <folder>`.
Both archives passed size, membership, metadata and alpha extrema checks. All 25 model pairs
passed quadrant centre-strip tests and the 47 distinct neighbourhoods. The optional comparisons
put stock and output over the same flat blue background. The digests include each block member
path, NUL and bytes in sorted order.

| Size | SHA-256 |
| --- | --- |
| 128x | `92e4963cdf83e4344f152fc2fce1d97bfb81f006fad225f49317cccba6dff221` |
| 64x | `0a3ca52772c9f05bf85768afc9adb18b601e5f720926181ac45167d258b3310c` |

No client playtest. The proofs omit runtime neighbour occlusion, shader light, the procedurally
animated cloud and alpha sorting. Optional external mod models remain the responsibility of those packs.
