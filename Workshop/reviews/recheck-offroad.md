# Offroad 1.3.2 within Aeronautics

Followed WheelMountRenderer through TireLike and the mount, piston, spring and diode partials.
RockCuttingWheelRenderer rotates a separate OBJ. BoreheadBearingRenderer also draws Create's shaft
and bearing top. Used BDcraft piston rails, dark anvil facets and iron fasteners as references.

Viewed all eleven sheets including the two particle crops, the vertical and horizontal housings,
mount and item, and the eight moving mount parts with pose-strip.cjs. offroad.py compares the actual
flip_v meshes for small, normal, large and monstrous tyres and the rock cutter against the five
inventory counterparts. Both sizes checked beside stock. The first mount had boards on its top
and a blank flank. Reassigned the top recess and moved the timber to the first half of suspension_1
after confirming the reversed side UV. Broke continuous tyre bands into tread blocks, deepened
the sliding channels and separated the spring coils. Checked the resulting hub and tread spacing.

All eleven alpha masks match at both sizes including the grate and diode cutouts, 59 solid UVs
intact and seven partial or tiny regions. Other ZIP entries unchanged. Static projections only.
No live steering, compression, bearing rotation or Flywheel test.

3f445ed9d57919d55266e2f4031bcdc6d69d3dfe50436bbeb4702309d328f074  out/offroad/dist/Illustrated-offroad-128x.zip
a203912c1546f902371662e99c6043b472af8f2ba190bb96545750483e676607  out/offroad/dist/Illustrated-offroad-64x.zip
