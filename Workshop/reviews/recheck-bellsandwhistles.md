# bellsandwhistles block recheck

Input was bellsandwhistles-0.4.7-1.21.1.jar.

Checked the pilot braces, tread, lamp, pane and metro part layouts against copper, stone and iron references.
Compared both sheets. Projected brass and asurine pilots, copper bogie steps, fold_left and sliding upper.
The active door models select five textures one directory above the supplied sprites. Added exactly those
five aliases per ZIP and verified byte equality with their canonical entries. metro-bindings.py stages the
same correction for the stock reference before UV comparison. Moved the glass bead to the actual opening
and checked both upper designs and folding lower in bindings.cjs. No live contraption motion tested.

Production export covered 52 registered block paths at 128x and 64x. Compared both ZIP inventories
with the pre-rework builds. 104 PNG differences across both sizes, confined to block textures.
The solid UV check covers explicit cuboid samples only. Partial faces and custom loaders fall outside it.
Offline review only. No Minecraft client or multiplayer verification.

```text
bellsandwhistles 38 states 51 models Counter({'solid': 628, 'partial or subpixel': 25}) 0 lost regions
33c07c606b7a24cd3c6b47e1ed62a2daab853e4b856fdfe9f2a0232f51c86bc0  out/bellsandwhistles/dist/Illustrated-bellsandwhistles-128x.zip
bbc7ad9be4ca0fd9e1012ae217fa44c6b1d7b6efcc09215e187192875b9c5336  out/bellsandwhistles/dist/Illustrated-bellsandwhistles-64x.zip
```
