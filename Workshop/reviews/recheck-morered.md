# morered block recheck

Input was morered-1.21.1-6.0.0.3.jar.

Read the plate, cable line and elbow templates, display mapping and post renderer. Live post lines
use vertex colour. Preserved tintable traces and all 16 hexadecimal readouts, with individual segments
and a dark housing. Compared against smooth stone, copper fittings and the source logic markings.
Inspected both sheets and projected and_gate, red_network_cable_line, red_network_cable_elbow,
hexidecrubrometer_12 and 15 and bundled_network_cable_line with pose-strip.cjs.
Moved the torch cap to the 2 by 4 sample, restored placeholder lettering and rearranged the bundled
cable strands after seeing a misplaced junction on the straight segment. Live redstone tint not simulated.

Production export covered 79 registered block paths at 128x and 64x. Compared both ZIP inventories
with the pre-rework builds. 158 PNG differences across both sizes, confined to block textures.
The solid UV check covers explicit cuboid samples only. Partial faces and custom loaders fall outside it.
Offline review only. No Minecraft client or multiplayer verification.

```text
morered 45 states 168 models Counter({'solid': 257, 'partial or subpixel': 36}) 0 lost regions
12c23cd333230f16db24ec881e54548d033d50d19c8b77733d041130280a4024  out/morered/dist/Illustrated-morered-128x.zip
836b8e652c7a07a5d06856188ee7072e679fa9af428ab42e9759fe98596b98e5  out/morered/dist/Illustrated-morered-64x.zip
```
