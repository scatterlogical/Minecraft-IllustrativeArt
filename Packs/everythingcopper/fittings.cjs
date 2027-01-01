'use strict';
// The optional vanilla pack has a three-rung ladder and rotates the isolated bars post onto
// a horizontal atlas strip. Supply the mod's four-rung spacing and upright stock post explicitly.
function binding(name,key,body,elements) {
  const sprite='everythingcopper:block/'+key;
  const model={ambientocclusion:false,render_type:'cutout',textures:{particle:sprite,metal:sprite},elements};
  return {body,models:{[name]:model}};
}
function bar(from,to,front,end,top) {
  const face=uv=>({uv,texture:'#metal'});
  return {from,to,faces:{
    north:face(front),south:face(front),east:face(end),west:face(end),up:face(top),down:face(top)
  }};
}
function ladder(ctx,key,c) {
  const {shade,rectangle}=ctx.use('core');
  const {tube,strap,bolt}=ctx.use('hardware');
  const elements=[];
  let body='';
  for(const x of [2,12]) {
    const rail=[x,0,x+2,16];
    elements.push(bar([x,0,15],[x+2,16,16],rail,rail,[x,0,x+2,1]));
    body+=tube(x*8,0,16,128,shade(c,-19),32);
  }
  for(const y of [1,5,9,13]) {
    const rung=[1,y,15,y+2],end=[1,y,2,y+2];
    elements.push(bar([1,14-y,14],[15,16-y,15],rung,end,rung));
    body+=rectangle(8,8*y,112,16,shade(c,-28))+strap(8,8*y,112,16,c,28);
    for(const x of [24,104])body+=bolt(x,8*y+8,6,shade(c,-44));
  }
  return binding(key,key,body,elements);
}
function post(key,body) {
  const upright=[7,0,9,16],cap=[7,7,9,9];
  return binding(key+'_post',key,body,[bar([7,0,7],[9,16,9],upright,upright,cap)]);
}
module.exports={ladder,post};
