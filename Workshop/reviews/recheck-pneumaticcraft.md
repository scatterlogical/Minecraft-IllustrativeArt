# pneumaticcraft block recheck

Input was pneumaticcraft-repressurized-8.2.23+mc1.21.1.jar.

Read chamber corner, edge, valve and controller mappings and the cutout window. Compared both sizes against
iron, copper, masonry and the stock fittings. Projected pressure_chamber_valve, pressure_chamber_valve_formed,
programmable_controller and pressure_chamber_wall_xmin_ymax_zmax. Checked joint axes and state colours.
The inventory comparison caught the non-animation CTM sidecar missing from the first window build.
Restored the window_ctm binding and verified unchanged metadata. CTM neighbour selection needs a client.

Production export covered 72 registered block paths at 128x and 64x. Compared both ZIP inventories
with the pre-rework builds. 144 PNG differences across both sizes, confined to block textures.
The solid UV check covers explicit cuboid samples only. Partial faces and custom loaders fall outside it.
Offline review only. No Minecraft client or multiplayer verification.

```text
pneumaticcraft 170 states 192 models Counter({'solid': 102}) 0 lost regions
12916ada93b3cf7b0748a10bc8e104ddbb2610b2c305bd3d57f4e4c73a2f93dd  out/pneumaticcraft/dist/Illustrated-pneumaticcraft-128x.zip
690ef71021ded093a7f063222d1dafedde0a15e50202b103198ca125de75cfc3  out/pneumaticcraft/dist/Illustrated-pneumaticcraft-64x.zip
```
