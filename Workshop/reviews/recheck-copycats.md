# Copycats 3.0.11

CopycatModelNeoForge selects the three bare frames by colour index modulo three on multistate blocks.
Applied BDcraft iron-bar corner light and copper rivets to one crossed frame. Retained clear centres,
with diagonal glass glints only in the window's lower UV half. The colour chart had no placed binding
in the JAR. Rebuilt it as a procedural hex coordinate key. Digits are tiny at 64.

Inspected the three cubes, normal and vertical slopes, quarter sheet, window and large wheel at both
sizes beside source, with Create base faces staged. First run exposed eight small gear crops losing
corners. Backed those strips locally. The first wedge was upside down despite passing the UV test.
Reversed its row order and rerendered. copycats.py checks both cuts against each pack's own frame
away from antialiased boundaries, including stock at 512. Output slopes use one tile at 128 and 64.
All 11 solid crops intact. The other eight include openings and thin faces. ZIP changes limited to
eight PNGs.

Checked the model's sixteen teeth and CopycatLargeCogWheelModelCore's four groups of four. Retained
the mechanical geometry and did not paint extra teeth. Dynamic material swaps, Flywheel motion and
live meshing remain untested. The bare models still mix in Create's own base on adjacent faces.

b13cc9184ae78a4fecad9780a8b83ef827a6667936689b1c3ee89b38137c3428  out/copycats/dist/Illustrated-copycats-128x.zip
d3cc27d3051cbb93589930eb20613c452886e0e2b72dd34133177e58ba5f9f36  out/copycats/dist/Illustrated-copycats-64x.zip
