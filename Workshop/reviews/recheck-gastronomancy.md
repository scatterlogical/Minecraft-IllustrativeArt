# Gastronomancy alpha 38

The block JSON supplies only a copper particle. Read PackerRenderer, PackerMesh and PackerMotion.
Decoded the binary mesh (35 groups, 2,104 quads) and interpolated the shipped intake, packing and
dispense keys. Compared the source sheet with PureBDcraft crafting and smithing benches, copper,
iron and gold. Drew the dial, gingham, vents, two-cell PACK plate, latch, dial hands, pins, bearing
crops, lamps and sparks on the actual atlas. The first circular joints lost opacity at their rims.
Added a dark backing confined to the source mask and checked both exports again.

Inspected 1024 x 2048 and 512 x 1024 sheets and used packer_mesh.py to compare intake, open tin and
reaching arms, ready tray, collection sparks and the rear. Label reads left to right. Off, partial
and complete indicators and the green ready button remain distinct. Both masks exact, all other bytes
unchanged. Offline single-deck poses with approximate lighting. No fullbright, food stacks, simultaneous
next deck or live client. The standalone mesh probe uses NumPy, Pillow and SciPy.

d40edf48ee469ba08a5bc75f17e48e7bf0768de3982b69e0303f3c92b3926acf  out/gastronomancy/dist/Illustrated-gastronomancy-128x.zip
c1420b37588e4ee6ca9d28564fb3d10929f9ba186a3152c4f79b9b295faa7ffc  out/gastronomancy/dist/Illustrated-gastronomancy-64x.zip
