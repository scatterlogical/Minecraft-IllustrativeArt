# Sawmill 1.8.1

Supersedes the migration review. Compared the stonecutter saw and table with spruce and dark oak.
SawmillBlock selects an inverted bench on upper placement. All eight states and the item use saw,
so the darker sawmill model was reviewed separately. The two unit blade crop runs down the centre
slot. Used shared timber and bolted guides, with alternating tapered teeth in the original footprint.

Compared all eleven flats, both strokes and nine projections per stroke with stock at both sizes.
The preview initially failed on the external cube parent and four unbound edge faces of the spare
model. Used the explicit elements and probed those zero width edges with magenta. No marker was
visible. No further art changes. check_saw.py verified ten exact masks, continuous blade spine and
alternating tooth positions. check_motion.py matched two ticks per frame. No lost UV regions or
unrelated ZIP changes. Offline views exclude live waterlogging and cutting effects.

d67f881ebbe4ac0ce3d9af3d9ac6ee6b251da9d07e7f884b25fb589ec868f86c  out/sawmill/dist/Illustrated-sawmill-128x.zip
8d56c612bd1226e74c7228592c6a5daa807d2ec75384873b501c573e4fdc543c  out/sawmill/dist/Illustrated-sawmill-64x.zip
