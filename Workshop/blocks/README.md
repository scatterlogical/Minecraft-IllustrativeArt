# Shared block production

Run the existing Build-All.cmd from the repository root. Shared artwork is generated at build time.
The output ZIPs contain ordinary Minecraft resources and need no generator scripts or donor ZIPs.

## Register

Run `python Workshop/block_register.py` to inventory source paths without rendering the collection.
The output is `out/block-register.csv`. Add `--mods path/to/mods` to identify original paths in top-level JARs.
This checks names only. Nested JARs, KubeJS, optional overrides and custom renderer inputs need separate inspection.
The source register uses wave selections and runs the nine earlier vector builders in a temporary folder.
Only generated paths in block/ and blocks/ are in scope. Native resources and other folders are outside this count.

A successful master build writes `out/all/block-register.csv` beside the release, outside the packs.
It checks matching path sets at both resolutions. Set ILLUSTRATED_MODS to index local originals and run the
existing mod audit. No review is inferred from a successful build, filename match or passing pixel check.

| Status | Meaning |
| --- | --- |
| pending | Existing output still needs migration |
| planned | A recipe exists in the source inventory |
| generated | Both sizes reached the checked release |
| verified | A matching visual review was recorded |
| playtested | Both the visual review and client test were recorded |

Record review evidence in Packs/<namespace>/block-reviews.json, keyed by texture key.
Use the evidence_id from the master CSV and descriptive visual_review and playtest strings.
Leave unperformed steps absent. Identify the source mod, reference, comparison and exercised states.
The identity includes mod version, shared inputs, recipe output and contracts, plus both PNG and metadata pairs.
Old evidence cannot count towards changed artwork. Recheck original assets if a JAR changes without a version bump.

## Pack recipes

A pack can add block-recipes.cjs exporting an array. A path must already be in its build selection.
The wave dispatcher rejects competing additional recipes, behaviour and playback entries.
Remove those entries when moving the relevant metadata and artwork. The older standalone and gear builders
apply the shared record after assembling their original dictionaries. Their inventory checks remain active.

~~~js
module.exports=[
  {
    key:'block/deepslate_copper_ore',
    alpha:'opaque',
    draw({tile,material,use}) {
      const host=tile('deepslate');
      const copper=material('copper').options;
      return use('ore')({host,color:copper.color,glint:copper.accent,patina:'54917a',seed:37});
    }
  }
];
~~~

Use tile(name, overrides) for a full canonical material, material(name, overrides) for its generator and options,
use(module) for a shared CommonJS component and sheet(rows) for an array of 128-unit SVG cells.
Return an SVG fragment or a record containing body, w, h and optional mcmeta.
Use deterministic parameters and keep draw pure. The builder evaluates recipes during planning and validation.
The canonical defaults live in BlockGenerators/materials.cjs. Pack-specific details belong with the recipe.
Workshop/test_blocks.py contains executable examples of UV states, Fusion sheets and animation.

## Checks

Each recipe needs an alpha mode of opaque, cutout, translucent, blank or sheet.
Declare the relevant additional requirements for each model.

- state contains other and regions in model units. Each sampled rectangle must visibly change.
  Default threshold is 12. Changes outside the union or to the cutout mask require allowOutside or allowAlpha.
- maskLike compares alpha at threshold 128. distinct lists paths that must differ in visible pixels.
- animation mirrors the playback metadata. frameCount specifies physical frames, including unreferenced frames.
- layout names a layout from extension/layouts.cjs. Use blankCells for additional transparent slots.
  Set borders to true for common-frame sheets. The central edge strips must change on joined sides only.
  This check assumes consistent frame colour. Inspect diagonal joins and assembled corners separately.
- repeat accepts x, y or xy for a single tile. It flags mean boundary jumps above 1.5 times the internal
  95th percentile plus 8 channel units. This is a screening heuristic. Inspect repeated walls as well.
- original overrides the default assets/<namespace>/textures/<key>.png for source indexing.

Checkpoints include the transitive CommonJS source list and drawing digest for the batch.
A shared module edit invalidates batches that use it, including nested modules. The common material table
is one module. Changes to the workshop production scripts, Backlog or Packs still invalidate the global cache.
The resume cache is retired on successful publication as before.

Run `python Workshop/test_blocks.py` for disposable production builds and regression checks.
