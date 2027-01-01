# Steam 'n' Rails 0.2.1, NeoForge 1.21.1

I redrew 699 block paths. The blank tieless crossing and invisible renderer pass remain native. The block
recipes no longer read the previous direct poses, layout table or pack art function. The cutouts constrain
transparency only. Existing non-block entries are unchanged.

I checked the pinned Railways and Create 6.0.10 JARs, including JSON parents and partials, NeoForge OBJ
materials and flipped V coordinates. CRSpriteShifts, BoilerCTBehaviour and AllCTTypes establish three
different atlas orders. I followed the bogey, semaphore, coupler and switch renderers, dye substitution in
BufferModelUtils and the held-item frame swap in PhantomSpriteManager. The visual references included the
stock sprites and vanilla BDcraft rails, piston, timber, copper, iron, blast furnace and glass.

I compared the first exports with the originals by design family at both resolutions and inspected the
occupied regions of the larger sheets at export scale. The first pass had bearings cut across tapered axle
UVs, compressed blackstone sleepers, unnecessary internal tank bands and crowded perimeter rivets. I rebuilt
the axle tips and hubs, clipped stone at its normal scale, limited tank bands to exterior edges and removed
extra perimeter studs. I also corrected the tank window widths, brass stack slots, portal colours, buffer
edges and bamboo end grain. I rechecked the changed regions and assembled three-block boilers and three by
three tanks and coach panels at 128x and 64x.

All 699 paths passed the raster and size checks at each resolution. The 156 connected sheets had correct
slot occupancy, all five phantom pairs had an empty second frame and each indicator family had distinct
states. At each resolution 648 sprites matched the stock alpha threshold at every source pixel centre.
Differences include the faceted boiler ends, two track variants, partials with unused margins and the
assembly overlay. I checked colour variants by template and sample, not every permutation. Some unbound
partials including the spring and monorail frames use manually positioned UVs. These are 2D inspections.
Bogey movement, portal fades, mip transitions, semaphore glow and load order still need an in-game check.

Run `python Workshop/reviews/check_railways.py OUTPUT PINNED_JARS --evidence PROOFS` on the PNG tree.
The ordered filename and PNG hash fingerprints from this pass are

- 128x `f90f50b337009e4730c79567702aea5a0252f33b81e737e07e840db0ffa3b336`
- 64x `4976b10e8775572dfc99d7570620c820bdae37ebe670b2876674e6a5f1f87efb`

The digests include the [shared rail fastening recheck](recheck-track-compat.md).

These hashes include the [mount and solid face corrections](recheck-track-uv.md).
