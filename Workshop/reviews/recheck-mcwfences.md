# Macaw's Fences 1.2.1

Replaces the first review for 59 paths. Followed MetalFence and MetalFenceMiddle into the multipart
fencepart selectors, parent/metal_fence half planes, post strip (U 8 to 10) and full gate panels.
Compared the stock sheets with vanilla BDcraft iron bars, leaves and grass. Rebuilt the ironwork with
drawn stock, collars, turned heads, punched scrolls and diagonal mesh. Inspected both packaged sizes flat,
then projected the 14 stacked fences and five gates alongside stock from opposite directions with
ironwork.cjs. Also checked railings, grass, wire and hedges in model views.

The first majestic gate had detached stays and bars piercing its finials. Joined the steps, trimmed
the uprights and rechecked the two halves together. Matched mesh gauge and value across the gate,
strengthened fine wire and differentiated perimeter rails. The revised stacks join at both sizes.
No direct model binding found for curved_metal_fence_gate, panelled_metal_fence_gate, metal_mesh or
iron_mesh. Reviewed these as loose sprites.

180 states, 674 models. No lost solid regions. Restricting check_uv.py's model loop to state_models
retains all 17 solid regions and 127 partial/subpixel regions and drops all 32 outside-pack references
from masonry templates. Compared ZIP inventories and unrelated files. Software projections only,
without live biome tint, in-game gate motion or distant mip testing.

a8b94f68a62f859cc59f5526d378cfb4cee9b371e65ee1f04dd27f848a6eb53d  out/mcwfences/dist/Illustrated-mcwfences-128x.zip
8e167fdaf9554ec3395d3299ad0c9b19939cccf7c3674c35f788b0ca72f6324a  out/mcwfences/dist/Illustrated-mcwfences-64x.zip
