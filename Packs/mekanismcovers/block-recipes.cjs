// Mekanism Covers 1.3-BETA. A filled cover normally takes its entire model from the donor block.
'use strict';
function hazardRim({use}) {
  const {turn,rectangle,polygon}=use('core');
  const {bands}=use('pilot/multiblock');
  const {bolt}=use('hardware');
  const join=rectangle(0,0,8,8,'413e45')+bolt(4,4,3,'aa9d84');
  const strip=bands(0,0,128,8,'f8cb35')+rectangle(0,0,128,1,'fff1df',0.43)+
    polygon([[0,6],[45,7],[51,5],[55,7],[128,6],[128,8],[0,8]],'281f17',0.45);
  const edges=[0,90,180,270].map(angle=>{
    const prefix='stripe'+angle+'_';
    return turn(angle,strip.replace(/id="/g,'id="'+prefix).replace(/url\(#/g,'url(#'+prefix));
  }).join('');
  return edges+use('pilot/flux').radial(join);
}

module.exports=[
  // Transparent fallback for the non-advanced and alternate shader paths. Preserve alpha 1/255.
  {key:'block/cover',alpha:'translucent',draw:c=>c.use('core').rectangle(8,8,112,112,'f5f5f5',1/255)+hazardRim(c)},
  // Empty cover is an ordinary cube in the inventory.
  {key:'block/empty_cover',alpha:'opaque',draw:c=>c.tile('iron',{
    color:'e8e6e4',rim:16,corner:7,depth:19,studs:0,shine:0.16
  })+hazardRim(c)}
];
