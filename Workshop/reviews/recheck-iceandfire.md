# iceandfire block recheck

Input was iceandfire-2.1.3.jar.

Reviewed stock and both exports against stone, ice, amethyst, planks and metal. Checked column ends,
forge core, input and grill states, scale courses and the cutout parents. Projected jar_empty, lectern
and dread_stone_face. Replaced discontinuous glass highlights with a continuous rim, reversed scale
overlap to expose the tips and separated frozen sand from stone. Rechecked jar and scale silhouettes.
lightning_stone ships as a tall sheet without animation metadata. Kept that aspect and the intentional
empty dread_stone_blank. No live dragon or pixie effects inspected.

Production export covered 118 registered block paths at 128x and 64x. Compared both ZIP inventories
with the pre-rework builds. 234 PNG differences across both sizes, confined to block textures.
The solid UV check covers explicit cuboid samples only. Partial faces and custom loaders fall outside it.
Offline review only. No Minecraft client or multiplayer verification.

```text
iceandfire 115 states 143 models Counter({'solid': 51, 'partial or subpixel': 2}) 0 lost regions
2e7057dcb87a94c9a55e353a5ab9c08605e03fa5d5ee467c7d9b9ba3c29ac590  out/iceandfire/dist/Illustrated-iceandfire-128x.zip
201b6fa6376155bd5aca371f7dbad5c7654572db635bb382b8cc8ae54bd4e8cc  out/iceandfire/dist/Illustrated-iceandfire-64x.zip
```
