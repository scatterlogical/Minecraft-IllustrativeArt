# Refurbished Furniture 1.0.22

All 472 block PNGs now use local compositions over shared timber, rock, textile, hardware, core
and instrument drawing functions. The previous route mixed whole-tile art with transferred UV details.
In particular a 16-unit furniture face in a 128-unit connected table sheet needs its own 128 pixels.
The new sheets use eight pixels per model texture unit at 128x, four at 64x.
This makes the largest sheet 1024 by 512. No imported artwork is needed to build.

## Inspection and adjustments

- Read the pinned NeoForge JAR's 449 blockstates, 2,129 block models and 24 extra models, including
  Framework components, reversed UVs, hinge and connection variants. Of the 472 textures, 442 bind
  to faces, 29 are particle swatches and the plain plate has no local model binding.
- Compared original sprites against vanilla PureBDcraft planks, doors, workbench, barrels, wool,
  iron, furnace, lamp, glass, quartz and stone. Reviewed the rendered atlas designs at native
  128x and 64x density in 73 material and design groups, plus finish variants, particle swatches,
  and orthographic face assemblies from the JAR. Checked joined tables, desks, drawers, counters,
  sofas and two-piece baths. The table centre repeats without an extra border.
- The first projections exposed grille and shelf swaps on the fridge and freezer, timber on one
  sofa arm, misplaced tap colours, the toilet pedestal picking up seat paint and mixed cooler panels.
  Reassigned those UVs, restored cabinet hinges, moved fan fasteners to the blade roots and refined
  the hood sides, bin, grill, post box, seat corners and toaster lever. Rechecked the affected views.
- Read ClientBootstrap and the block entity renderers for dynamic layers. The stove retains a
  neutral burner for the lit tint. The fan blade, light falloff, electric node states, glass apertures
  and TV picture area stay separate. No block animation sidecars. Twelve native TV channels and 61 unrelated
  generated entries remain unchanged.
- Also replaced three in-world link overlays under `misc/`. DeferredElectricRenderer uses a quarter
  of the second row for vertex tint. The previous lightning pattern appeared there and the lamps
  missed the slots. The tint field is now white and the lamps reuse the model design. LinkHandler
  scrolls V with an additive blend. I replaced the stamped shapes with clean repeating bands and
  inspected the two by two repeats at both sizes.

## Evidence and limits

Run `python Workshop/reviews/check_refurbished_furniture.py BUILD_DIR JAR_DIR` with the rendered
catalogue and pinned JAR. Both sizes passed 472 dimensions and mask checks, 14,939 in-bounds UV
regions, 88 state comparisons and 160 table centres. Glass glints and lattice openings are redrawn
within 66 bounded apertures. Elsewhere opacity matches the source. Workshop verification passed
for 536 generated entries per size. The visual review applies to these ordered block PNG digests.

| Scale | SHA-256 |
| --- | --- |
| 128x | `d16ff83a5a634a77987b8552074717aa2ce248be85eab9739ec6f3f8c1285aa6` |
| 64x | `9f7aa52e456de253c204cd13a08ba8e904fe15e3f88658b31b8cd3ee1bde7577` |

The verifier also checks overlay masks, node alignment, tint and stripe repeats. Overlay digests are

- 128x `9437255253c935f1539dd41806edc0ae21dfcd70f49a8b00790c74992f09b265`
- 64x `84fbbb25ecbdfde038363e5c66edb3780f3d92f8d1c6bb8bf1ee6e0435b81913`

The source has 20 zero-area lattice edge regions and 32 trampoline regions outside the image
(two per dye, U 32 to 35 on a 32-unit sheet). Those models are unchanged and these regions
are explicitly excluded from coverage. The projections check face mapping and UV rotation.
They do not simulate angled geometry, live fan rotation, emissive lighting, fluids, text,
item contents, the external saw, moving TV pictures or shader behaviour. No client playtest.
