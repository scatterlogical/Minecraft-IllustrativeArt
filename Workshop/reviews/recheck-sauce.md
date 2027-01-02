# Sauce | 0.0.61.100 from Ars Elemental

Checked ModRegistry, formed variants, the valve tile's core lookup and DynamicSourceJarRenderer.
The frame disappears on formation. The valve and core stay visible. Stock binds both to the core
despite a separate inlet sprite. Added one cube_all override for the valve, also inherited by its item.
The source comparison in sauce.cjs first checks the duplicate binding, then shows the intended port.

Compared amethyst facets, enchanting table trim, gold and water. Drew joined violet paths around a pale
core, uninterrupted gold on the frame axes and a recessed concentric valve. Checked all six plinth
orientations plus the three cubes with sauce.cjs against staged assets at both sizes. The star stays
inside its shelf and the tiny clasps stay separate. Restored the single 216-alpha plinth texel at
29,21 after the first mask check. All six alpha planes now match, 38 solid regions intact, four partial
or small samples covered by the mask comparison. All prior entries outside the six PNGs unchanged.

Viewed phases with SourceFluid's default B55AE8 multiplier. Flow repeats each cell four times per
frame. check_motion.py passed the 16 flow and 20 still frames including the 38-step return sequence
at both sizes. The scaled Ars Nouveau jar and configurable colour were not tested live.

7e4ebfb95b529b4b6afc20841b7fa5780be0efb73e8a7b679646e4e1e7758959  out/sauce/dist/Illustrated-sauce-128x.zip
0ce03827cee1a25b3a4079b1006d80816f96ef17cff9f7563b6bca96cb859340  out/sauce/dist/Illustrated-sauce-64x.zip
