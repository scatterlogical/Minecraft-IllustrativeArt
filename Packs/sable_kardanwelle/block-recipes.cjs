'use strict';
// CardanConnectorRenderer samples its own 64-unit sheet. The item uses implicit cuboid UVs.
module.exports=[{key:'block/cardan_connector',alpha:'cutout',composition:true,draw(ctx) {
  const k=ctx.use('seasonal')(ctx);
  const {r,panel,disk,bolt,gleam,repeat}=k;
  const iron='737973',edge='93988e',dark='4b504e',brass='af7945';
  const land=(x,y,w,h,c)=>r(x,y,w,h,k.shade(c,-35))+panel(x,y,w,h,c,0.27);
  const hub=(x,y,w,c)=>land(x,y,w,w,c)+disk(x+w/2,y+w/2,w*0.44,dark,8)+bolt(x+w/2,y+w/2,w*0.32,edge);
  const band=(x,y,w,h,c)=>land(x,y,w,h,c)+gleam(x+w*0.18,y,w*0.43,h,0.19);
  const stock=repeat(8,i=>r(i*8,0,8,50,i%2?iron:'686c69')+r(i*8,0,1,50,'5d6260')+
    gleam(i*8,5+i*1.2,8,21,0.07));
  const shafts=repeat(2,i=>{
    const x=i?58:50,w=i?6:8;
    return land(x,32,w,16,i?iron:dark)+r(x+0.7,32,1,16,i?edge:iron)+r(x+w-1,32,0.7,16,'353935')+
      gleam(x,35,w,7,0.09);
  });
  const fork=land(36,9,4,5,iron)+disk(38,12,1.48,dark,8)+bolt(38,12,1.07,brass)+
    land(19,32,1,5,dark)+land(20,44,1,5,dark)+land(24,45,1,4,iron)+land(25,45,1,4,iron);
  const pins=band(40,20,8,2,brass)+hub(16,41,2,brass)+hub(13,37,4,iron)+hub(4,40,4,dark)+hub(32,39,4,iron);
  const ends=band(28,43,4,3,iron)+hub(40,16,4,iron)+band(22,43,6,2,dark)+band(44,24,4,2,dark)+
    land(34,22,6,4,edge)+hub(28,0,8,iron)+hub(28,26,6,iron);
  const collars=band(8,10,8,2,edge)+band(8,0,8,2,edge);
  const atlas=k.atlas(k.crop(stock+shafts+fork+pins+ends+collars,...require('./mask.json')),64);
  return {...atlas,sharedItemModel:require('./connector-item.json')};
}}];
