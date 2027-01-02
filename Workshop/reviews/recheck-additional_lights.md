# Additional Lights 2.1.10

Supersedes the migration review. Followed FireTypes, set variants and the lamp and torch parents.
The lit sprites sit horizontally below the crossed vanilla flames. Used the PureBDcraft lanterns
and glowstone for the two light families. Compared all six flats and all four frames of each large
bed at both sizes. check_motion.py matched interpolation, 20 tick timing and distinct poses.

The first glass pane passed the UV scan but the wall light appeared detached. Replaced the pane
with reflective glass fittings in the three models' sampled islands. Compared those three mounts
again alongside two iron controls. The supports meet the light. The technical glass sheet thus has
different alpha from the source. Checked the eight set beds separately in embers.cjs. External
campfire sprites were unavailable so flame occlusion was not verified. 411 models scanned with no
lost regions. Only six PNGs changed per ZIP. No client lighting test.

b377bb6d9a2681a86c890428f91f565ed5a5e88f1b828ca612154f5e68b71e43  out/additional_lights/dist/Illustrated-additional_lights-128x.zip
f8ea11b3a7be86c9a73f7f607ed4e99d938913c7a2921270c00e0094ce22402c  out/additional_lights/dist/Illustrated-additional_lights-64x.zip
