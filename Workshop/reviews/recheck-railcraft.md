# Railcraft Reborn 1.2.16

All 714 block sprites in the pinned 1.21.1 JAR now have shared drawings. I removed the block pose entries,
the block layout table and the legacy block renderer. The 373 other paths retained the same serialized
drawing or table entry. The complete 1,087-path pack passed the workshop verifier at both sizes.

## Source and construction

I checked the stock sprites, 374 blockstate documents and 895 local block models. Model texture bindings
account for 712 block paths. Client code supplies steam_still to the fluid renderer. I found no block model
binding for the three-cell horizontal blast_furnace strip and retained its original order and dimensions.

- ReversibleOutfittedTrackBlock, TurnoutTrackBlock and WyeTrackBlock determine the active route. I matched
  the bright rails to those routes, including reversed and mirrored model selections. The flat, raised and
  curved rail models use individual sprites with vanilla gauge. Create Railways sheets do not fit them.
  A new shared rail component sweeps the same rail heads through straights, corners, turnouts and wyes.
  Outfitted bases accept separate control overlays. Abandoned grass is a vanilla multipart layer.
- ClientManager tints force rails and emitter overlays. Their neutral highlights accept the in-game dye.
  TankGaugeBlock and AbstractStrengthenedGlassBlock choose single, top, centre and bottom faces.
  TankRenderer and FluidManipulatorRenderer supply live contents through the glass and loader windows.
- I inspected the crusher, steam oven and steam turbine multiblock patterns. SteamTurbineRenderer draws
  a needle at the centre of the world dial over a 90-degree sweep. Only the inventory face has a fixed
  needle. Signal and signal box renderers supply live aspects separately.
- Local BDcraft rail, corner, powered rail, detector, activator, ore, stone, log, plank, glass, metal,
  iron bar, dispenser, lamp and furnace art informed gauge, scale, material and lighting. Recipes use shared
  rock, masonry, timber, ore, instrument, metal, fluid and sheet helpers. No reference pack is a build input.

## Visual pass and changes

I inspected all 714 paths beside their originals at both output sizes, including all 16 dyes and 48 animation
cells. I also checked repeated masonry, ore and stone, three rail loops, the 56 wye and turnout sprites,
controls over two outfitted bases, vertical glass runs, tinted emitter layers, joined battery faces, the six
crusher sections, turbine and oven corners, and a simulated needle sweep. The 24-pixel crusher sections,
15-pixel-wide personal world spike and three-cell furnace were also viewed at their native output dimensions.

- The battery side B leads were reversed relative to the lid. I aligned both polarities and widths to the
  mirrored model UVs. The detector bark now runs vertically, with lighter grain on the stripped timbers.
- Boarding needed a clear reverse. One end now carries an arrow and the other a stop bar. I checked the
  resulting symbols on wood and electric track and tested which exit brightens on every switch.
- Moving the steam layer left a gap in the pattern. It now animates by changing the phase of repeating
  bands. I added fasteners to the crusher rim and recessed hardware to the signal box.
- Cross-checking identical results caught a false opening on the advanced unloader lid, a common square
  aperture for item and fluid ports, and indistinguishable fireboxes and blast furnaces. I restored the
  metal lid and cobbled casings, gave fluid ports round flanges, and drew the solid firebox arch separately.
  I rechecked the affected designs. The remaining duplicate outputs all match identical source sprites.

## Repeatable checks

Run `python Workshop/reviews/check_railcraft.py OUTPUT PINNED_JARS` with the workshop PNG tree and catalog.
The script checks the source hash, inventory, dimensions, alpha range, local UV coverage, duplicate outputs,
state changes, animation cells and playback metadata. Both sizes passed with 701 distinct block rasters,
348 opaque, 365 cutout and one translucent path. There were 553 UV rectangles, 93 state pairs, 83 track
bases, 48 joined glass columns and six battery sets. The five strips keep the original playback, including
the return through intermediate frames on the steam and firestone animations.

I visually reviewed Sharp renders and compared every one against the production Inkscape export over grey.
The largest mean absolute channel difference was under 0.75 on a 0 to 255 scale, on steam. I also viewed
representative pairs side by side. Ordered block path and PNG hashes for the Inkscape run were

- 128x `44c7933dd8b296c43a43a3536415e0d0957f86ae80ce1080a1ab6c959757ba44`
- 64x `f2b6298db2b3a8e5ec4bd89c3c71c8852b2919ed8bd95ebc392d79f4d145acfb`

The UV checker follows local parents and element faces, excluding inherited vanilla geometry. This was a
two-dimensional review. Live switch selection, client tinting, transparency sorting, moving needles and
signals, fluid levels and animation timing still need in-game confirmation.
