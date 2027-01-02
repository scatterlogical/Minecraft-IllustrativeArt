# Simulated Coasters 0.1.6

Compared the rail, chain, piston and slime references with the stock anchors, wheels, balloon, chain
lift and glue. Traced CoasterCartGlueRenderer and ChainLiftSpanRenderer. Kept the tall 8 by 10 link,
separate strand, neutral dye stock and packed cutouts. Restored coverage on the second beam cap.
Left the blank standard_track_mip to the mod.

Inspected all 31 sheets at both densities and projected the anchors, cart parts, rivet, red balloon,
girder and connector pairs. The cart bottom and shaft contain 25 unresolved #missing faces. A magenta
probe showed none from six angles per part. Kept the original geometry. Five states, 24 models,
57 solid and six partial samples with no lost solid regions. Both builds changed only block PNGs.

Adjusted track_obj.py to follow the declared material file and reran the extra types probe.
Compared bare ties and the three segments with ties at file origins via coaster-track.py.
Cap and fasteners read separately even at 64. Coplanar speckling at those origins also occurs on stock.
The OBJ samples do not establish use of the crossing, portal pair or polished andesite.
Runtime placement, track deformation, dyes and glue stretching still need game coverage.

81267db92aa2d95f2c0e4d9265f68382bae98a4cf064c822873a1af9bb2af699  out/simulatedcoasters/dist/Illustrated-simulatedcoasters-128x.zip
a2457f3cf5f4b271e05505dd6b1ca8ce8ffe272a7817061fee3a13d257e17afe  out/simulatedcoasters/dist/Illustrated-simulatedcoasters-64x.zip
