# Refined Storage add-ons

I compared all 169 block sprites with the pinned originals. I used the vanilla BDcraft iron,
dispenser, observer, lamp, amethyst and heavy core references to judge light and material
scale. The storage hardware uses the existing Refined Storage terminal components. I checked
the new SVG renders at native 128x and 64x, including assembled views at each resolution.

## Extra Disks 4.0.15

I checked all 22 paths, including the blue machine casing, the three capacity series and
the labels. ClientExtraDisks registers the chemical model only with Mekanism and its RS
integration. I used the three cuboids of the RS parent to assemble all three inserts. The
lower LED opening is clear. No additional change was needed. I moved the chemical face and
insert drawing into the shared RS component. The six RS Mekanism Integration block SVGs
and the 153 non-block SVGs across these six packs matched their prior hashes.

## Refined Types 0.3.2

ClientModInitializer registers the energy disk and conditionally the source and soul disks.
I checked these, the 30 storage faces and both network energizer layers. NetworkEnergizerBlock
selects an inactive controller display from RS. The original casing overlapped 57 of its
100 texels. I opened the full display and gave the active animation a matching background.
The first pulse looked tangled. I separated the pairs of contacts around a lightning bolt
and checked all 12 two-tick frames again. The casing closes with both stock and Illustrated
RS off displays.

## Extra Storage 5.1.0

I checked all 22 paths, including the eight storage faces and AdvancedAutocrafterBlock's
four connected states and common disconnected state. The smaller squares of the advanced
exporter start at U=2, one unit over from the importer. My first fastener appeared three
times on the stepped face. A replacement vent also got sliced. I moved the rivet to a
region hidden by the smaller steps and rechecked both profiles and fronts. ClientSetup
registers the ordinary RS disks.

## Cable Tiers 0.6.15

I checked 72 sprites, including interface states, both cable attachments and the tiered
constructor and destructor rims with their inherited RS fronts. The original elite and
ultra rails overlapped two texels of the cabinet side. I shortened both to start at V=5.
All 136 combinations of tier, colour or inactive state and top or side close without
overlap. I followed TieredDiskInterfaceBakedModel and AbstractTieredDiskInterfaceBlockEntityRenderer
to place three disks in each column with separate LED windows. I inspected all 68 drive
faces populated with six different inserts. The shared header lamp fits stock and
Illustrated RS.

## Interdimensional Wireless Transmitter 0.1.5

I checked all 18 paths and the directional block's stick, crossed fins, rotated collars and
crystal. Both north and east projections matched the original occupied areas in every
colour and the inactive state. No additional adjustment was needed.

## Repeating the checks

Run `python Workshop/reviews/check_rs_addons.py <render> <mods> --rs <rs-render> --proof <folder>`
with all five add-ons in the render. The script checks the catalogue, dimensions, animation
metadata, mask differences and assembled faces. The projections are flat. LED colours are
sample loads. I did not test runtime power changes, shader emission, mipmaps or placement
on every side in Minecraft. The original disk model's degenerate lower UV at U=7 remains
unchanged.
