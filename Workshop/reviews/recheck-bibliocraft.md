# bibliocraft block recheck

Input was bibliocraft-1.21.1-1.6.6.jar.

Read BookcaseModel, individual face crops and the clipboard and press models. Compared the vanilla copper,
barrel and lantern, stock sheets and both outputs. Composed separate pages, spines and embossed covers.
Projected all sixteen volumes together for each of the three book series, the jar and both presses using
bindings.cjs. Missing face markers on the press were hidden at this angle. Live book fill order untested.

Production export covered 74 registered block paths at 128x and 64x. Compared both ZIP inventories
with the pre-rework builds. 148 PNG differences across both sizes, confined to block textures.
The solid UV check covers explicit cuboid samples only. Partial faces and custom loaders fall outside it.
Offline review only. No Minecraft client or multiplayer verification.

```text
bibliocraft 947 states 2521 models Counter({'solid': 398, 'partial or subpixel': 23}) 0 lost regions
0f39a4919a90883651fe08365ebe7086dc217477b8d48418cc57d90f8b42a2c6  out/bibliocraft/dist/Illustrated-bibliocraft-128x.zip
3bb0ffb2e7cfb1211836a168e542ecd1076ab17556f7638e09d4515103a51e85  out/bibliocraft/dist/Illustrated-bibliocraft-64x.zip
```
