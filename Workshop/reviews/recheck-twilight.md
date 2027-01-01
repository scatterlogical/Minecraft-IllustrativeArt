# Twilight Forest 4.8.3345, NeoForge 1.21.1

All 540 selected block paths now use shared components and purpose-built drawings. The pinned Twilight Forest
JAR supplies 500 originals and Railways 0.2.1 supplies 40 track variants. Three intentionally empty block
passes stay native. I removed the previous block drawing routes and checked that the non-block data survived
unchanged. The supplied inventory shows 130 overlapping ATM block PNGs. These checks assume Illustrated has
priority over that partial pack.

I indexed 523 blockstates and 3,107 model files, followed model parents, face UVs and overlay slots, and
checked the connected texture, patch, tint, jar, candelabra and spawner code. I compared the sprites with
the JAR originals and the user's vanilla BDcraft materials. I inspected all 540 raster exports at 128x and
64x, including occupied atlas regions, animation frame sheets, mixed planks and masonry, doors, the Naga
loop and seven assembled connected sheets. The 16 aurora strips use identical art with different playback
orders. I inspected their shared frames once per resolution.

I compared 72 scenes from two angles using the same model for the JAR and both exports. These included the
eight regenerating cake shapes, five idle and active pedestal configurations, thorn axes and tower devices.
The active smoker uses a fire jet under its smoke. I covered the entire inset with the first smoke layer.
I realigned the Naga turns and spiral strips, reshaped five glow silhouettes, removed spikes in the violet
flames, fixed the portal wrap, anchored stray leaves and thickened berry growth. I restored the luminous
strip at the far edge of each portal track atlas and rechecked the changed art.

Another 17 scenes used the supplied 128x BDcraft vanilla model overrides. I narrowed the six book spines to
fit the smaller shelf apertures and filled the two-texel canopy pane post. Both spawner types showed the
same vanilla cage because the reference parent ignores the mod's `#all` slot. Only `boss_spawner` and
`sinister_spawner` now inherit `minecraft:block/cube_all`. The JAR texture and cutout settings are preserved.
There is no spawner tint. The separate spinning entity renderer is unchanged. I checked the revised
projections and compared both packaged model bindings against the JAR.

Both standalone packs passed the standard 1,228-image checks. The additional checks passed for 540 block
PNGs per archive, 49 state groups, 36 timelines containing 600 frames, the two spawner models and the lily
quadrants. Occupied source pixel centres matched exactly on 379 paths at 128x and 376 at 64x. Differences
include redrawn foliage, glints, cage openings and an isolated unused dot omitted from the eight standard
tracks. All four board variants of each of the eight species agree along both side margins.

A second UV pass caught two thin gaps on the sorting door's end faces. The corrected top and bottom
parents sample the full three units of each cross rail. Extended and backed both rails, inspected both
faces in the stock and revised projections and checked the two packaged sizes. The wider scan found
complete coverage on all 1,300 previously solid explicit block UV regions.

These are offline checks. I did not test in Minecraft. The projections omit biome colours, animated light
blending, dynamically attached lids and candles, snow overlays, an unseen vanilla uncrafting table underside,
and live connection selection. The 64x comparison used the supplied 128x reference parents. The ironwood,
fiery and thick castle connected layouts were checked as sheets without a confirmed direct model binding.
Railways checks cover atlas placement and cutouts, excluding live track movement and mip transitions.

Run `python Workshop/reviews/check_twilight.py OUTPUT PINNED_JARS --evidence PROOFS` with the raster tree
and both standalone ZIPs in OUTPUT. Use `node Workshop/reviews/twilight-models.cjs ASSETS OUTPUT PROOFS`
with the extracted mod assets and repeat with a final `180` for the opposite view. For the extra 17 scenes
use `node Workshop/reviews/twilight-parents.cjs ASSETS OUTPUT PROOFS` with the vanilla reference models and
textures alongside the mod in ASSETS. The ordered block PNG fingerprints are

- 128x `0142246561794b3da586d0c671400922d9b0a022aee51c7764b7f9dad0f45818`
- 64x `243a4c7a6a1f449e51f506e03729e01364efaa032a062716c753bd7a045684c9`

The digests include the [shared rail fastening recheck](recheck-track-compat.md).
