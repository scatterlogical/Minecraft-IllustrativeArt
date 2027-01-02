# Macaw's Roofs

I followed RainGutter water and shape variants through the channel and outlet
parents. The short drop animation uses separate samples for the flow, lip and
splash. All four outside-pack samples are the native empty air placeholder.
I compared clay courses, slate, grass, hay, bamboo, water and the stock dye set.
The stock water strip is identical to Furniture. Both now use basin-water and
the two packaged strips match byte for byte at each size.

Reviewed all 29 sheets and both sequences at 128 and 64. Checked roof ends,
a pyramid, straight wet and dry channels, corners and a running downspout.
The first thatch looked like bamboo. The next had flat cut lines between rows.
I reversed the overlap, repeated the boundary course and checked two-by-two
tiles and both assemblies again. I varied the grass tips between UV bands.
The splash and grass silhouettes are new. The 16 and 32 frame sequences
retain two ticks per frame. The 605 state files yielded 4,555 solid regions
with none lost and 45 partial or tiny regions. No direct model use found for
bamboo_block or water_still_second. No live rain or neighbour simulation.

988dc6358acc95b8569a38268ac914dfef7c64126da1238d63f5875134163cd2  out/mcwroofs/dist/Illustrated-mcwroofs-128x.zip
b3c6fba3a74f67f2ab2d08eb7cbe30131c1533bb45181c8fdda835b916f1c8dd  out/mcwroofs/dist/Illustrated-mcwroofs-64x.zip
