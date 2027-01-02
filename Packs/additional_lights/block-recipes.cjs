'use strict';
const playback=require('./playback.json');
function glow(k,soul,radius,frame) {
  const {disk,r,move}=k;
  const outer=soul?'1d8e9c':'c96219',middle=soul?'3ed5d6':'ffad35',hot=soul?'aefff6':'ffeb79';
  const drift=[-0.28,0.14,0.32,-0.03][frame]*radius/3;
  return move(8,8,r(-radius,-radius,2*radius,2*radius,outer)+
    disk(0,0,radius,middle,7,12)+disk(drift,0,radius*0.73,hot,5,frame*8+16)+
    disk(0,drift,radius*[0.45,0.51,0.42,0.4][frame],'ffffec',5,17-frame*7));
}
function supports(k) {
  const {r,p,panel}=k;
  const rail=(x,y,w,h)=>r(x,y,w,h,'6c99a1')+panel(x,y,w,h,'a1cbd0',0.31)+
    p([[x+0.2*w,y+0.28],[x+0.54*w,y+0.28],[x+0.3*w,y+h-0.25],[x+0.08*w,y+h-0.25]],'e9fffc');
  return rail(3,14,3,2)+rail(7,0,4,2)+rail(10,14,5,2)+rail(11,11,4,3)+
    rail(6,6,1,1)+rail(7,15,2,1)+rail(12.5,8.5,1,1)+rail(15,5,1,1);
}
module.exports=['glass','allamp','fire_lit_s','fire_lit_l','soul_fire_lit_s','soul_fire_lit_l'].map(name=>{
  const key='block/'+name,soul=name.startsWith('soul');
  return {key,composition:true,alpha:name.endsWith('_s')?'translucent':'cutout',draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    if(name==='glass')return k.atlas(supports(k));
    if(name==='allamp')return k.atlas(k.r(5,5,6,6,'e6bb61')+k.panel(5,5,6,6,'ffe397',0.76)+
      k.disk(8,8,2.51,'fffac6',7,9)+k.disk(8,8,1.74,'fffef2',5,22));
    if(name.endsWith('_s'))return k.atlas('<g opacity="0.91">'+glow(k,soul,2,0)+'</g>');
    return k.animate(4,playback[key],i=>glow(k,soul,6,i));
  }};
});
