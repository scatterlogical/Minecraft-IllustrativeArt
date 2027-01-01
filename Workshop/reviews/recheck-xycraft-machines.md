# XyCraft Machines 0.7.53

## Bindings and choices

Read the pinned Machines resources and matching Core and World code. Checked 44 states, 107 block
models, OBJ materials, composites, pipe selection, both active connected sheets, renderer lookups
and the fluid name builder. World supplies kivi and smooth kivi. Core supplies the cloud layer.
No competing sprite surfaced in the supplied reference inventory. The item and GUI drawing inputs
were compared separately and preserved. The old machine and compressed cobblestone matrices remain
available even where I found no active connected model.

Compared the originals with PureBDcraft stone, gravel, wood, metal and glass. The recipes now use
the shared materials, dark kivi sockets, cut glass highlights, timber and hardware shaped to the
machine UVs. The same four-cell layout drives both machine base and fluid void. Insert, extract,
transfer, cap and straight sections use their own regions. The icosphere shader reads the red
channel of xynergy_core. Its scalar values match stock exactly. The separate ico artwork is a
different sprite. Neutral fluid families stay pale. Ore slurry flowing lacks an animation sidecar
in the JAR, so it stays a static strip.

## Render review

Inspected all 202 designs at both production sizes, including animation frames, packed regions,
mixed connected walls and sample repeat fields. Compared 36 stock and generated OBJ bindings from
above and below and tested straight, elbow and mixed insert/extract selections on six pipe bindings.
One emissive binding has no local visible material in either projection. The first pass exposed
missing coverage on I/O sleeves and a narrow table edge. Filled those regions, rerendered and
tightened the UV check. The moving ring lights now stay within the sampled strips.

Ran the route audit and standalone production build. Both ZIPs passed inventory, dimensions, alpha
extrema, metadata, 190 distinct frames across eight timelines with stable alpha per timeline, 47
connected neighbourhoods per pair and 1,207 populated UV bounds on 57 OBJ textures. The hashes cover
sorted block paths, NUL and packaged bytes.

| Size | SHA-256 |
| --- | --- |
| 128x | `44a1a5dcdca1d5b52455ecd707188d11308c1514287d7638578e3c54335a869b` |
| 64x | `e68b48ba8d853a81e205d4e46256b6167d64135317f7964db248eab983cf9a0e` |

Run `python Workshop/reviews/check_xycraft.py xycraft_machines ../stock --evidence <folder>` and
`python Workshop/reviews/xycraft_obj.py xycraft_machines ../stock --evidence <folder>`.
The full-mesh views combine alternate parts. The pipe choices are separate representative probes.
These offline comparisons omit external or unbound materials, dynamic item and fluid overlays,
balloon dye, live fan motion, shader blending, client visibility and translucent sorting. I did
not run Minecraft or exhaust the 4,096 possible pipe connection codes.
