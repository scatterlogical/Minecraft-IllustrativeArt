# Create Abyss in Create Submarine 3.4.8

Compared BDcraft deepslate, oak end grain, soul sand and magma. First pass had transverse bark,
stone-like sand and evenly spaced magma. Turned the bark, switched to wind ripples, broke up the
crust lengths and brightened the foam vein. Raised the 35 by 44 vent sheets to eight and four
pixels per unit. Checked the three stepped stacks against stock, particularly the little cutout
rim and recessed throat, plus the creep seed's crossed stem and pod, sand and log at both sizes.
33 solid regions intact. The 29 other regions include zero-width stem edges, perforations and
virtual sprites. Crown and volcanic vent have no confirmed direct model binding. Liana samples
vanilla kelp. Ceiling selects air. Eleven PNGs changed.

MagmaFlowSpriteSource builds one square frame per source column for each of eight slots on each
layer. At 1024 by 128 that would allocate 1 GiB of RGBA frame data before mipmaps. Retained the
prior 256 by 32 and 128 by 16 strip dimensions. The latter matches stock speed. The former takes
twice as long per cycle as stock, as in the prior pack. The pinned atlas fixes 20 ticks per step.
MagmaFlowModel uses direction and signed position to select a slot. magma_flow.py verifies all
windows and wrap frames in both directions including negative coordinates. The original glow's
vertical boundary delta is 2.05 times its mean. Both exports pass a two-times boundary limit.
No in-game model cache, emission or shader check.

22bd9902ed0b7fdb1a3ba5dd9a257178e989b0b965b8fec5f47ffdff0d3111fc  out/create_abyss/dist/Illustrated-create_abyss-128x.zip
cfd638519ac93092d561824dd9cb66caf52441b92a830ccbfed64549adb1dd6f  out/create_abyss/dist/Illustrated-create_abyss-64x.zip
