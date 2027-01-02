# mob_grinding_utils block recheck

Input was mob_grinding_utils-1.1.10+mc1.21.1.jar.

Read the fan renderer (range box), animated south face, spawner side, tap and glass connection models.
Compared stock and both export sheets with iron, stone and glass. Used bindings.cjs for fan and fan_on
at 180 degrees, xp_tap, absorption_hopper, entity_spawner_on and ender_inhibitor_on. Restored the tap light
to the top face and moved the static spawner indicator into the animated crop. The build now passes playback.
Checked glass edge names against c1 and retained the original 92/255 interior. No live neighbour test.

Production export covered 40 registered block paths at 128x and 64x. Compared both ZIP inventories
with the pre-rework builds. 80 PNG differences across both sizes, confined to block textures.
The solid UV check covers explicit cuboid samples only. Partial faces and custom loaders fall outside it.
Offline review only. No Minecraft client or multiplayer verification.

```text
mob_grinding_utils 21 states 33 models Counter({'solid': 65}) 0 lost regions
434a72e399598b4cb5c4db3ae3519ddadc189abf010c744939febe81294df003  out/mob_grinding_utils/dist/Illustrated-mob_grinding_utils-128x.zip
82c5214623816edc89cac3ec6a7c613fd8437bd6466e7044e78af3549d3caa3f  out/mob_grinding_utils/dist/Illustrated-mob_grinding_utils-64x.zip
```
