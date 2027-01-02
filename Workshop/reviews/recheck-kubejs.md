# KubeJS | 56 block sprites

Read build 368 DetectorBlock, ThinFluidBuilder and ThickFluidBuilder alongside the Scatternauts
938670be overlay, InfinityCells registration, drive inserts, cube models and seven blockstates.
Compared the original sprites with the vanilla pack's farmland, dirt and lamp pair. Retained the
purple water palette, gave the four essences distinct pictograms, aligned cut rod ends with
the bundle sides and kept unknown's intentional magenta checker.

The prior build shipped the soil strips without their timing. Restored both pinned sidecars,
including the repeated peak, interpolation and 80-tick playback. Checked the four soil pairs
and both fluid families through their cycles. The thick flow wrap delta was just above the largest
internal step at each resolution, with no visible cut on the contact sheets. Inspected the
untinted fluid masks, detector states, all inserts and remaining faces at 128 and 64.
Compared assembled soil, rods, essences and five drive colours with stock. Verified all 37 model
bindings, reversed cap UVs and exact solid 6 by 2 footprints at both scales. No post-render
redraw. ZIP comparison isolated changes to the 56 sprites and two restored metadata files.

Offline checks only. Saltpeter had a model but no separate selector in the retrieved overlay.
Runtime registration, tints and animation playback still need client confirmation.

bae68e256159c3dce624b653320d9fd8b9df426b7d1e7553c78be8f4441032aa  out/kubejs/dist/Illustrated-kubejs-128x.zip
8b68896bb40810615ca728c8c00adfa1dca20058e732a63fd84627482e6655bc  out/kubejs/dist/Illustrated-kubejs-64x.zip
