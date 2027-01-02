# createpropulsion block recheck

Input was createpropulsion-1.1.5.jar.

Traced the matching-axis wing shifts, rectangle tank/vessel shifts and partial assemblies.
Checked ordinary and vectored thrusters, ion, reaction wheel, wing and both converter states.
Revised the hull and diode crops after projecting. Backed the two wing sides at [0,7.5,8,9.5]
to close chamfer gaps. The multipart cable state uses inner and outer models, not the loose
block/cable reference. Kept the stock 3x3x3_ion_truster spelling used by the partial.
Inspected multiblock UVs, not every moving assembly. Live flap and fluid rendering remain open.
Corrected both coral strips to pass a fraction of one cycle to the liquid generator.
Checked the connected wing and casing corners and assembled the three rectangle tank sheets.

Production export covered 61 registered block paths at 128x and 64x. Compared both ZIP inventories
with the pre-rework builds. 122 PNG differences across both sizes, confined to block textures.
The solid UV check covers explicit cuboid samples only. Partial faces and custom loaders fall outside it.
Offline review only. No Minecraft client or multiplayer verification.

```text
createpropulsion 33 states 137 models Counter({'solid': 414, 'partial or subpixel': 109}) 0 lost regions
284ea0c03b7f9e3948730975c051c0452949bfc7d8145fbf270ff516f11a1363  out/createpropulsion/dist/Illustrated-createpropulsion-128x.zip
32321c9f893bac1455d19358c4433e6b4033775205d88a14d6fa6436d98720f0  out/createpropulsion/dist/Illustrated-createpropulsion-64x.zip
```
