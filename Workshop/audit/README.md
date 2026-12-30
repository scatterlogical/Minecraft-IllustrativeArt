# Mod compatibility audit

Run this on trusted local Minecraft 1.21.1 inputs. The audit reads JARs without executing mod code.
It requires Python 3.10+, Pillow, Java 21 and ASM core (tested with 9.10.1). Supply a JDK or use
--ecj with an Eclipse compiler JAR. The client JAR must include vanilla model JSON.
Use the mod directory from the target instance. Different versions can produce different findings.

From the repository root, after Build-All.cmd, run the following with paths adjusted to your installation.

```bat
python Workshop\audit\audit.py --mods instance\mods --client client.jar --asm asm-9.10.1.jar
```

To run on every master build, set these variables before invoking the existing batch file.
Without ILLUSTRATED_MODS the existing build needs no additional dependencies.

```bat
set "ILLUSTRATED_MODS=%CD%\instance\mods"
set "ILLUSTRATED_CLIENT=%CD%\client.jar"
set "ILLUSTRATED_ASM=%CD%\asm-9.10.1.jar"
call Build-All.cmd
```

ILLUSTRATED_ECJ is optional. The master runs the audit before replacing the previous release.
Use standalone --release and --output to retain results on failure. Use --strict to fail on
any missing original top-level metadata sections. The default fails for invalid replacement frame
or grid constraints, blank replacements of visible art, the Twilight Forest chest-boat scale rule,
unequal supplied Modern Industrialization bricked casing inputs, class parsing errors or invalid inputs.
Missing original assets and unresolved cases remain review findings. Do not treat exit zero as visual approval.

## Review order

1. Open out/all/audit/first-pass.csv for a smoke test. Sort by priority and surface. Check stock first,
   then both sizes. Use the sample block or model when available. This list selects one sample per
   namespace and behaviour, preferring high priority and known placement IDs. It omits trace-only and
   geometry-only checks. It cannot establish equivalence between different renderers.
2. Open checks.csv for every non-static group. Priority 0 covers errors or lost behaviour metadata,
   1 covers empty sampled regions, tint colour changes and composition, 2 covers other tests and
   3 covers unresolved cases without a block or code link. The suggested surface is a starting point.
3. Join the group column to textures.jsonl for every member. Grouping uses namespace, top-level folder,
   tests, flags, candidate owner classes, inherited model paths, UV sets, dimensions and metadata.
   Cases can include multiple models or block states. Expand the group if a variant behaves differently.
4. Read renderers.jsonl for class candidates. Unbound classes require separate tracing and are not
   cleared by running the CSVs. Review model-errors.jsonl too. Compare inputs.jsonl between mod versions.

## Evidence and limits

- images.jsonl records source and both replacement sizes, metadata, pixel flags and errors.
  A replacement cannot depend on a lower-priority PNG's .mcmeta. Other active packs or runtime
  generators can still intervene. Original conflicts use the first sorted provider and stay flagged.
  A timeline change can be intentional. The colour test checks maximum saturation and can flag hidden RGB.
  Masks use a 32x32 box sample with alpha >= 128. Drift means at least half the mask union changed.
- models.jsonl follows vanilla parents and slots, face UVs, tint indices and blockstate links.
  It uses the 64x model graph for both sizes. It does not execute custom loaders or resolve overrides.
  Inspect source JSON before changing outside or degenerate UVs. tiles.jsonl checks numbered CTM
  ranges under textures, not alternate OptiFine packs or runtime activation.
- regions.jsonl compares partial face rectangles, excluding animation, Fusion and CTM metadata sheets.
  Coverage is the fraction of pixels with alpha >= 128, in original, 64x and 128x order.
  A region-empty flag means at least half covered originally and zero above threshold in a replacement.
  It does not prove invisibility. Translucency, thin strokes and rounding can trigger it.
- scan.tsv contains class and method signals, literals and embedded archive references. The class scan
  indexes selected API calls and names. Method records contain call names and nearby positive integer
  constants. An integerArithmetic marker records the last observed constant, not a proven operand.
  Literal matches and directory prefixes suggest possible consumers. There is no general data-flow proof.
  Dynamic IDs, mixins, reflection, atlas generation, GUI coordinates and actual render order need review.
  Embedded JARs are deduplicated by content. Their presence does not prove loader selection.
- summary.json gives overlapping counts. The static label means ordinary face or item-layer evidence
  without a recognized risk. A mod can override those models at runtime. Use the client probe as well.

Run python Workshop/audit/test_audit.py for focused checks.
