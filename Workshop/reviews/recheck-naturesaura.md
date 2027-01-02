# naturesaura block recheck

Input was NaturesAura-41.10.jar.

Compared altar, spring, oak generator, weather and time selectors with the original models.
Checked spawn lamp, powder placer and field creator assemblies. Reassigned the luminous core
and cap after the lamp projected brown. Restored cyan to the field centre. Reviewed growth and
device sheets at both sizes. Timer, projectile and generator effects have separate renderer passes
which these projections do not simulate. The empty light slot remains empty.

Production export covered 109 registered block paths at 128x and 64x. Compared both ZIP inventories
with the pre-rework builds. 216 PNG differences across both sizes, confined to block textures.
The solid UV check covers explicit cuboid samples only. Partial faces and custom loaders fall outside it.
Offline review only. No Minecraft client or multiplayer verification.

```text
naturesaura 77 states 98 models Counter({'solid': 106, 'partial or subpixel': 8, 'outside pack': 2}) 0 lost regions
72de0de01091f8f9e6ca57b0c0c0dc099cfe4d91fb228bf1fc3e81f16fa922e3  out/naturesaura/dist/Illustrated-naturesaura-128x.zip
90753f7868b1ff721cff1226105d252cd0a4c7177ffaf802178de850441dc8f6  out/naturesaura/dist/Illustrated-naturesaura-64x.zip
```
