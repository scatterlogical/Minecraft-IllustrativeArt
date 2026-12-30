# Matched in-world review

Run the [world probe](README.md) with the same installed mods for an unmodified control and both pack sizes.
Each run creates a separate game directory per group. The three commands below expect standalone pack archives
in `out/all/64x` and `out/all/128x`, plus the JARs named by [scenes.json](scenes.json) in the client's pool.

```bat
python Workshop\world\run_world.py C:\ProbeClient out\stock --baseline --trace-layers --exercises
python Workshop\world\run_world.py C:\ProbeClient out\small --size 64 --trace-layers --exercises
python Workshop\world\run_world.py C:\ProbeClient out\large --size 128 --trace-layers --exercises
python Workshop\world\compare_world.py out\qa out\all --stock out\stock --small out\small --large out\large --exercises
node Workshop\world\review_world.cjs out\qa out\plates
```

Use fresh directories. For a shorter check add the same `--only` groups or `--samples` count to the four
Python commands. To sample only selected groups multiple times, append
`--samples 3 --sample-groups fluids glass layouts spells` to all four commands. The remaining pages
will receive a single frame. The runner's `--compact` option uses three processors, serial garbage collection, limited
tiered compilation and two Mesa software threads. The renderer still uses the normal game client. For large
groups choose a Java heap with enough headroom for loading a world, including server shutdown. The timeout
covers the entire client process. Inspect `client.log` on any launch or shutdown failure.

The probe waits for the dark concrete strip under the specimens to reach the framebuffer. The game can
expose the next floor's block states while the previous platform is still on screen. A second check flags
older captures where the strip is absent. This check assumes the fixed camera and vanilla gray concrete.
A shader or an additional pack overriding the floor can invalidate the reference colours.

## Additional scenes

[exercises.json](exercises.json) appends pages of one to four subjects to the regular placement plan.
The runner expands each equipment list to fully qualified registry IDs in `plan.json`. The resulting
`world-probe/exercises.tsv` records the requested and observed values for every capture.

* `single`, `corner`, `grid` and `notch` build isolated, L-shaped, solid 3 by 3 and U-shaped walls.
  Check outer edges, inner corners, centre tiles and glass transparency. Chisel runs both with and
  without Athena in the regular plan. The extra Chisel shapes use Athena.
* `open` and `closed` set the door state on both halves. `lit` and `unlit` set the light state.
  These comparisons exercise the state-dependent meshes and textures without simulating interactions.
* `entity` spawns a persistent mob with AI and gravity disabled. `front` and `back` equip an armour stand
  in head, chest, legs, feet, main hand and off hand order. A dash skips a slot. Items following the
  first inherit its namespace unless supplied explicitly. The probe checks the actual client entity
  and equipment IDs, including held items.

These are stationary checks. They do not establish movement, attack, damage or player-specific behaviour.
A visible model may use generated sprites, a special renderer, or a texture from another mod.

## Reading the comparison

Keep the plan, mods, archives, screenshots and trace files together. Pass additional retry directories after
the first directory for a condition, such as `--small out\small out\retry`. The comparison selects the latest
completed group matching the plan, active local packs and current archive hashes. The retained mod JARs
must match the control. Rebuilds that change archive bytes require new captures of the affected groups.

* `summary.json` counts groups, regular placements, extra subjects, frames and provider results.
* `providers.tsv` associates each traced sprite or cached texture with its pack and lookup method.
  The summary's `unique_world_selections` counts distinct selected textures seen in quads, fluid
  handlers or new cache entries after title. Some renderer paths bypass these lookups.
* `archives.tsv` identifies the run and SHA-256 for each tested release archive.
* `findings.tsv` distinguishes missing default sprites and inspection failures also seen in stock
  from new failures. Default models are queried with empty model data. Some custom renderers return
  no quads or a missing sprite in that situation. Inspect placed results and screenshots separately.
* `frames.json` links the source captures with SHA-256 digests and left-to-right subjects. The Node
  tool uses Sharp and verifies each image before making review plates. Use `--full` for uncropped views.
  The regular view crops the central horizontal strip with the objects at native pixel scale.

Compare each stock, 64x and 128x triplet for shape, orientation, transparency, joins, texture placement,
missing artwork and clipping. Matching IDs, atlas entries and absence of magenta alone cannot prove a
correct appearance. The screenshot plates and local mod files belong in the review workspace.

For an opacity check, correlate the same release's filled alpha candidates with its instrumented layers.

```bat
python Workshop\world\check_opacity.py C:\Mods out\all out\glass.tsv --size 128 --filled --filter "*glass*"
python Workshop\world\check_layers.py out\layers.tsv out\large --filled out\glass.tsv
```

The filled screen uses alpha 26 out of 255. Near-solid coverage in a cutout layer can seal windows that
were open in stock. A translucent layer can still be see-through with nonzero alpha across the whole image.

## Comparing successive frames

```bat
python Workshop\world\frame_stats.py out\qa out\changes.tsv
```

This command verifies screenshot hashes and measures RGB changes across each triplet and from the previous
frame on the same page. The 8 and 48 thresholds count pixels where any channel differs by more than the
specified value out of 255. Review unchanged views and large differences on the plates. Changes can also
come from particles, lighting or moving actors. Pixel changes alone cannot establish which effect animated.

For multiple samples of the standard fluids scene, append `--check-tanks out\tanks.tsv`. This checks
a fixed 108 by 93 pixel area per subject on the standard 1024 by 512 framebuffer. Each tank must change
by over eight in at least one channel somewhere across the samples. The adjacent capacitor bank must stay
within that tolerance. Slow animations can require more samples. Inspect the plates to confirm that any
differences are in the fluid and that the view stayed still.

## Interface changes after a capture

By default the comparison requires matching archive hashes. For subsequent changes confined to interfaces,
`--allow-ui-only` permits a different release hash if the retained ZIP still matches its original SHA-256,
both archives have the same unique entry names, and every changed entry is an untraced PNG under that
namespace's `textures/gui/` or `textures/jei/` directory. The comparison reads every decompressed entry in
each differing archive. Atlas and texture lookups from the tested scenes remain protected even in those
directories. Other differences require new captures. `archives.tsv` includes both hashes and
`ui_changes.tsv` lists each accepted path. Review those changed interfaces in the GUI harness separately.

## Items that require an active world

Use `--plan Workshop/world/inventory_scene.json` on all four Python commands to test the two inventory items
in a separate world. This plan uses the Exposure and Just Dire Things JARs only. Omit the optional
`--sample-groups` argument. The server puts each default stack in the player's hotbar and broadcasts
changes to the client. Once the slot IDs match, a non-pausing screen calls the game's inventory item renderer
on the received stacks at eight times normal size. The runner checks the frame colour and visible foreground
in each slot. The comparison requires a selected pack source for each item's inventory quads. Check both
silhouettes in the screenshots and `inventory_quad` sources in the provider table. This does not exercise
charge or activation variants.

A custom plan may finish with a single page of up to four `item=namespace:path` subjects in `exercises`.
Items need a separate page as the inventory review screen remains open through capture.
