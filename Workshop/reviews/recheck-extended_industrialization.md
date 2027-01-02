# Extended Industrialization 1.16.4 | 87 sprites

Read the 1.21.1 JAR machine bindings, MachineChainerBakedModel and TeslaParticleGeneratorModel
alongside MI 2.5.11 MachineBakedModel. The blank particle sprite belongs to a model without faces.
Kept it blank. Compared the stock overlays with the vanilla pack blast furnace states, furnace,
observer, piston and lightning rod. Used separate roller, furnace, still, composter, tank and
winding drawings. Checked the five winding cubes, relay and beacon with their external materials.

machine-faces.cjs reads the 41 machine bindings, finds 71 local overlays and composites one casing
per overlay, preferring LV where applicable. Inspected the 87 faces and 27 animated frames at each
size. The initial side tracks wrongly moved together. Restored the original two-step offset, upward
coil pulses, downward receiver pulses and blank step on each track. Moved the lethal sight glass
clear of the cap. All six animations match source timing and have distinct frames. The two rotors
and boiler loop without visible jumps.

60 states and 51 models scanned. The ordinary cuboid UV checker sees only two solid local regions
because of the custom loaders. The overlay and casing probes supplement that check. Both ZIP
comparisons isolate 86 changed PNGs with the blank unchanged. Tier swaps, auto-output markings
and live chainer direction selection still need client testing.

ed0d11d52613adcb10a3b2d1f304b06a52a7f26c4c92515c5c5f6d76292e1112  out/extended_industrialization/dist/Illustrated-extended_industrialization-128x.zip
d7e28bc05a7c0a5cdf7aa16b8e6b88bd575f41031c18e3559b1ad70147e5a4e6  out/extended_industrialization/dist/Illustrated-extended_industrialization-64x.zip
