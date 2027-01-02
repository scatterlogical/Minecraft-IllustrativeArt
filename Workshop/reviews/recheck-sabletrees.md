# Sable Trees

ChoppingBlockEntity selects stages for 1-10, 11-21 and 22-32 food cuts.
ChoppingBlockRenderer uses X/Z as UV on a translucent quad at Y 0.502.
I compared the three stock overlays with vanilla oak end grain and dirt.
At first the final stain left too much clean timber. I enlarged late clusters
and increased opacity. I reviewed all three sheets at 128 and 64 and composited
both sequences on oak. Red scraps stay in place and the growth covers the spiral
only late. Every pixel retains or increases opacity between stages. Mean alpha
at 128 is 32.2, 79.2 and 125.8 against stock 32.6, 79.2 and 128.3.

The thin fruit template runs from 4 to 12, but ChoppingBlock.width returns 8
as the radius for both states. This can leave stains outside the thin model.
The same sprite serves the full block. I left the mod geometry alone.
Only the three sheets changed. Live thin and dynamic wood rendering remain untested.

47a28eaab395d8d058a6107a54b8ec299b66d3145ea1575f71b52d2cd287fd55  out/sabletrees/dist/Illustrated-sabletrees-128x.zip
9ec2e3c73c90e7fd3b1262728d9e6fc82bba16867eb2eb9b584db490b848d086  out/sabletrees/dist/Illustrated-sabletrees-64x.zip
