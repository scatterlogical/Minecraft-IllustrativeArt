# Ars Nouveau 5.13.3

I replaced the old block route for 223 drawings. Ars Nouveau supplies 212 images, Ars Elemental six,
Starbunclemania three, Ars Technica one and the nested Sauce archive one. The empty native sprite stays
empty. I compared the source sheets and vanilla 128x references for logs, end grain, doors, cut stone,
brick, crystal and enchanting hardware. The drawings use the shared Archwood component, timber,
masonry, castings, facets, crops, ribbon strokes, textile and fluid generators. The model input files
hold placement, playback and coverage only.

## What changed on inspection

- In the first projections the school turrets lost pieces of their metal frames. Both
  FocusTurretRenderer.TurretModel and TransmutationTurretRenderer.TurretModel select the basic turret.
  Corrected all six layouts. Kept the separate spell, timer and basic variants. Restored the corner
  metal on the advanced prism, the caps of the pedestal and platform, the jar guards and the blue ears
  on the plush. Restored the transparent detector and removed the melder liquid region from its housing.
- The closed and occupied scrying crystal models both used the occupied eye. ScryerCrystal registers
  being_viewed. The closed override inherits the matching occupied geometry and changes its texture
  and particle. Checked all twelve facing/state bindings and inspected both eyes. The separate
  ScryersEyeModel uses idle and squinting based on player proximity. Alert and sleeping were reviewed
  as additional draws only.
- Joined the disconnected third bloom, separated stem and pod paint, and reduced Archwood leaf
  density after one 64x variant lost the last fully transparent gap. Viewed the revised crops, door
  halves together, bark variants, repeated bonds, sensor pulses, flame, portal and liquid samples.
- The tables' static JSON is misleading. TableBlock uses an animated block entity and both rendered
  tables have their own geometry. The four unresolved state references are bookwyrm_lectern,
  crystallizer, source_gem and ritual. I found no blocks registered under these four names in
  BlockRegistry. The current lectern, gem block and brazier use different names. Left those historical
  files alone. The older mana relay and splitter are layout comparisons, with live use unconfirmed.

## Evidence and limits

Checked 200 blockstates and 423 model files, custom renderers and their actual texture paths. Both
standalone exports passed the register checks, including 25 timelines. No losses in 714 comparable
solid JSON regions. The test omits 312 partial or subpixel regions and six external references.
I reviewed 96 paired projections at each size. The static views include the original and revised
model bindings, jar fills, crystals, crops and rest poses. The preview approximates GeckoLib
rotations. It cannot establish controller playback, light, shader blending or live tint. The dimension
planarium was checked in both formats. I could not confirm a separate planarium.geo.json in the JAR.
There was no game run. All 809 other texture and metadata files matched the baseline at each size.

Run ars_inputs.py with the pinned mod directory and --models pointing at a scratch directory.
Run check_ars.cjs with that directory's assets, the built assets directory, a proof folder and
128 or 64. Use check_uv.py against the Ars Nouveau archive for the solid-region test.

SHA-256 over sorted block texture, metadata and model paths, each followed by a zero byte and the
binary SHA-256 of its member in the standalone archive.

| Size | Digest |
| --- | --- |
| 128x | `a61050ceb8addf8159b287b90eb13cef67d726bf37e19ce168ed2d51034f8305` |
| 64x | `d9f1577cfcf9653d193c19a5e7b2a25c605bd1fc86faf7b0b6ef5da0f13348f8` |
