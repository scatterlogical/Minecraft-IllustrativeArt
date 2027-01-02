# Sophisticated Core

The fluid extension binds both XP sprites to ModFluids' experience type.
The screen also samples the still sprite. I compared both stock strips to
reference water, honey and slime. The first pass had directional stripes on
the still surface, so I switched it to slowly changing pools and kept moving
ribbons and bubbles for flow.

Reviewed both 32-frame sequences at both sizes and rechecked the still sequence
after the change. The bright rims stay readable against the darker pools.
check_motion.py verified 32 distinct frames each with the original three-tick
cadence. The last-to-first delta at 128 was 3.30 still and 45.13 flowing,
close to the interior ranges 3.30-3.57 and 42.14-45.06. Alpha and all other
ZIP entries match. No live fluid mesh or tank test.

3c9813b766221d2e4368f1800e4f3d412b2e0d97e96ca84f4029035d64302415  out/sophisticatedcore/dist/Illustrated-sophisticatedcore-128x.zip
265a3556ec023b2f6aa0ca26bac64b38c9a7fa3415e570e615f93133b67ccd24  out/sophisticatedcore/dist/Illustrated-sophisticatedcore-64x.zip
