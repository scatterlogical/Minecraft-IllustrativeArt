# Coasters Engineered 1.1.1

Compared 20 paths against the JAR, vanilla copper, observer and comparator, and matched CoasterCasingConnectedTextures
to the omnidirectional lookup in Create 6.0.10. The shared lookup reduces 256 neighbour masks to 47 slots.
Both source sheets occupy exactly those slots. The first generated highlights leaked into padding.
Added per-cell clipping and verified every occupied and empty pixel with create-omni.cjs. Checked top and side
assemblies on a 4 by 3 casing with an interior hole at 128 and 64.

Compared the six controller levels, the two observer and fin states, track marker and scoop with stock
projections. Separated the controller cap highlights after a duplicate check. Stock binds the top on both
ends and retains a spare bottom. No model change. All 73 solid and 13 partial or subpixel regions survived.
Both ZIP comparisons found only the 20 block PNG changes. Live track placement was not run.

aba439fc7231cf614f6a36027b9820ee2c13e2400aa550b30c3eae2f97e207f3  out/coastersengineered/dist/Illustrated-coastersengineered-128x.zip
e27f340c98054255cbbd3f4492e784a76586255f737996893ff0d0bde131a162  out/coastersengineered/dist/Illustrated-coastersengineered-64x.zip
