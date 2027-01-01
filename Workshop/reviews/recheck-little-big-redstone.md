# Little Big Redstone 1.9.13, NeoForge 1.21.1

All 73 block PNGs now use a dedicated circuit and folded paper composition with shared components.
The pinned JAR supplies all 73 originals. The supplied inventory showed no donor conflicts.
I checked the chip and note loaders, block registration, baked models, overlay renderers and Tesseract
1.12.19 direction helper. I inspected the original and both export sizes, comparing the materials with
the supplied BDcraft comparator, repeater, observer, iron and lamp textures.

The chip draws a full cube plus independent signal overlays on wired faces. I matched contacts across
the three surfaces, reduced idle brightness and moved the first pulse out from behind the metal trim.
The socket stays neutral until a lamp is fitted. I replaced the arrows with the six translucent direction
frames and removed an inner highlight that clipped their openings. The sticky note actually samples two
7 by 7 regions. I moved the folded sheet and its back into those slots and fitted white, dyeable writing
inside the front. The previous text straddled the edge of that region.

Both standalone packs passed the standard 227-image checks. Across all 48 strips I verified every hold
and change against the 24-tick sources, including the playback metadata. I checked the six indicators,
lamp masks and contrast, moving contacts and all 16 note pairs in both ZIPs. I reviewed 56 three-way
projections of the original and both exports, including all 16 chip dyes, the full red cycle, the
underside and eight lamp combinations from two views. I rechecked the changed surfaces and overlays.

These are offline checks. I used sample light and dark text dyes. I did not test every dye pairing,
the separate displayed item, live overlays, light changes or animation in Minecraft.

Use `python Workshop/reviews/check_little_big_redstone.py PINNED_JARS OUTPUT PROOFS` with the two
standalone ZIPs in OUTPUT/dist. Use `node Workshop/reviews/little-redstone.cjs ASSETS OUTPUT PROOFS`
with the extracted JAR assets and the raster tree in OUTPUT/png. Ordered block PNG fingerprints follow.

- 128x `a9de153f7b6f79810aa8a9ca7677ab5a5e95359d0218f256671014d7eb48093e`
- 64x `40e8a236514a986868e0c196888c92724e68c950e4a1191bb8fa898218e6f40e`
