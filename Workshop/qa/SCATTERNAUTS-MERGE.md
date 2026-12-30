# Scatternauts local merge

Run from the Minecraft-IllustrativeArt checkout. Pass the actual Prism instance folder that contains your ZIPs.

~~~bat
Merge-Scatternauts.cmd "D:\Prism\instances\Scatternauts - Play\minecraft\resourcepacks"
~~~

With no argument the script looks in the checkout's resourcepacks folder. Each available PureBDcraft 64x MC121.zip
or PureBDcraft 128x MC121.zip selects its matching profile. Append --size 128 or --size 64 to restrict the build.
The script reuses out/scatternauts and calls Build-Scatternauts.cmd if neither Illustrated ZIP exists.
After editing art, run Build-Scatternauts.cmd --rebuild first. Merging prebuilt inputs requires Python 3.10+.

Enable one file from out/merged, Scatternauts-128x.zip for Full or Scatternauts-64x.zip for Lite.
Disable the separate vanilla, ATM10, Quark, Biomes O Plenty, Create GUI, Silent Gear and Illustrated packs.
Keep the original inputs for rebuilding. Use generated files locally. The merger does not install them, change
options.txt, change OpenLoader or change the Scatternauts deployment manifest.

The merge applies the vanilla format-34 overlays in declaration order, preserves the vanilla terms and copies
Illustrated assets intact. Scatternauts-Bed-Icons.zip and Scatternauts-Shield-client.zip are read from the supplied
directory or the instance's config/openloader/packs. When absent, their three conflicting BDcraft model overrides
are omitted so Minecraft or OpenLoader can supply the models. No art is generated, recoloured or remapped.

## Before drawing a new mod

Compare the mod JAR or a whole active mods folder against existing Illustrated output and local donor packs.
Use a fresh report filename. Point --resourcepacks at a folder of candidate ZIPs prefixed with [64x] or [128x].
The two known Create GUI filenames are recognised separately. Use the whole folder of active mod JARs to include
compatibility resources from other mods. A single JAR is useful for a preliminary comparison.

~~~bat
python Workshop\qa\audit_donors.py --mods "D:\Prism\mods" --resourcepacks "D:\Prism\resourcepacks" out\coverage.csv
~~~

Read rows for each size and namespace together. The use column favours Illustrated and documented native exceptions.
A unique donor row covers an otherwise unillustrated namespace. If there is no qualifying donor, create or finish
identifies work to review. Multiple donors need a choice. Restrict the input folder to the chosen candidate.
The check compares paths, original sizes and CRCs, sidecars, declared format, overlays and filters.
It cannot determine visual quality or prove that custom renderers or cross-namespace models work in the client.

For a changed pool, pass --mods to the merger to repeat this check and include complete missing sets.
It copies the selected namespace including models, blockstates and metadata. Unresolved gaps or ambiguous choices
stop the merge before replacing existing outputs. The default uses the audited Illustrated file list and requires
no third-party mod patch. Neither mode edits individual packs or removes mods no longer in a custom installation.

~~~bat
Merge-Scatternauts.cmd "D:\Prism\resourcepacks" --mods "D:\Prism\mods"
~~~

## Reference audit, 31 December 2026

The [per-namespace results](2026-12-31/donor-coverage.csv) reconcile the saved BDcraft ZIP inventory with locked
Scatternauts inputs at 938670be and the [Illustrated release](2026-12-31/README.md). The inventory supplies file
names, byte lengths and CRCs for the ATM10 archives. The GitHub copies were LFS pointers. Both Quark and both
Biomes O Plenty archives were also checked directly. The ten retained paths added since the old inventory are
from Distant Horizons, Fzzy Config, Plasmo Voice and Signboards.

| Patch | Matching active PNGs | All paths covered in | Sets without stock matches | Sets needed |
| --- | ---: | ---: | ---: | ---: |
| ATM10 3.0, 128x | 13,404 | 24 namespaces | 19 | 0 |
| ATM10 2.44, 64x | 9,993 | 21 namespaces | 16 | 0 |

Five full-coverage sets include 219 matches to original mod PNGs per size. The other 19 and 16 sets overlap
557 and 488 active paths, respectively. Matching the original size and CRC is evidence of a stock copy.
These are resource counts. They do not measure runtime use or GPU memory.

Quark 4.1-490 has 886 of 996 core paths in its patch. With JourneyMap and Railways it covers 886 of 1,134.
Biomes O Plenty 21.1.0.14 has 521 of 560, or 521 of 670 with Railways. Illustrated supplies 1,125 and 668
respectively, with nine and two native exceptions. Across all mods, 75,770 Illustrated paths and 1,023 native
decisions cover 76,793 active textures. The 69 Illustrated item models use the generated item parent and resolve
82 distinct textures. All 921 explicit atlas sources resolve. No donor model or blockstate override was needed.

## Reproduction

Run the inventory command with the original local inventory and both active Illustrated outputs.
The Java 21 verifier reads ZIP64 entries, checks lengths and CRCs and decodes every texture PNG using ImageIO.
It does not start Minecraft.

~~~bat
python Workshop\qa\audit_donors.py --inventory Scatternauts-BDcraft-Inventory.zip out\reference.csv
python -B -m unittest discover -s Workshop\qa -p "test*scatternauts.py"
java -Xmx768m Workshop\qa\VerifyMerged.java out\merged\Scatternauts-64x.zip out\merged\Scatternauts-128x.zip
~~~
