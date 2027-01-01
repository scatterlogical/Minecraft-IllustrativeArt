# The Aether 1.21.1-1.5.10

I compared the 82 stock block sprites with the vanilla pack's stone, dirt, plants, timber, torch,
glass and pot treatments. I followed the default 131 states and 203 block models. The portal uses
32 two-tick frames. LevelClientHooks supplies the door, lock, exclamation and treasure markings
on dungeon faces. The colour resolver changes vanilla plants above grass. I kept the mod's own
grass colours, the shared Skyroot end on golden oak and the unusual enchanted top on snowy grass.

The original migration is replaced with new material and feature drawings. I corrected sideways
bark, made wet farmland darker and cooler using the same clumps and retained individual obsidian
fractures as they heat up. I inspected the exported sheets at both sizes, joined grass, dirt and
glass, the paired door, all portal frames, the four overlays on carved stone and joined shelves.
The glowing cracks line up in both axes on neighbouring hot blocks.

I projected 20 views from model data using the stock art and each export. Vanilla BDcraft replaces
the flowerpot and torch sheets. The original berry pot walls sampled holes in the clay. I kept
the Aether cuboids and rotations and allocated clay in unused rows of the new stem texture.
The first redraw also lost the narrow stalk. I restored it. Adding cap islands to the torch
would leak into the generated held item. I gave the standing and wall torches dedicated models
that take every face from the same continuous lit sprite. I rechecked the projections.

Both production archives passed check_aether.py against the pinned JAR, including all dimensions,
four metadata files, portal uniqueness, glass and bookshelf slots, crack exits, pot geometry
and every clay and torch UV. check_uv.py found no lost solid regions. 502 other files per size
match the previous output. The narrow pane post looks like two caps in a hard alpha-test view.
Its translucent centre is intentional. The projections use cube equivalents for regular faces.
They do not test live translucent sorting, the optional CTM renderer, client effects or alternate
art packs. No game session was run.
