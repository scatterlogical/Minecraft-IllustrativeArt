# integrateddynamics block recheck

Input was integrateddynamics-1.21.1-neoforge-1.38.1.jar.

Read CableModelBase, the 6 to 10 UV strip, battery sides and moving basin and squeezer parents.
Compared logs, amethyst, iron and stock faces with both sizes. Projected mechanical_drying_basin and
its on state plus mechanical_squeezer_on at steps 2 and 3. Separated the grate at 8,0 through 16,8
from the basin sight strip and feet after viewing the first assembly. Checked the revised assemblies.
menril-input.py removes a trailing r from part_extradimensional_reader.json only for the review input.
No changes to the mod or that blockstate in either resource pack. Dynamic parts and tints untested.

Production export covered 49 registered block paths at 128x and 64x. Compared both ZIP inventories
with the pre-rework builds. 98 PNG differences across both sizes, confined to block textures.
The solid UV check covers explicit cuboid samples only. Partial faces and custom loaders fall outside it.
Offline review only. No Minecraft client or multiplayer verification.

```text
integrateddynamics 66 states 127 models Counter({'solid': 63}) 0 lost regions
48ddff160a40f956791c54d92e827de8323673e4c967d2b9d0fcccba33c628fc  out/integrateddynamics/dist/Illustrated-integrateddynamics-128x.zip
75619a9206d1b45bb360725eed810ad345a3a47d75aa6944a633cb695d6d244a  out/integrateddynamics/dist/Illustrated-integrateddynamics-64x.zip
```
