# Moonlight 3.7.2

Reviewed the spawn box column against its JAR model and the vanilla pack's respawn anchor. Retained the
half-lit face and inspected all four sprites at both sizes. Only the split face and lid are bound by the
stock blockstate. The fully lit and dark variants are supplied separately.

Checked the ten strips against the soft fluid definitions, tint defaults and vanilla water, lava and honey.
XP and honey keep their colours. Potion, breath and magma remain neutral for tinting. Changed the flowing
pattern seed after the first comparisons showed matching bubbles on the still and moving sheets. Inspected
first and middle frames at both sizes, compared every alpha pixel to the scaled source (including the
transparent right half of potion flow) and ran check_motion over all frames in playback order. Preserved
the reverse leg for magma, the milk return frame and interpolation settings. Only 14 PNGs per archive changed.
Offline review does not simulate the final tint supplied by other mods.

977e7bb9f83767c24daa6372a2d93968056b5e2d137d1f63c8c417d174de8e2c  out/moonlight/dist/Illustrated-moonlight-128x.zip
fa3dd57d5242d656fdef424c3ec37d86cdc8398bc228106a5c161da69b3ea81d  out/moonlight/dist/Illustrated-moonlight-64x.zip
