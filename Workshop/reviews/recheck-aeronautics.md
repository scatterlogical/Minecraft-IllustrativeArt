# aeronautics block recheck

Input was dev.eriksonn.aeronautics.aeronautics-neoforge-1.21.1-1.3.2.jar.

Read AeroSpriteShift and partial render bindings. Levitite and pearl use the 47 contexts in
Create's omni layout. Inspected the fabric and shaft palettes, steam strip, both burner cages,
propellers, bearing, vent and cannon. Corrected the hidden heat band and backed only the powered
base's fractional UV [0,8.75,4,9.5] that crossed a transparent notch. No solid losses on rerun.
The powered assembly needs the missing vanilla campfire_fire for an integrated preview.
Rotation, hot-air particles and steam translucency still need client checks.

Production export covered 59 registered block paths at 128x and 64x. Compared both ZIP inventories
with the pre-rework builds. 118 PNG differences across both sizes, confined to block textures.
The solid UV check covers explicit cuboid samples only. Partial faces and custom loaders fall outside it.
Offline review only. No Minecraft client or multiplayer verification.

```text
aeronautics 43 states 78 models Counter({'solid': 315, 'partial or subpixel': 64}) 0 lost regions
fa5bf7e6ca15d37b0afd8cd959903235f9bfdb8c209646b365eeb62873a6fc18  out/aeronautics/dist/Illustrated-aeronautics-128x.zip
05926ec44b67f908f76c48eceebee1e9825d560e7d812c08bf1586546b403f88  out/aeronautics/dist/Illustrated-aeronautics-64x.zip
```
