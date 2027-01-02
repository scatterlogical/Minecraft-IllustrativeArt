# Create Numismatics 1.1.0

Read vendor, depositors, terminal and salepoint states and VendorRenderer. The rotating item is centred
at 0.6 or 0.65 block height. Kept the glass clear there. Compared the 39 sprites with vanilla barrel,
lectern, hopper and comparator and Create casing materials. Matched the pink and green drum strips,
separate endcaps, reader teeth and right-angle side UVs. The terminal samples a full rear face from
a half-painted texture. Extended that backing before the first render. No subsequent repaint needed.

Inspected both sizes flat and registers.cjs views from four directions, with stock and rebuilt Create
casings. Checked open and locked slots against a standard orientable cube approximation. No magenta
markers visible at these angles. The two register models have no selecting blockstate in this JAR.
The creative register points to absent shop/register/creative_casing. For that preview only, used
the Create casing named by its particle. The unused shop_vault also references absent stock images.
Left those dormant models alone. 7 state files, 11 models, no lost sampled regions. Only 39 PNGs
changed per archive. No live item rendering or transactions tested.

07cbd9a14af60887a323aad077e953ad7340c22e3537c49717cc36bf6b4905e6  out/numismatics/dist/Illustrated-numismatics-128x.zip
44ecab432dc939cdedd53ef775005072a3039a5c6533489fa7207e02d7a88e7b  out/numismatics/dist/Illustrated-numismatics-64x.zip
