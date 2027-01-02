# Ars Creo

The animated block and builtin item use the Geo wheel. The block JSON supplies a particle.
I followed StarbuncleWheelModel and the renderer through the facing and speed changes.
The build uses the 104 distinct occupied UV rectangles from the pinned geometry.
I compared oak, stripped oak, iron and diamond facets in the vanilla reference pack.

I inspected the original, 128 and 64 sheets on the stationary wheel, two opposing rotations
and the isolated animal. The axle cap clears the spokes and the eye highlights survive at 64.
The first tail had a row of sharp vertical teeth. I broke the bands across the tail instead
and rechecked the rear and isolated views. The tread gaps line up from both sides.

Run node Workshop/reviews/wheel.cjs ASSETS proof.png after production to verify geometry
and 103 sampled alpha masks, including the empty reverse plane. The remaining plane has a
new segmented hoop silhouette. Both archive inventories match and only the sheet changed.
These are offline projections, with no live animation test.

d9a7f16ab98f4286d84cdbfc10f00357d65674009aad92b5d807d12c2e623414  out/ars_creo/dist/Illustrated-ars_creo-128x.zip
0c6f346d246108ac3f0991cc16439d34cccd74af6fe4f934d0ba598170ed1acb  out/ars_creo/dist/Illustrated-ars_creo-64x.zip
