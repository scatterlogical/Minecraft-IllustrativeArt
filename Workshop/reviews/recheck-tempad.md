# Tempad 3.0.4

Compared 12 sheets at both sizes with the JAR. Used PureBDcraft copper, lamps, observer and table
references for the contrasting housings, controls and display recesses. Checked both faces of the
combined workstation against workstation_full and the separate terminal offset in WorkstationBlock.
The fixed item added by WorkstationRenderer is outside this review. Inspected both marker orientations,
including a cyan test tint for the marker only, following TempadClient's colour registration.

First pass pulsed a single jewel. The original metronome fills from the bottom, so replaced it with
three segments and checked all six frames, interpolation and the return to empty. Changed the round
projector lamp to a directional readout. Checked all four combinations from both sides. Pixel differences
are confined to the original 6 by 6 screen, 6 by 3 card and 26 by 6 tape regions in both builds.
140 solid and 34 partial/subpixel regions retained, all masks exact. Other archive entries unchanged.

bec48a421ffd8c9f7f104efe9f7ac435d6222177c934261bd4a8711d452e1fa5  out/tempad/dist/Illustrated-tempad-128x.zip
f0106daf54cc22a6d130ebac8a368564c7f70e2ff351e7fd7cf298f7fdde9938  out/tempad/dist/Illustrated-tempad-64x.zip
