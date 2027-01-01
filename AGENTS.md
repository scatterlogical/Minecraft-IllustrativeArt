# Illustrated resource packs

## Block art

Follow the Productive Metalworks pilot in Packs/productivemetalworks/block-recipes.cjs and commit eb2f635.
The block or device as it appears up close in the world is the unit of work.

1. Inspect the matching mod version. Resolve the blockstate, parents, model UVs and overlays. Read the renderer
   for custom geometry, tint, animation or dynamic selection. Separate item atlases and placed faces even when
   both have paths under textures/block. Record missing inputs and untested cases.
2. Study the original sprite and the corresponding vanilla BDcraft material or device. Follow its use of material,
   scale, light, uneven edges and repeating motifs. Use the references for comparison only. Keep builds independent
   of donor archives. Preserve necessary mask boundaries, playback, anchors and the intended material relationships.
3. Decide what the drawing represents before choosing a generator. Write the composition in the pack's
   block-recipes.cjs. Use the shared library through the recipe context. Add reusable components there for repeated
   structures. Give distinct parts their own material, silhouette and lighting. Preserve good shared recipes.
4. Keep rejected art out of drawing inputs. Never call the old pack art renderer, reuse a colour-run or pose table,
   trace pixel colours, put bevels on texels or apply a filter to turn old artwork into a new block. Restrict any
   UV mask to controlling placement or transparency. Missing designs must surface as unfinished work. Do not
   substitute a generic material, panel, seeded embellishment or arbitrary pattern just to fill a path.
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
