# Mystical Automation 1.21.1-1.0.8

**Bindings.** Checked ModBlocks, each block's horizontal facing and each tile entity's running-state
changes. All seven machines use the orientable cube with a front from this mod. Top and side textures
come from Mystical Agriculture 8.0.29. Checked those exports together. The local search across 201
archives and 85 nested jars found no other supplier for these textures.

**Design and revisions.** Compared all original fronts with PureBDcraft furnace, crafting table and
enchanting table details. The Agriculture case and running lamp now surround a distinct lower mechanism.
The two altar fronts use their respective cloth colours. The infuser uses a barred tank, the crafter a
nine-position press and the farmer a planted trough. Recentered the enchanter book and darkened the
idle fertilizer vanes after a preview showed the first moving frame looked idle. Rechecked both phases
inside the original movement bounds and verified the stock five-tick cycle.

**Evidence.** Inspected both native sizes, idle and running fronts, fertilizer frames, and side by side
projections with the Agriculture cases. The ZIP checks cover 14 block sprites, one playback record and
all 56 facing and running combinations. All eight non-block texture entries per size remain byte-identical.
No route flags. Repeat against the output directory containing both packs.

```sh
python Workshop/reviews/check_mysticalautomation.py out MODS --proof CHECKS
```

**Limits.** The comparisons reconstruct the visible faces from the orientable slots. No client playtest,
mipmap or shader check. Without the matching Agriculture pack the sides follow the installed textures.
