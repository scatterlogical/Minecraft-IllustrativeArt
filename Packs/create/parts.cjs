'use strict';
const kit=require('./kit.cjs');
const openings=require('./openings.cjs');

// Rectangles use the source model's units. These scale drawings of complete parts, never colour runs.
function parts(ctx) {
  const tools=kit(ctx);
  const {fit,panel,slab,bearing,rectangle,polygon,bevel,black,brass,steel,copper,iron,oak,dark,rolled,
    tube,strapFace,bolt,disk,plank,signal,surround,cylinder}=tools;
  const scale=draw=>(x,y,w,h,...args)=>draw(x*8,y*8,w*8,h*8,...args);
  const box=scale(slab),place=scale(fit),line=scale(rectangle),bar=scale(strapFace),rod=scale(tube);
  const rail=scale((x,y,w,h,color=steel)=>h>w?tube(x,y,w,h,color,26):strapFace(x,y,w,h,color,26));
  const round=(x,y,r,color=steel)=>disk(8*x,8*y,8*r,color,9,33);
  const stud=(x,y,r=0.7,color=steel)=>bolt(x*8,y*8,8*r,color);
  const hub=(x,y,r,color=steel)=>bearing(x*8,y*8,8*r,color);
  const plate=(x,y,w,h,color=iron,trim=steel)=>place(x,y,w,h,panel(color,trim,0,false));
  const timber=(x,y,w,h,color=oak,angle=90,count=3)=>place(x,y,w,h,plank(color,angle,count));
  const wooden=(x,y,w,h,trim=steel,color=oak,angle=90)=>place(x,y,w,h,plank(color,angle)+surround(0,trim,12,false));
  const rim=(x,y,w,h,color=steel)=>place(x,y,w,h,surround(0,color,15,false));
  const aperture=(x,y,w,h,color=steel)=>plate(x,y,w,h,black,color)+hub(x+w/2,y+h/2,Math.min(w,h)*0.39,color);
  const lamp=scale(signal);
  const drum=scale(cylinder);
  const facet=(points,color,opacity)=>polygon(points.map(([x,y])=>[8*x,8*y]),color,opacity);
  return {...tools,box,place,line,bar,rod,rail,round,stud,hub,plate,timber,wooden,rim,aperture,lamp,drum,facet};
}

function register(add,draw,names,size=16,solid=[]) {
  for(const key of names) {
    add(key,ctx=>{
      let body=draw(parts(ctx),key,ctx);
      if(!body)throw Error('Undefined part '+key);
      if(Object.hasOwn(require('./openings.json'),key))body=openings(key,body);
      return {w:size*8,body};
    },solid.includes(key)?'opaque':'cutout');
  }
}
module.exports={parts,register};
