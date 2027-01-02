# Dash Panels 2.1 | 28 block sheets

Read the 2.1 NeoForge JAR, AbstractPanelRenderer, module render paths including joystick, bulb and
Sable navball, preloaded parts, panel JSONs and ceiling OBJ bindings. Compared stock sheets against
PureBDcraft iron, spruce and lamp states. Used the shared timber, hardware and seasonal drawings.
The masks record occupied UV regions only. The lamps keep their dye rows and the attitude indicator
keeps orange and blue poles, inverted side bands and a separate equator.

The first pass exposed opaque glass and a corner gap on the metal plate. Restored the cover rim,
window and bulb transmission separately. Clipped wraparound wood to the inserts, restored the wall
frame and corrected the joined standard rail and Kipti centre using its fractional coordinates.
Moved the green trace down inside its tint window and checked the ceiling scanner behind its overlay.
Both upstream strips request nonexistent frame 8. Kept the existing pack correction to 0 through 7
with six ticks and interpolation. The exact source timing comparator rejects that intended difference.

Inspected sheets, single and three-wide consoles, wall joins, four overhead OBJ bindings, controls
and switch states against stock. Module probes use static part origins with the navball offset.
All 28 alpha planes match exactly at both resolutions across all frames. Both eight-frame composites
have eight distinct images. Six state files and 65 models checked with no lost UVs. Only the 28 PNGs
changed in each archive. No direct block model consumer found for panel or steering_wheel.
Live tint, controller poses, text and in-game light remain untested.

17d267106f393c68929e63f8b4b91fced85eed5c496d29a4c44344f4091caece  out/dashpanels/dist/Illustrated-dashpanels-128x.zip
03ca1d01479055f04af108dc66da879c3644e819b678bf57536f2c3d082442a4  out/dashpanels/dist/Illustrated-dashpanels-64x.zip
