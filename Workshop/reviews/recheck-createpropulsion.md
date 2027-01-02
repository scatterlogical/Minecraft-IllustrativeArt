# createpropulsion block recheck

Input was createpropulsion-1.1.5.jar.

Traced the matching-axis wing shifts, rectangle tank/vessel shifts and partial assemblies.
Checked ordinary and vectored thrusters, ion, reaction wheel, wing and both converter states.
Revised the hull and diode crops after projecting. Backed the two wing sides at [0,7.5,8,9.5]
to close chamfer gaps. The multipart cable state uses inner and outer models, not the loose
block/cable reference. Kept the stock 3x3x3_ion_truster spelling used by the partial.
Inspected multiblock UVs, not every moving assembly. Live flap and fluid rendering remain open.

Production export covered 61 registered block paths at 128x and 64x. Compared both ZIP inventories
with the pre-rework builds. 122 PNG differences across both sizes, confined to block textures.
The solid UV check covers explicit cuboid samples only. Partial faces and custom loaders fall outside it.
Offline review only. No Minecraft client or multiplayer verification.

```text
createpropulsion 33 states 137 models Counter({'solid': 414, 'partial or subpixel': 109}) 0 lost regions
cd0d0309681c717f4ac0e0053a2fd1fb8da1b165fb66101be9ed301c8ea04812  out/createpropulsion/dist/Illustrated-createpropulsion-128x.zip
2fee51c90cc7df02fb29416b1c8cb6c0d6423ed1cf0749d5ff5d52cf30c2d83b  out/createpropulsion/dist/Illustrated-createpropulsion-64x.zip
```
