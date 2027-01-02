'use strict';
function blade(k,phase) {
  const {r,p,move,repeat}=k;
  return r(8,2,1,7,'444247')+r(8.05,2,0.63,7,'b3b1b3')+r(8.09,2,0.17,7,'e7ddda')+
    repeat(4-phase,i=>move(7,2+2*i+phase,p([[0,0.95],[0.68,0],[1.32,0],[1.32,1]],'838083')+
      p([[0,0.95],[0.68,0],[1.03,0],[0.44,0.85]],'ebe8df')));
}
function mill(k,face,dark) {
  const {r,panel,bolt,tile,repeat,place}=k;
  const wood=dark?'57392a':'855534',iron=dark?'5b5456':'818180';
  const beam=(x,y,w,h,c=wood)=>r(x,y,w,h,'37251f')+panel(x,y,w,h,c,0.39);
  const pin=(x,y)=>bolt(x,y,0.83,dark?'b99354':'b4ad9d');
  const ends=(y,height)=>repeat(2,i=>beam(i*13,y,3,height)+pin(1.5+i*13,y+height/2));
  if(face==='top')return ends(6,4)+beam(3,7,10,2,iron);
  const boards=tile('timber',{seed:12,color:wood,boards:4,angle:90,depth:19,groove:3});
  if(face==='middle')return boards+beam(6.65,0,2.7,16,iron)+r(7.65,0,0.7,16,'1c1416')+
    repeat(2,i=>r(1.65+i*11.69,0,0.66,16,'39251c'));
  if(face==='bottom')return boards+repeat(2,i=>beam(0,1.1+11.87*i,16,1.92,iron)+
    pin(1.35,2.03+11.87*i)+pin(14.65,2.03+11.87*i));
  const plinth=k.crop(boards,[0,9,16,7])+beam(0,9,16,1.24,iron)+beam(0,14,16,2,iron)+
    pin(1.4,15)+pin(14.6,15);
  const post=(x,w)=>beam(x,0,w,9)+panel(x+0.6,2.21,w-1.2,5.7,k.shade(wood,-18),0.31,-18)+pin(x+w/2,1.13);
  return plinth+(face==='front'?post(0,3)+post(13,3)+beam(3,0,10,2,iron)+
    panel(6.86,0,2.28,2,'464047',0.31)+pin(8,1):post(6,4));
}
const entries=[{key:'block/saw_blade',composition:true,alpha:'cutout',draw(ctx) {
  const k=ctx.use('seasonal')(ctx);
  return k.animate(2,require('./playback.json')['block/saw_blade'],i=>blade(k,i));
}}];
for(const dark of [false,true])for(const face of ['bottom','middle','front','side','top']) {
  const key=(dark?'block/sawmill_':'block/saw_')+face;
  entries.push({key,composition:true,alpha:['bottom','middle'].includes(face)?'opaque':'cutout',draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(mill(k,face,dark));
  }});
}
module.exports=entries;
