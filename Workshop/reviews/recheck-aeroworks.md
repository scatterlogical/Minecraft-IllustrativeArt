# aeroworks block recheck

Input was aeroworks-1.5.0.jar.

Traced desk module selection and the joystick's rotated, brightness-tinted indicator. Inspected
OBJ wheel spoke, centre and dyed rim coordinates, throttle handles and button arrays.
Compared desk, stand, joystick with handle, gyro and both servo assemblies. Reworked copper side
posts and timber slats after the stand projected as wood. The flywheel and wheel OBJ geometry,
Flywheel instancing, live control movement and every console combination were not projected.

Production export covered 63 registered block paths at 128x and 64x. Compared both ZIP inventories
with the pre-rework builds. 126 PNG differences across both sizes, confined to block textures.
The solid UV check covers explicit cuboid samples only. Partial faces and custom loaders fall outside it.
Offline review only. No Minecraft client or multiplayer verification.

```text
aeroworks 8 states 83 models Counter({'solid': 357, 'partial or subpixel': 22}) 0 lost regions
bab6cc92351368920bc8d56febab278e2aeba0711b8d6d541cd7425032e11cda  out/aeroworks/dist/Illustrated-aeroworks-128x.zip
f5f49433d45e49fe512bc9bffd5f5afd7699cb4817558bcfebe9d5bfaaaff30b  out/aeroworks/dist/Illustrated-aeroworks-64x.zip
```
