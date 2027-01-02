# create_submarine block recheck

Input was create_submarine-3.4.8.jar.

BallastTankCT uses rectangle mapping for side, cap (below) and inner (above). Checked sonar
turn and full-bright overlay, pump pair, industrial alarm, two-wide propeller base, electrolyzer,
pressurizer and water thruster. Reinstated the opaque two-unit sonar strip after the first UV
test flagged it. Adjusted the electrolyzer flanks and pressurizer seal on the projections.
Read the mine and propeller OBJ UV bounds. The JAR lacks both rockcutting_wheel state models.
Its item uses spline_block.obj with #base. Preserved the 51 by 84 ratio without inventing state
models. OBJ motion, cutout sorting and submerged appearance need in-game checks.

Production export covered 66 registered block paths at 128x and 64x. Compared both ZIP inventories
with the pre-rework builds. 132 PNG differences across both sizes, confined to block textures.
The solid UV check covers explicit cuboid samples only. Partial faces and custom loaders fall outside it.
Offline review only. No Minecraft client or multiplayer verification.

```text
create_submarine missing local state references 2 ['create_submarine:block/rockcutting_wheel/block_horizontal', 'create_submarine:block/rockcutting_wheel/block_vertical']
create_submarine 20 states 71 models Counter({'solid': 296, 'partial or subpixel': 51}) 0 lost regions
ddaee551dc6cf21e036f48fbdf854cd63cee0522e113a22d785e1bc1f92df28c  out/create_submarine/dist/Illustrated-create_submarine-128x.zip
7e4df9aeed1fcd7f7c5a5127f99c63e0cb21ebcd5200f036aef892ee2a9b2106  out/create_submarine/dist/Illustrated-create_submarine-64x.zip
```
