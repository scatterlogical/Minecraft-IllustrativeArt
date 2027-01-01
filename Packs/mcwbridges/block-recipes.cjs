'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');
const source=require('./model-inputs.json');
function lead(ctx,stair) {
  const {rectangle,polygon,move}=ctx.use('core');
  const {tube,strap}=ctx.use('hardware');
  const y=stair?80:24,b=stair?112:80;
  const color='946c43';
  let loop=rectangle(0,0,64,128,'563420')+tube(24,0,8,y+10,color,32);
  for(const x of [16,32]) {
    loop+=tube(x,y,8,b-y,color,31)+tube(x===16?8:40,b,8,128-b,color,31);
    for(let v=y+13;v<b;v+=13)loop+=move(x,v,polygon([[0,0],[8,-5],[8,-3],[0,2]],'54331c',0.59));
  }
  loop+=strap(16,y,24,8,'ae8154',31);
  return loop+move(64,0,loop);
}
function draw(ctx,key) {
  const {rectangle,polygon,move,shade,turn,bevel}=ctx.use('core');
  const {strap,tube,bolt}=ctx.use('hardware');
  if(key==='red_stripped_wood')return ctx.use('timber')({color:'963035',angle:90,bark:true,seed:13,boards:6,depth:19});
  if(key==='lead_knot_vert'||key==='lead_knot_vert_stair')return lead(ctx,key.endsWith('_stair'));
  if(key==='lead_knot') {
    let body=rectangle(0,0,128,128,'805830');
    for(let y=0;y<128;y+=32) {
      body+=strap(0,y,128,32,'976e49',35);
      for(let x=-16;x<128;x+=32)body+=move(x,y,polygon([[0,28],[18,3],[27,3],[7,28]],'5c402b',0.62)+
        polygon([[7,28],[27,3],[30,5],[11,28]],'e2b581',0.54));
    }
    return body;
  }
  if(key==='bridge_1') {
    // Most of the material is sampled in narrow strips. Give the metal broad, quiet reflections.
    return rectangle(0,0,128,128,'949294')+polygon([[0,28],[23,19],[101,25],[128,20],[128,71],
      [67,68],[14,74],[0,65]],'a8a6a8')+polygon([[0,98],[59,95],[106,103],[128,100],[128,128],[0,128]],'777679');
  }
  if(key==='bridge_2') {
    let lattice=rectangle(0,0,128,128,'53515a');
    for(let x=0;x<128;x+=16)lattice+=tube(x,0,8,128,x%32?'929195':'807f85',26);
    for(let y=0;y<128;y+=32)for(let x=-8;x<128;x+=32) {
      lattice+=strap(x,y,32,8,'aba8a9',22)+strap(x+16,y+16,32,8,'9d9ba0',24);
    }
    return lattice;
  }
  if(key==='bridge_3') {
    const cross=bevel(55,-31,18,190,2,3,'969497');
    return rectangle(0,0,128,128,shade('969497',-32))+turn(45,cross)+turn(-45,cross)+bolt(64,64,8,'797681');
  }
  throw Error('Unknown bridge component '+key);
}
module.exports=collection(source,face=>{
  for(const key of source.keys)face(key,source.masks[key]?'cutout':'opaque',ctx=>draw(ctx,key));
});
