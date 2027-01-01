# Create 6.0.10, NeoForge 1.21.1

I replaced the previous block drawings and removed their direct poses and layout table. The new recipes use
the shared material library and separate fittings, windows, moving parts and underlays. The opening masks
limit transparency only. The pinned Create JAR supplied 961 sprites. Design n Decor 2.2b supplies 16 more
seat tops in the Create namespace. Item, GUI and entity entries were left alone.

I compared the stock art to the user's BDcraft stone, timber, glass, copper, iron and machinery references.
I followed blockstates, inherited models, partials and the sprite shifts in AllCTTypes and AllSpriteShifts.
The source checks included belt travel, saw direction, cog rotation, burner UV offsets, vault connections,
panel tint, funnel flaps, toolbox and postbox renderers. The model scan bound 565 paths directly to faces.
The rest include dynamic swaps, connected atlases, particles and parent textures outside the two model
namespaces scanned. I positioned those from stock regions and applicable renderer logic.

I inspected actual 128x and 64x exports by design family, including the occupied regions of part sheets and
all frames of the bell, saw, experience and panel animations. The first exports had gaps around the mixer,
boiler gauge and wheel, oversized openings in the basin, misplaced rail ties and an incorrect cap template
size. I adjusted the component extents, reshaped the herringbone, corrected the door glass, shortened the
boiler opening and matched the controller rail cutouts to its tint layer. I rechecked those exports and
assembled three-by-three casings, tanks, vaults, masonry and industrial windows plus five two-block doors.

All 977 PNGs at both sizes matched their source dimensions at the intended scale. The 107 connected and
vault sheets matched stock slot occupancy. I checked 33 state groups, the exact travel period of 36 belts
and all four animation settings. The models retain eight and sixteen physical teeth with 45 and 22.5 degree
pitch respectively. I checked beam spacing and the renderer's half-pitch offset. The art adds no teeth.
At 128x, 853 sprites matched every original alpha threshold sample. At 64x, 848 did. Differences include
angled blades, bar spacing, glazing, scaffold openings and unused sheet margins.

These are source, 2D visual and raster checks. I sampled repeated palette variants by template. I have not
verified every loaded parent, folding door orientation, moving contraption, shader or tint in Minecraft.

Run `python Workshop/reviews/check_create.py OUTPUT PINNED_JARS --evidence PROOFS` on the PNG tree.
The ordered filename and PNG hash fingerprints from this review are

- 128x `2448b1cfa693f195f9c5f04352d432fa274a69da2b2bea6cfd159ffcff42c671`
- 64x `f06e6f7fe060b10746c086d1d42c3704a3ad5c549186b575c57e50a2b4ae3168`

The digests include the [shared rail fastening recheck](recheck-track-compat.md).

During the Bits 'n' Bobs migration I moved 23 hydraulic and tank drawings into legacy/hydraulics
to support dyeable parts. I compared all 977 generated art objects with the same shared rail code
before and after the extraction. They matched exactly. I rerendered the 23 affected paths and the
PNGs matched byte for byte at 128x and 64x. The optional Create check in check_bits_n_bobs.py
locks the undyed outputs.

These hashes include the [mount and solid face corrections](recheck-track-uv.md).
