# Utilitarian 0.19.2

Supersedes the earlier 19 block drawings. Checked 51 blockstate files and 31 local models. Checked
ClientModEvents, TPSMeter and the carpet layer. The grass tint belongs to ordinary grrass. Cursed grrass
has its own colour. The TPS gauge is static across power levels. Inverted lapis deliberately reverses
the lit mapping. Compared the stock art with PureBDcraft iron, hopper, obsidian, lamp, grass, dirt and
dispenser. Reused soil and foliage for the cursed turf and rock for the obsidian and dropper.

Projected the two hopper directions and the magnet beside stock at both resolutions. The hopper's
two-unit rim fits inside the three-unit painted border. Both partial UV results are accounted for:
the coil top has an intentional 14 by 14 hole and the carpet is an overlay. Inspected the carpet over
white and black wool and the turf as a three-wide repeat. The heart and emerald silhouettes are redrawn.
check_utilitarian.py confirms the other 18 alpha masks match stock exactly at 128x and 64x.

The first build exposed a shared hopper item branch. Retained that branch for the item alone. Fixed a
duplicate SVG clip ID, pulled the wing tips inside the frame and restored the missing eight-frame clock
sequence after the initial ZIP comparison. Checked each one-tick position clockwise from lower left.
The disabled clock is unlit. Final inventories and metadata match, only 19 block PNGs differ in each ZIP.
No live client test.

a29ecc718ed1b13d4bb35a2c1ef31faa72a60735176b154f059d1f44f2dbd6af  out/utilitarian/dist/Illustrated-utilitarian-128x.zip
15b5c786c8dac6a820dc52453543e50ff9dd4575f21711335f2900ec3dbef999  out/utilitarian/dist/Illustrated-utilitarian-64x.zip
