# Create Bits 'n' Bobs 2.3.5

I replaced the 403 block paths with material and component drawings. I checked the pinned JAR, Create
6.0.10, the nested archive inventory and the supplied pack inventory. I found no competing supplier for
these BnB paths. I compared the stock artwork with PureBDcraft 128x timber, chain, copper, iron, stone,
glass and lamp materials. None are build inputs. The two non-block paths keep their previous drawings.

The most consequential discovery was in BnbSpriteShifts. The 256 enamel textures are replacements
inside Create devices. Their UVs must fit the pump, windows, valves, gauges, pipes and tank interiors.
I moved the corresponding undyed Create components to the shared library and parameterised the metal.
I preserved the separate brass, moving steel and glass. The connected pipe has an unused area that
differs from the undyed sheet. I checked both against their own stock references.

I traced the chair multipart conditions, lighting states, headlamp shifts, chain quad strips and pulley
scrolls, truss rotations, grating connections, cog casings, bearing, carriage, throttle and tile parents.
TextBlockSubAtlas indexes the last four punctuation marks one cell earlier than the stock art. I put
them in the cells the code samples and moved the unused slash after the colon. The new white strokes
support the renderer's two colour passes. The eight painted private symbols are reinterpretations.

I viewed the full-size exported design families at 128x and 64x, the dye matrices, repeating mesh and
planks, 100 cuboid scenes and two views of the 628-face gigantic wheel. Each projection used the same
stock geometry for the source and both export sizes. The first coil looked like separate hooks. I
joined the edge-on links and aligned the two strips with the mirrored UVs. I widened truss contacts,
added wear to the weathered casing, corrected the lowercase y, restored the bulb cage ends, grating
cutout walls and small Nixie retainers, and strengthened the powered brass lamp. I rerendered and
checked the changed details. Both chain scrolls repeat the static drawing exactly in both halves.

Both ZIPs matched the reviewed PNGs. I checked all 403 dimensions, 1,257 explicit UV regions on 83
directly sampled paths, 71 connected sheets and all 84 occupied font cells. The sheets and font had
1,037 occupied cells combined in each export. All 19 dye families kept 16 distinct variants.
The ordered block PNG fingerprints are

- 128x `301719bf541cf09378331947a6613033d36139cb6f1ce9f5f21804ca12f49614`
- 64x `c7c3bd73b0c283dfc39f6e57e83803ab6f217deee9dab3bfd21da81e3e844aea`

The gigantic wheel is an open model issue at this texture checkpoint. The active OBJ has 32 timber
teeth. The 5 to 1 drive against eight teeth calls for 40. Its BnB sprite supplies hardware only.
I left the geometry and gameplay untouched. I found no live binding for several earlier designs,
including chiseled planks, large_stone_gear and the two truss apertures. I kept their separate drawings.
The grating inventory model uses bare 0 and 1 slots. Its item binding remains unverified.

These are offline comparisons. I sampled repeated colours by template, used fixed poses, manually
selected connected cells and applied the dye shifts to copies of the Create models. The cuboid helper
thresholds glass at half alpha. I inspected the translucent sheets separately. In-game lighting,
real-time movement, Flywheel, material selection, UV locking and neighbour changes remain untested.

Run `python Workshop/reviews/check_bits_n_bobs.py JARS OUTPUT PROOFS --create CREATE_OUTPUT` on
the pinned archives and standalone exports. For projections run
`node Workshop/reviews/bits-models.cjs ASSETS OUTPUT PROOFS` and
`python Workshop/reviews/bits_obj.py ASSETS OUTPUT PROOFS`. Supply both mod namespaces under ASSETS
and both raster outputs in OUTPUT/png. Include the same vanilla spruce and stripped wood references
in all three asset trees. The OBJ helper uses NumPy and Pillow.

The standalone production run also caught repeated identical clip definitions in the grating stencil.
I consolidated those masks, rebuilt both ZIPs and checked the same PNG fingerprints again.

The [cogwheel measurements](bits-gear-conflict.md) record the unresolved 32-tooth mesh and why the
flanged variant prevents one replacement profile from matching both partners.

## Solid-face follow-up

The occupied-region test passed even when the corner of an otherwise solid metal plate was transparent.
I checked every sample of 872 originally solid UV rectangles in both packaged sizes. The shared Create
rail change reduced 91 losses to one. The west throttle face uses a rotated fractional UV ending at
13.1. Extending the steel by half a source unit on its 32-unit sheet closes the last gap. I reran the
403-path checks, regenerated the three-way comparisons with the revised Create components and inspected
all 100 assembled 128x views plus the light cages and diffusers alongside stock and 64x. Glass reflections
are separate from the filament. The renderer omits translucent pixels under the cutout threshold.
Both archives changed 196 PNGs each with unchanged inventories and unrelated art. The current
fingerprints supersede the ones above. The outstanding cogwheel issue is unchanged.

- 128x `078a27a121d03fa33e1b6c815734e19db0375b3a1122ac527ec21803940dff64`
- 64x `cc9824ee9714bbc9fb3fd1e5df67a33cb6eac635ea78956a8d0bca7fe0e3347f`
