# Steam 'n' Rails compatibility tracks

The 358 sheets come from Railways 0.2.1 on Create 6.0.10. I checked each mod's TrackCompat class,
GenericTrackCompat, TrackCompatUtils and the Bezier rendering mixin. A registered wood has standard,
narrow and wide models plus three partials per gauge. These are compatibility assets. Their presence
does not establish that a tree mod or the particular integration is enabled.

Compared the source sheets with the rail, timber and iron references in PureBDcraft 128x.
I used the shared sleeper, steel section, board grain and fastener drawings. The shared file is
BlockGenerators/legacy/tracks.cjs. The former Workshop/tracks.cjs now handles inventory and cargo only.
I compared the timber colours for all 70 woods, inspected each distinct sheet layout at export size
and compared assembled views with the stock geometry. The first pass showed pins near the middle of
the sleepers. The model mirrors half a tie and crops that half differently for each gauge. The new
pin centres bracket the rail at 98 and 150 on the 256-unit drawing. Rechecked straight runs,
crossings and portal fades, including the narrow and wide crops, at 128x and 64x.

| Pack | Sheets | Models | Distinct UV rectangles | Findings and changes |
| --- | ---: | ---: | ---: | --- |
| Blue Skies | 30 | 270 | 426 | Restored the Dusk pulse across all five sheets and inspected all four frames. |
| BYG | 140 | 1,260 | 1,988 | Added multicolour grain to rainbow eucalyptus. Other timbers use their own palettes. |
| Create DD | 20 | 180 | 284 | Matched rubber's copper accents and Spirit's pink fasteners and rail heads. |
| Nature's Spirit | 68 | 540 | 852 | Eight portal sheets under olive are unused duplicates. Kept their correct woods. |
| TFC | 100 | 900 | 1,420 | Checked the dark and pale extremes and the kapok assembly. No extra geometry needed. |

Run `python Workshop/reviews/check_track_compat.py JARS out --evidence LOCAL_FOLDER`. The checker follows
210 state files and all 45 parent geometries, including OBJ material maps. It compared occupied source
UVs at the alpha cutoff, checked the packaged playback and verified the eight duplicates byte for byte,
both in the source and in both exports. All 441 non-block texture and metadata files matched the earlier
build in each size. Views show upward faces with their model rotations. I have not observed the live
curves, distance transitions, portal blending or mod detection in the client.

The shared pin adjustment also reached Create, Railways, Twilight Forest, Biomes O' Plenty, Hex Casting
and Quark. Rebuilt both standalone ZIPs for each and checked their non-block texture bytes again.
Railways had five correctly empty phantom frames missing from its export declarations. Twilight Forest
had four repeated crack clip IDs at wrapped edges. Fixed the declarations and the shared masonry mask,
added regression tests and rechecked the castle, maze and underbrick cracks at both resolutions.
The package checks and the pack-specific verifiers passed after correction.

SHA-256 over sorted texture names, PNG digests and playback digests from the checker follows.

| Pack | Size | Digest |
| --- | --- | --- |
| blue_skies | 64x | `7bff1fa2cdcdb2e637ba867b4b5736030687c31e574bd0cfe8bf6aec18d2a95b` |
| blue_skies | 128x | `11b43bb550d84b32685a50f3e49af62948d58be60a6836f00a79912222a4efa0` |
| byg | 64x | `49333dc52492f5c57683497869881d3c44d52479b7c66ecfc3b1b6093076b4d7` |
| byg | 128x | `70a5dece131f2797eef99274e9bcd31d4e270f079d532081baed7f4313c3f005` |
| create_dd | 64x | `b6166fbddd5da2cd9e3883294f853a0b0de88a4d29e82ebea23140149bf4f399` |
| create_dd | 128x | `f79c7619b356b1ad992a4aae6c419d6d72597b2589fa44490948775235928756` |
| natures_spirit | 64x | `b9f207b03e4e44d8c0d543cbf94c2a9eff680a67b8c04b0c72888d11d88564f4` |
| natures_spirit | 128x | `8e0daaf963daf9e9b7edbaa0adf2161a35b532160bc3fdc5e4fd9af3b2c401cf` |
| tfc | 64x | `cb0f3be05f01febda7bda10f5c1d2a06d82f0098a3d3bc98a75d003de394ea37` |
| tfc | 128x | `5a891874123c9bc3497c2c5b4635a91fabcaa62a63d7e285c180b13af1377f29` |
