# draconicevolution block recheck

Input was Draconic-Evolution-1.21.1-3.1.4.633.jar.

Traced tile renderers for OBJ bindings, including stabilizer, grinder, chest, pylon and reactor.
Retained both blur declarations. Compared injector, generator, grinder, gate, detector, transfuser
and active rain sensor projections. Adjusted skull surround, fan housing and detector contacts.
The portal and wall lost solid coverage on the first pass. Restored their opaque black shader input
and reran both exports. Checked the ore strips and reactor sheets offline. OBJ lighting, shader
passes and alignment during tile animation still require a live client.

Production export covered 68 registered block paths at 128x and 64x. Compared both ZIP inventories
with the pre-rework builds. 136 PNG differences across both sizes, confined to block textures.
The solid UV check covers explicit cuboid samples only. Partial faces and custom loaders fall outside it.
Offline review only. No Minecraft client or multiplayer verification.

```text
draconicevolution 51 states 44 models Counter({'solid': 546, 'partial or subpixel': 79}) 0 lost regions
30be6279bb2ff469140db4b8a9edbb1472d0ed2bc95e0fb8df8bb115c2ab7c62  out/draconicevolution/dist/Illustrated-draconicevolution-128x.zip
b26923d866b56bf7f7251e85d22f27a620fa009fd21e4d2c6a0c04bc94819b87  out/draconicevolution/dist/Illustrated-draconicevolution-64x.zip
```
