# Illustrated resource packs

## Original textures are visual guides only

- This applies to every pack, generator, recipe, helper and preprocessing step. Use original mod and donor
  textures only for visual comparison. Never clip against their alpha channels or trace their silhouettes.
  Never use original pixels or derived data to drive drawing, clipping, transparency or geometry. This includes
  saved masks, occupancy grids, runs, rectangles, contours and vector paths extracted from textures.
- Derive placement and atlas regions from model geometry, UV coordinates and renderer definitions. Use
  animation metadata for playback. Construct silhouettes, holes and translucent details in the shared
  generators. A UV boundary is not permission to copy the original alpha inside it.
- Check coverage against the model and the intended design. Never require pixel or alpha agreement with
  the original sprite. Apply these rules to existing code as well as new work.
- If the library lacks a suitable generator, stop work on that design, mark it unfinished and tell the user
  which generator is missing. Show a representative example and discuss the geometry and parameters with
  the user before implementing it. Never substitute a masked fill or placeholder to claim coverage.

## Block art

Follow the Productive Metalworks pilot in Packs/productivemetalworks/block-recipes.cjs and commit eb2f635.
The block or device as it appears up close in the world is the unit of work.

1. Inspect the matching mod version. Resolve the blockstate, parents, model UVs and overlays. Read the renderer
   for custom geometry, tint, animation or dynamic selection. Separate item atlases and placed faces even when
   both have paths under textures/block. Record missing inputs and untested cases.
2. Study the original sprite and the corresponding vanilla BDcraft material or device. Follow its use of material,
   scale, light, uneven edges and repeating motifs. Use the references for comparison only. Keep builds independent
   of donor archives. Preserve model UV placement, playback, anchors and the intended material relationships.
3. Decide what the drawing represents before choosing a generator. Write the composition in the pack's
   block-recipes.cjs. Use the shared library through the recipe context. Add reusable components there for repeated
   structures. Give distinct parts their own material, silhouette and lighting. Preserve good shared recipes.
4. Keep rejected art out of drawing inputs. Never call the old pack art renderer, reuse a colour-run or pose table,
   trace pixel colours, put bevels on texels or apply a filter to turn old artwork into a new block.
   Missing designs must surface as unfinished work. Do not substitute a generic material, panel,
   seeded embellishment or arbitrary pattern just to fill a path.
5. Check linked faces, repeats, states, tint, cutouts and connected layouts. Moving details must stay in their
   model regions. Check gear pitch and phase. Verify 128x and 64x outputs, atlas slots and animation playback.
   Keep item, GUI, entity and unrelated work intact. Do not remove vanilla packs or change installed profiles.
6. Inspect the actual rendered artwork against the originals at readable scale. Inspect each distinct design at
   full resolution, plus tiled and assembled views where relevant. Thumbnail sheets help find issues but cannot
   establish visual approval. Recheck fixes. Report what was inspected, findings, changes, remaining limitations
   and evidence for each pack. Distinguish source inspection, raster tests, visual inspection and client playtests.
   Never turn a successful build, a recorded dependency or a matching mask into a visual sign-off.
7. Keep review evidence tied to the output and invalidate stale sign-offs. Commit at regular, recoverable
   milestones. Include the reusable verification tools and report any outstanding scope explicitly.

## Applying the pilot during the second review

- Follow a placed block from its registry entry to state, parent, face and sampler. Search the other
  pinned archives, nested mods, alternate texture directories and connected layouts. Check actual resource
  priority, including any vanilla parent or UV overrides in the reference pack. A matching filename alone
  does not establish which material the player sees. A loose historical sprite can be reported separately.
- Check the smallest visible part. An item-looking sheet can be a machine badge with cropped UVs.
  An apparent face can be an inventory atlas. Resolve renderer subclasses and dynamic model selection before
  assigning islands. Use the original model independently of the drawing coordinates for the projection.
  Compare the same view from the source and the new export. Check state pairs and opposing faces together.
- Test seams across the variants that can actually meet, including mixed rotations and random selections.
  Check animation at frame boundaries, with the correct transparency and tint. Keep a change to a stock
  binding narrow, verify it inside both packaged archives and record exactly why it was needed.
- Run Workshop/reviews/routes.cjs for affected namespaces before committing. Lock each replaced namespace
  in route-baseline.json and include the review, verification code and dependencies in the checkpoint.
  Run the complete census on a clean checkout between batches. Record the last verified commit and any
  artwork still depending on a rejected renderer. Treat the first migration's sign-offs as withdrawn.

For a placed model that samples a texture outside the block tree, record the exact extensionless path and
the selecting renderer or model in the pack's placed-textures.json. Supply the drawing as a block recipe,
check every other use of the same sprite and update the path guard. Keep genuinely unrelated icons out.
Use the actual production packager for both sizes. A raster made in isolation can miss invalid SVG IDs,
blank animation slots, serialization problems and bindings omitted from the ZIP.

## Checking a shared change

- Inspect the stock UVs on the selected model, including parent substitutions. For ordinary cuboids,
  verify UV coverage at both packaged sizes using model geometry. Check the entire sampled
  rectangle through every stored frame. A centre sample can pass while a corner is missing. Back a
  chamfer only inside the material it belongs to. Keep intentional holes, cutouts and translucent areas.
- Follow each warning into geometry. Check fractional UVs, repeated crops, thin and zero-area faces and
  occlusion before changing the art. Explain any accepted exception with a reproducible measurement.
  Review partial regions, external parents, connected sheets and custom renderers independently.
- Find every consumer of a changed shared drawing. Compare the previous and current ZIP inventories and
  rendered pixels for each one. Inspect the affected assemblies and compare neighbouring variants in the
  same view. Check that colour or state changes still communicate the intended difference.
- Record which results supersede earlier receipts. Keep the last complete clean-checkout scan separate
  from subsequent targeted checks. For examples see [the solid face review](Workshop/reviews/SOLID-FACES.md).
