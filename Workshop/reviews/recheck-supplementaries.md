# Supplementaries 4.0.2 for Minecraft 1.21.1

Replaced the drawing path for 629 block sprites. The route check flagged none. The transparent pass
and five other native resources remain native. The input digest for 555 unrelated drawings stayed
unchanged. Neither the pinned packs nor the nested archives supplied an alternate set of these sprites.

## Source and visual review

- Checked the original sprites, 271 blockstates, 1,353 block models and 140 special models. Traced
  the custom loaders, including the faucet, jar, sign, flower box and book pile. Read the clock,
  cannon, bellows, vane, bunting and pulley renderers, the tint handlers, VertexModels, Moonlight's
  palette reader and the NeoForge Lumisene selector. Kept the bubble palette at 16x16 because the
  reader consumes six individual pixels. The jar sheet has 45 fish with three emissive slots.
- Compared with PureBDcraft 128x timber, ironwork, glass, brick, gravel, lamps, machinery, crops
  and fluids. Inspected every distinct design at both production sizes, including enlarged
  atlas parts and all 178 non-fluid animation cells. Compared north and south UV projections of
  20 models with the originals. Checked door, gate, salt and flax joins, wall repeats, mixed
  gravel rotations, tint and light layers, display states, moving clock hands and meshed gears.
- Reworked repetitive oil bands, cropped stray grain at cabin ends, corrected sign and blackboard
  regions, mirrored the pulley, enlarged spike glints and aligned the curved rake grooves. The
  model views exposed a second sconce handle strip and copper on the faucet spout. Separated
  the wooden handles, brackets, valve and pipe, then rendered and inspected both sizes again.
- PureBDcraft's iron bars parent samples horizontal slices through holes in the gold bars sprite.
  Both ZIPs supply only the isolated gold post child model, sampling the solid vertical strip
  on all four sides. The multipart caps and connection states stay under the mod's control.

## Verification and limits

Run `python Workshop/reviews/check_supplementaries.py out/supplementaries <jar-folder> --evidence <folder>`.
Both standalone Inkscape exports passed. The checker found 1,444 populated model UV rectangles
still populated and matching first-frame alpha ranges throughout, including 403 exact masks.
It verified 44 animation definitions and 7,978 cells per size.

Lumisene uses a location-selected 4x4 still field and a single flowing sprite. Also checked the
numbered 2x2 flow set. Packed the original one-tick sequences in 20x20 still and 10x20 flow
grids with explicit frame sizes. This limits the longest image edge to 5,120 pixels. Inspected
three phases per sheet visually. Tested all 7,800 fluid cells for occupancy, opacity, distinct
frames and edge continuity. Worst mean edge difference was 2.821/255 at 128x and 5.162/255 at 64x.

| Size | SHA-256 over sorted block paths and member digests including metadata and model |
| --- | --- |
| 128x | `34b89f1927121b1449597229a79dee78c7870b51cc3a5e6521340e3d0fc0b47e` |
| 64x | `97eb483b14fabd06f4818bf1d9ff74f166eda355519978c4d89ab0fbaad60d10` |

No client playtest. Flat projections omit tilt, renderer-only geometry and lighting. Some older
sprites have no confirmed placed model. The complete pack represents about 777 and 194 MiB of
raw pixels respectively. Client memory use, atlas loading and live playback remain unverified.
