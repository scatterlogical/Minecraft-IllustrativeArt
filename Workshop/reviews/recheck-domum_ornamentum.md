# Domum Ornamentum 1.0.236 | 53 sprites

Read MateriallyTexturedBakedModel and checked the JAR's composite children, door specs, extra
materials, stair and barrel geometry. Compared vanilla pack brick, stone brick, cobble, moss,
barrel, door, hay and cactus. Standard masonry follows two bond sizes. The darker roofing family
uses vertical tiles. AllBrick carries the mortar only so a player-selected material shows through.

Inspected all sheets at both resolutions. The first tile shadow crossed the faces as a hard stripe.
Moved it under the upper edge and varied the cactus spine positions. Compared both barrel poses and
all eight light and dark overlay models with stock using dark oak and birch on the same UVs.
The overlay probe uses matching backing geometry for the chosen material. Checked all eleven
door and hatch alpha planes exactly against the JAR including the inner and outer openings.
The inspected door specs swap materials at runtime, so those sheet checks alone do not establish
what a placed custom door will show.

100 state files and 430 models scanned with no lost bound regions. Both ZIP comparisons isolate
the 53 block PNGs. Runtime material substitution and live rendering remain untested.

0e867ec5097e1801cba9e95a2e87214b072f0598eea4f105f93811aa1ae6dd5d  out/domum_ornamentum/dist/Illustrated-domum_ornamentum-128x.zip
27a79cda6d0f3ffc67f0f9e9de3b51cf1efcd08b9666ed203b77b6151321decf  out/domum_ornamentum/dist/Illustrated-domum_ornamentum-64x.zip
