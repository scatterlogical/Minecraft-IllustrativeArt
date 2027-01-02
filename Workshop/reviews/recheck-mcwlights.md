# mcwlights block recheck

Input was mcw-lights-1.1.5-mc1.21.1neoforge.jar.

Read ceiling_fan_light and lantern parents, including the vanilla pack's template. Reviewed stock and
both generated sheets. Compared wood grain, chain links, lamp cages and dye variants. Preserved the four
separate fan quadrants and timing. Projected acacia_ceiling_fan_light at steps 0, 2 and 3 and compared
bell_lantern and tavern_lantern. The first lamp leaked the light into the roof and clipped the lower rim.
Moved glazing to the actual 0,2 through 6,9 sample and isolated the lid. The vanilla override also samples
outside the original lid mask. Kept the original transparent regions for compatibility with stock parents.

Production export covered 57 registered block paths at 128x and 64x. Compared both ZIP inventories
with the pre-rework builds. 114 PNG differences across both sizes, confined to block textures.
The solid UV check covers explicit cuboid samples only. Partial faces and custom loaders fall outside it.
Offline review only. No Minecraft client or multiplayer verification.

```text
mcwlights 140 states 373 models Counter({'partial or subpixel': 963, 'solid': 132}) 0 lost regions
4adbc535509724fe428f3b0a223cfebb57b5373cc6d39061364de2738268ce29  out/mcwlights/dist/Illustrated-mcwlights-128x.zip
4144d00b46a6ce41a025962decef9a9f0f3b996eedefbd7519a440c409c1741d  out/mcwlights/dist/Illustrated-mcwlights-64x.zip
```
