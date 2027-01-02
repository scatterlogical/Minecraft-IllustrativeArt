# Easy Villagers

All eight farms inherit farm. The farm sprite is the frame, with four one-unit
post faces and a second set of four rail cuts. Glass, iron, front and back are
separate vanilla samples. TraderRenderer adds the villager and workstation.
I compared the cool stock metal against the vanilla glass and iron framing.

I checked the strips at native 128 and 64, then all eight assemblies with reference
floors and panes. The end bands meet the corners, the collars stay narrow and
the floor split remains visible on the iron farm. Kept the first drawing.
All 16 sampled rectangles passed. Two stock pixels at alpha 254 became 255 on
the solid frame. Other archive entries are unchanged. No entity or live lava test.

a5da377d9c9edbc969e213f7dc8e217b76aca665f1d5f2496fcffcbfbb3c5d9e  out/easy_villagers/dist/Illustrated-easy_villagers-128x.zip
47409e58514c4e88050057f48b4ef9fee4d2e85dff092376b7337594ec5d4926  out/easy_villagers/dist/Illustrated-easy_villagers-64x.zip
