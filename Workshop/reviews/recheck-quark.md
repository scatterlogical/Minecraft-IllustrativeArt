# Quark 4.1-490

The two jars supply 416 Quark block sheets and 15 Railways 0.2.1 track sheets. The inspection included the
stock sprites, 809 blockstates, 1,469 block models and the separate tiny potato models. TinyPotatoRenderer
selects a baked named model and adds equipment. PipeRenderer draws a separate flare and the moving items.
I compared the 128x designs against the BDcraft bookshelves, logs, leaves, stonework, crystals and ladders.
The track set uses the Railways component, with matching gauges in each of the three timber palettes.

The first projection and UV pass caught 129 regions with lost solid coverage. I moved the grate bars onto
the sampled strips, supplied the rope end and separated the potted fruit sides, tops and chorus soil from
the plant planes. Repeating cloth and boards now stop at seat boundaries. I turned the bark upright, gave
unstripped ends a bark rim, overlapped the shingles and wrapped the large corundum facets. The rigid lichen
wheel became a branching growth. I checked all 431 first-pass faces and revisited changed designs.

The assembled view with BDcraft's pot sprite showed holes through the ceramic. Twelve Quark models have
explicit pot walls that sample holes in that atlas. They now bind the clay to free space left of the sea
pickle in Quark's own atlas. The build includes twelve model JSONs. The geometry, plant references, UVs,
tint and culling match the jar, with the flowerpot slot rebound. No Minecraft resources are replaced.
Reprojecting also caught the separate head of the sunflower. I realigned its two faces and stem and
checked it from the side where the angled head is visible.

## Checks

- Inkscape generated both sizes. The 713 other texture and metadata files matched the previous release at
  each size. The first inspection covered individual faces, followed by projections of both stools, the
  magnet, grate, pipe parts, rope, four named potato examples and all twelve explicit potted plants.
- Run python Workshop/reviews/check_quark.py with the Quark jar, Railways jar and out/quark. It checks
  shipped paths, the 12 models and clay alpha, all grate openings, all three magnet overlays, stripped and
  regular logs, and the five and four distinct frames of the two lanterns.
- All 741 comparable solid UV regions passed at both sizes. The ordinary model check excluded 101 partial
  or subpixel regions and a root sprite found only in the optional programmer art. No base blockstate
  referenced those root models. The projection does not simulate tint, entity motion or shaders.
- No client session. In-world rotation, moving items, named potato equipment, the cloud particle
  and downstream packs with competing model overrides still require client inspection.

The 128x and 64x ZIP SHA-256 values for this run are

- 128x `6ad813a761372e2a066320f10c4163edf36eacc0c01101e6cbff4539f83265aa`
- 64x `7a7fa921e39b435d0e69ef1a07cd200ac162156cd5749b965817f84ecf2be766`
