# Forbidden and Arcanus 2.6.2

The new recipes cover 193 block textures and nine additional sheets selected by the forge, research
desk, soul jar and injector. The ring bindings come from 22 ritual recipes. I checked the renderer
class selectors and UVs, including the two skull nets, book, soul and translucent injector overlay.
The old arbitrary relief routes and matching layout tables were removed for these drawings.

I compared the original and illustrated wood, crops, gilded stone, crystal sockets and inlays,
apparatus and connected faces. The recovery used shared rock, wood, foliage and hardware for the
materials and separate compositions for the devices. I reviewed both production sizes, the five door
pairs, assembled forge tiers, lanterns, desks, obelisks, ritual pairs and the four assembled Clibano
states. The kiln's front has a single visible side. I checked it from the front, including reversed
upper corners and rotated sides. The fire colours follow the channel around the opening. I checked
the sampled sequences visually and all 26 playback definitions in the checker. The last recovery
build reproduced both ZIPs byte for byte. No additional art changes followed that comparison.

The stock tier-one cloth is entirely transparent. It remains native and accounts for the sole
outside-pack rectangle in check_uv.py. The scan counted 197 solid and 37 partial or subpixel regions
and no lost solids. The dedicated check traced 1,119 local references from 142 blockstate files and
472 distinct UV regions per size. Both ZIPs kept all 371 unrelated PNGs byte for byte.

Four old sign files remain unchanged. ModWoodTypes and ClientSetup add aurum, edelwood and fungyss
to Sheets, but ModBlocks uses those types for fence gates. No corresponding sign blocks or sign
blockstates were found. Cherry lacks even a local wood type. Another mod could still use those sheets.
These are documented candidates, excluded from the 202 checked paths.

Run Workshop/reviews/check_forbidden_arcanus.py with out/forbidden_arcanus, the pinned JAR directory,
the vanilla reference ZIP, the CFR JAR and --proof followed by a destination. Offline views do not
test live renderer timing, tint, glint, transparency sorting, shaders or actual client placement.

- 128x ZIP SHA-256 bc80713b8d4b45b6a0a03eb199fa03dcd1f98a79341d5ed035750a554db004b2
- 64x ZIP SHA-256 6f0b16c7ccb4f26e621dc5c1e8e7c7d4c3d3d6b84c571ff2f09446633575c411
