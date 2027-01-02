# Create High Seas in Create Submarine 3.4.8

Compared wool, planks, copper and chain with stock. The sail model samples only the top quarter of
each edge and uses Create's canvas elsewhere. Viewed all sixteen assembled sails. Replaced two wide
straps with four narrow bindings at 3, 5, 10 and 12 to meet the canvas. Rechecked at both sizes.
Rudder uses Create's copycat base. The oar is an item sheet, checked on oar_of_boat.

BoatEngineRenderer draws partials behind a zero-area state model. high-seas.cjs checks both sides
off and powered, the two glow phases, lever and leg pivots at 20 degrees either way, exhaust scale
and propeller. Added recessed side vents and a brass badge after the first blank flank. Changed
the SVG clip names per frame after production caught duplicate IDs. Both moving sheets retain
six-tick playback and matching bright slots, with the seven near-opaque glow texels made solid.

Checked ring and ring_corde. Replaced stray pastel cap samples with red, kept the four white bands
and added turns to distinguish the roped winch. Viewed both sides of the 78-part wind vane and the
fixed base, with separate beak, wattle, wing and foot islands. anchors.py checks the OBJ with and
without the cable. The item explicitly flips V and the block JSON omits it. Unflipped stock has
gaps through the arms. Backed the entire solid iron mesh atlas, then checked both conventions again.

Both exports change only 26 PNGs. All 419 solid regions intact. Twenty partial or tiny regions include
the glow planes and zero-area samplers. No live Flywheel, sail physics or shader check.

f364d69cfb5e535a9987cd432ef84f759b12227c214cd9a22659c2edf3e6560d  out/create_high_seas/dist/Illustrated-create_high_seas-128x.zip
07d8ed243e269f9ccad28bcdf859e7c91156a269a1f04d222bc737bb6344e54f  out/create_high_seas/dist/Illustrated-create_high_seas-64x.zip
