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
| blue_skies | 64x | `eca616ad64c55ebcf26989c3cbb87b1e67a1a7a2ace02000a243c5801ba32ff7` |
| blue_skies | 128x | `1913f1e91dc9d1cfb5288532be45c0f25da847dfb017133a704ccbd859b63d2d` |
| byg | 64x | `87eecb8f7ef8d8e06918141b0668eed5309367ed76ebea5eb7aba67790b393ed` |
| byg | 128x | `00ee9f31cde8b60d7329f1d6ce4fd6cf83d4683915c099f812e686e96aafeee3` |
| create_dd | 64x | `76d59731bd7d8c973875f6d268531fc374c9515928dffec9d30164164a93de84` |
| create_dd | 128x | `752f3e86a385a0f5a4c8678b9e26dd35066cd6d2ea8c479207f359a034c60da1` |
| natures_spirit | 64x | `03c258b25b5b87c895f6c44c7511c7a867f718ec5d7658481ef5fa2a660008c8` |
| natures_spirit | 128x | `d5548918eedc993aa79e6b355c95e46d910552f78a698394262b3e1407ee1ef9` |
| tfc | 64x | `ada982519f98308a28cbb428a8919ee68a91de4ce5e4f9c663ca9d9ff1ab8bc1` |
| tfc | 128x | `6acd38d4c0ccb7336dd8a44d0744dc2ae964a173eab7ba00be83613c377ba12f` |

These hashes include the [mount and solid face corrections](recheck-track-uv.md).
