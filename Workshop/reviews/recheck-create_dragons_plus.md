# Create Dragons Plus 1.11.9

Supersedes the migration review. Read the four facing pairs, angled hatch model and both tanks.
The open sprite is the sloped grate on the same model. FragileFluidTankRenderer supplies the fluid
separately. Kept Create 6.0.10 inner and window sprites in the projections. Used PureBDcraft copper
trapdoor, oxidised copper and gold references for the casing, Levitite fittings and bands.

First pass lost the two hatch floor crops ending at V 15.1. Extended the backing to sheet row 30.25.
check_hatch.py verifies exactly 96 by 2 extra opaque pixels at 128 and 48 by 1 at 64 and no other
mask differences. Rechecked 59 models with zero lost regions. Compared all four hatch views and both
tank variants against stock plus all six flat exports at both sizes. Grate holes remain open, gold
bands meet at the lid and the two materials read distinctly. Only six PNGs changed at each size.
Offline views omit live fluid levels, impact particles and waterlogging.

c09285aedd6a979ae77169c204ac6418f6c71f2f2cbee9ef2863db12398b7c2a  out/create_dragons_plus/dist/Illustrated-create_dragons_plus-128x.zip
f810c8e299494d54f7f26551a17975682b1aad443661e0e7460e3e1f4f6ec0c3  out/create_dragons_plus/dist/Illustrated-create_dragons_plus-64x.zip
