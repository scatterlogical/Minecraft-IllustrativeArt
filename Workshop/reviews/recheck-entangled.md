# Entangled 1.3.21

Supersedes the two blocks/ sprites. The unbound cube uses the whole panel. Bound and invalid use
twelve bars with reversed three-unit edge crops. The invalid model adds a warning quad per face.
EntangledBlockEntityRenderer fits the bound state inside the aperture using its bounding box.
Compared the source with iron and netherite fittings. Kept the maroon recess out of all rail crops.

Projected all three states with inspect-cubes.cjs, including the six warning faces, at stock and both
build sizes. The corner bolts meet, the aperture remains open and the warning clears the inner lip.
No new drawing adjustment. The ordinary UV scanner skips the plural blocks/ directory. Extended
check_static.py to verify the entire surface instead. Exact alpha including the warning's 240 opacity
and unchanged binder at each size. No running client test with a live bound block.

9e2a5c4975216aac3175084ff0f54cece82de584373d60d1f1bb8aae56dd90a5  out/entangled/dist/Illustrated-entangled-128x.zip
9df2b25c9dd87acd8ee1c0e96d4e68908402ac3ed658b5918250318fe07b9b74  out/entangled/dist/Illustrated-entangled-64x.zip
