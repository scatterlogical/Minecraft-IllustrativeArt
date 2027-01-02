# Create Aquatic Ambitions 2.0.4

Supersedes the migration review. MechanicalConduitRenderer uses the eye with the inactive body or
rotating cage. FakeConduitRenderer adds the two winds to an otherwise empty model. Kept the fake
sprite blank. Compared prismarine, sea lantern and vanilla conduit references. Inspected the alloy,
stand, item, both power poses and eleven wind poses against stock with the same PureBDcraft entity
textures. The eye stays visible behind the rails. These are fixed poses without player tracking.

Moved the two lower fasteners, opened the lower rail and filled a missing edge texel after the first
mask comparison. check_wind.py confirms exact static masks and matching visible frame occupancy at
128 and 64. Only V 4 to 8 is sampled. Omitted unused marks outside that belt. The tapered glints
start later on the vertical sweep, then both clear at the loop boundary. Checked both full strips.
No lost UV regions in eight models. Only four PNGs changed in each ZIP.

f1152f9cda1c33924b0c19374e5790efad056da32c82d67a2b958538bee432d0  out/create_aquatic_ambitions/dist/Illustrated-create_aquatic_ambitions-128x.zip
f47f860b1799c1d268191f3d18c0a34db445946584388ff11a125f9b788e7cc0  out/create_aquatic_ambitions/dist/Illustrated-create_aquatic_ambitions-64x.zip
