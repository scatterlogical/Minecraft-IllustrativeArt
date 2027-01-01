# Rechiseled Create 1.1.1, NeoForge 1.21.1

I traced 1,705 variants across 242 blockstates, 510 block models and 242 item models in the pinned JAR.
RechiseledCreateBlocks registers glass pillars with two plank ends and four window sides.
WoodTextureProvider generates extra combinations. Sixteen of the 196 PNGs have no direct binding in
these models. I kept those eight window pairs in the same families. Four helper templates remain native.
The 24 mechanical chisel poses select two Create saw housings. MechanicalChiselRenderer,
MechanicalChiselVisual and the item renderer supply the shaft or half shaft and the separate Rechiseled
tool. I left those external bindings alone.

The old pack repeated one drawing for six rose quartz cuts, put a star in the swirling window, crossed
the diagonal bars and lost the different brick bonds. I compared it with stock and the BDcraft plank,
glass, andesite, granite, quartz and amethyst references. Nine timbers now use the shared chipped planks.
The side drawings fit the rails, leading, paper, jambs and carved curl to each design. The 14 stone
families use shared rock planes with different stretch and relief, or masonry with upright returns,
herringbone or paired courses. Rose quartz has an inlaid star, crushed facets, a polished inset,
brickwork, stepped squares and jewelled tiles. I removed the old renderer, layout table and competing
behaviour entries.

Fusion 1.3.15a selects slot zero on regular faces. The 432 connecting models specify contact tests
including the alternate horizontal window parent and stair neighbours. I checked the Simple and Full
handlers against 73 four-by-four and 42 eight-by-six sheets. The latter omit two empty padding rows.
I declared their unused slot at (1,5) after the exporter flagged it. All 115 metadata files match stock
semantically. The visual passes caught grain outside narrow rails, a floating curl and an oversized
rounded opening. I clipped the rails, joined the stem and narrowed the jamb openings in tall runs.
I also corrected quarter diamonds at inside corners, inset the glass lead and strengthened the quartz
border. The final pass removed a spurious crossbar on isolated paper windows and put the rails back
at the original heights between stacked panels.

After a workspace reset I restored the source from recorded edits and rechecked both production ZIPs.
Both passed the inventory and all 3,142 occupied Fusion cell checks. I inspected stock, 128x and 64x
images by design, including isolated styles, three-by-three assemblies, ends and 24 projected views.
The generic UV scan found no local explicit face rectangles. The projections use isolated Fusion faces,
Rechiseled top stair geometry, standard cube and slab proxies and the actual Create saw models.
External saw views use stock Create textures in all columns because no current Create export was
available. The vanilla stair parents, live contact predicates, moving tools, transparency sorting and
in-game mipmaps remain untested.

Run `Workshop/reviews/check_rechiseledcreate.py` with the output root and pinned JAR directory.
Supply `--stairs` with the Rechiseled 1.2.6 JAR, `--stock-saw` and `--evidence` with a destination for
model comparisons. The existing `Packs/rechiseledcreate/test_windows.py` also passed.

## Ordered PNG fingerprints

- 128x `e696b0cfa536ea6576ac355bce061d3dea5040e2724666235da88e974a101e29`
- 64x `4b2d7c3fba79228f86062e506ef407ab7db4ce2dff4a1f70d20d6ab716686c80`
