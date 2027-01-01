// Farmer's Delight and Storage Delight use matching board grain, metalwork and cabinet profiles.
'use strict';
const cabinet=c=>c.use('pilot/cabinet');
const species=(color,handle,style,grain,boards,seed)=>({color,handle,style,grain,boards,seed});
const woods={
  acacia:species('ad613e','767073','louver',0,4,32),
  bamboo:species('dab954','f4d77c','bamboo',90,5,91),
  birch:species('e4ce9a','77512e','birch',0,2,15),
  cherry:species('e5a6a1','f0d7ae','cherry',90,3,16),
  crimson:species('763352','ae4572','crimson',90,2,20),
  dark_oak:species('523620','dfa42a','oak',90,2,74),
  jungle:species('9c6442','987050','jungle',90,4,62),
  mangrove:species('833336','bf6759','mangrove',90,3,21),
  oak:species('a27c47','9a9290','oak',0,3,82),
  spruce:species('715031','aa998b','knot',90,4,75),
  warped:species('217570','36ae9f','warped',90,3,29)
};

function side(c,wood,top=false,height=128) {
  const {shell,veneer,panel}=cabinet(c);
  const {bevel}=c.use('core');
  const timber=top?{...wood,grain:['cherry','louver'].includes(wood.style)?0:wood.grain,seed:wood.seed+1}:wood;
  if(!top&&wood.style==='warped')return shell(wood,height)+panel(wood,8,8,112,112);
  return shell(wood,height)+bevel(8,8,112,height-16,3,4,wood.color,-24)+veneer(timber,12,12,104,height-24,top);
}

module.exports={woods,side};
