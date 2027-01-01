# RFTools Storage 6.0.5

I checked all eight block drawings at 128x and 64x against the JAR, the shared RFTools casing and the
vanilla BDcraft iron, glass and redstone references. I followed three states and 24 models, the modular
storage enum definitions and the crafting manager renderer. Both standalones verified. The 21 unrelated
entries in each size match the previous output. The transparent overlaynone stays native.

The modular storage state rotated the case for all six directions but kept the bar and label on north.
The empty selector sampled the same column as a full green meter. I kept the model selection and
rotated each overlay with the case, gave empty its own dark column, and separated the ore and generic
labels from the underlying face to avoid coplanar flicker. The 128x ore badge initially ended one pixel
short. I extended the last facet and checked its bounds again. Generic and ore occupy the same 48 by 8 slot.

I reviewed 20 projections per size including the cutout crafting manager, scanner, every meter level and
both labels. All 16 previously opaque explicit UV selections stayed solid. The archive check compares
the six orientations, three types and 18 amount choices with stock. It checks all 324 combinations,
the 17 meter selectors, the lit segments and the two label bounds in each ZIP. Run with the pinned JAR
and standalone output directory.

```sh
python Workshop/reviews/rfstorage.py RFToolsStorage.jar out/rftoolsstorage/dist
```

This checks declared states. I could not establish which amounts the live tile updates in this version.
The crafting manager renderer visits four slots but I found no draw call in its loop. I kept the
window transparent and did not paint fake contents. No client test or pack priority test was performed.
