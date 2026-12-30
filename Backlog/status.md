# Wave 1 test build

The [path ledger](wave1.csv) accounts for all 490 original candidates in 129 namespaces.

| Batch | Namespaces assessed | Standalone packs per size | New texture paths |
| --- | ---: | ---: | ---: |
| 1a | 62 | 62 | 231 |
| 1b | 67 | 31 | 112 |

The build leaves 62 native resources alone. Review remains open for 63 interface layouts, 20 mesh UVs and
two sprite geometry checks. No empty packs ship. Each illustrated path is an original texture override.
All generated ZIPs are independent of donor packs. Nothing here disables existing remaps in a client.

Both resolutions passed offline export, decoding, nonempty cell, reference, animation and ZIP checks.
The contact sheets were reviewed at both sizes. The 343 paths use 313 distinct SVG inputs. Sharing a drawing
in source does not guarantee sprite sharing in game. Raw RGBA including all frames totals 32.875 MiB at 128x
and 8.219 MiB at 64x before mipmaps, packing or compression. These are estimates of asset size, not VRAM deltas.

The Full ObservedAtlas v1.7 snapshot matched the frame count and aspect ratio of 216 outputs.
127 outputs lacked observations. The snapshot predates this build and can include legacy replacements.
No installed JAR set or live client was available. Check animation timing, fluid tint, scrolling chains,
GUI scaling and equipped item rendering in the client. Recheck unknown versions and the Nameplates alpha.2
baseline against the installed versions. Use Workshop/inventory.py --mods to gather layout evidence.
Keep unresolved paths native until their bindings are known.

For the next batch, use the queued rows in inventory.csv and the regenerated gaps.csv. Group small Create
addons and storage interfaces by shared parts. Continue to ship separate packs and test them individually.
