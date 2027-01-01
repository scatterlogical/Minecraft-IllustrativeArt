'use strict';
const {rectangle,polygon,bevel,group,move,shade}=require('../core.cjs');
const {disk,bolt,tube}=require('../hardware.cjs');
const {compose}=require('../surface.cjs');
const steel='656470',ink='282731',brass='bd8549';
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const scale=body=>group('scale(8)',body);
function strip(color,x,y,w,h,gloss=true) {
  const light=shade(color,28),dark=shade(color,-42),width=Math.min(.36,w*.21,h*.21);
  return rectangle(x,y,w,h,dark)+bevel(x,y,w,h,width,width,color,27)+(gloss?
    polygon([[x+width,y+h*.78],[x+w*.34,y+width],[x+w*.57,y+width],[x+width,y+h-width]],light,.46):'');
}
function plate(color,x,y,w,h) {
  return strip(color,x,y,w,h,false)+strip(shade(color,-19),x+.3,y+.3,w-.6,h-.6);
}
function socket(color,x,y,w,h=w,shaft=ink) {
  const r=Math.min(w,h)*.42;
  return plate(color,x,y,w,h)+disk(x+w/2,y+h/2,r,shade(color,8),8,33,r*.25)+
    disk(x+w/2,y+h/2,r*.6,shaft,6,-28,r*.17);
}
function lamp(color,on) {
  const luma=on?'fff1a5':'654135';
  const light=on?'ffffe4':'ad6950';
  return rectangle(0,0,128,128,shade(color,-43))+repeat(4,i=>move(64*(i%2),64*Math.floor(i/2),
    bevel(1,1,62,62,6,6,color,28)+bevel(8,8,48,48,5,5,shade(color,-23),-42)+
    bevel(13,13,38,38,4,4,luma,54)+polygon([[16,31],[33,15],[43,15],[16,43]],light,.61)+
    polygon([[29,48],[48,29],[48,35],[35,48]],light,.49)))+bolt(64,64,6,shade(color,17));
}
function boiler(color,size) {
  const [w,x,y,d]={small:[2.5,2.5,0,5.5],standard:[3.5,3.5,0,7.5],medium:[4,4,0,9.5],
    large:[5,0,4.5,11.5]}[size];
  const body=strip(color,0,0,w,4)+strip(shade(color,-24),0,4,w,.5)+
    repeat(2,i=>move(0,.54+2.35*i,rectangle(0,0,w,.48,shade(color,-35))+
      rectangle(0,0,w,.12,shade(color,28))+bolt(w/2,.24,.23,shade(color,24))));
  const end=group('translate('+x+' '+y+') scale('+d/10+')',
    disk(5,5,5.36,color,8,34,.47,Math.PI/8)+disk(5,5,3.88,shade(color,-18),8,-29,.39)+
    disk(5,5,3.32,color,8,36,.31)+
    repeat(4,i=>group('rotate('+90*i+' 5 5)',
      disk(5,3,1.05,shade(color,-47),5,-25,.29)+bolt(5,.68,.27,shade(color,32))))+
    disk(5,5,.86,steel,6,31,.26)+bolt(5,5,.43,brass));
  return scale(body+end);
}
function chain(color) {
  // A complete link and the two ends of its perpendicular neighbour.
  const link=move(0,1,compose({body:bevel(0,0,8,14,1.8,.52,color,44),
    mask:'M2.4 2H5.6L6 2.7V11L5 12H3L2 11V3Z',reverse:true}));
  const end=strip(color,8,0,2,4)+strip(color,14,0,2,4)+strip(color,8,3,8,2);
  return scale(link+end+group('translate(0 16) scale(1 -1)',end));
}
function cog(color,large,industrial) {
  // The actual teeth belong to the rotating model. The long bars coat its opposed tooth pairs.
  const alloy=industrial?'77737a':shade(color,-24);
  const spine=(x,y,w,h)=>strip(color,x,y,w,h,false)+
    rectangle(x+w*.09,y,w*.18,h,shade(color,-32))+rectangle(x+w*.72,y,w*.15,h,shade(color,-32))+
    rectangle(x+.24,y+h*.3,w-.48,.14,shade(color,41));
  if(!large)return scale((industrial?
    strip(color,0,1.5,5,6)+socket(alloy,5,0,5)+strip(alloy,5,8,1.5,4):
    socket(alloy,0,0,4)+strip(color,0,4,4,2)+strip(steel,0,6,6,1.5)+
    plate(color,4,0,6,6)+strip(alloy,5,8,1.5,1.5))+
    strip(color,7,6,9,1.5)+spine(7,8,9,industrial?4:1.5));
  const ring=industrial?socket(color,1.5,1.5,7):plate(color,0,0,10,10)+socket(alloy,1.5,1.5,7);
  const rim=industrial?strip(alloy,10,0,6,7)+strip(color,10,7,1.5,4)+strip(color,15,8.5,1,7):
    strip(color,0,10,10,1.5)+strip(alloy,10,0,1,7)+repeat(4,i=>strip(color,12+i,0,1,7))+
    strip(color,10,9.5,1.5,1.5);
  return scale(ring+rim+spine(0,11.5,15,industrial?4:1.5)+(industrial?'':strip(color,0,13,15,1.5)));
}
function flywheel(color) {
  const support=shade(color,-52);
  return scale(strip(color,0,0,9,3)+strip(color,0,3,9,2.5)+strip(shade(color,-18),1,5.5,7,3)+
    strip(steel,9,0,2,5)+strip(steel,11,0,2,5)+strip(color,13,0,3,3.5)+strip(color,9,5,2,3)+
    strip(color,11.5,6,1.5,2.5)+strip(color,13,5,2,3)+
    strip(support,3.5,8.5,4,1.5)+socket('45434b',3.5,10,4)+strip(steel,.5,11,3,1)+
    strip(steel,2,9.5,1.5,1.5)+strip(steel,0,14,10,2)+strip(color,10.5,8.5,4,7.5)+
    tube(10,8.5,1,7.5,color,32)+tube(14,8.5,1,7.5,color,32)+strip(color,10,14.5,5,1.5));
}
function fan(color) {
  const blade=x=>move(x,0,strip(color,0,0,3,9.5)+polygon([[.24,9],[1.7,1],[2.8,.38],[2.6,6]],
    'f8f9f0',.21)+bolt(1.5,1,.44,steel));
  return scale(blade(0)+blade(3)+strip(color,0,9.5,3,1)+strip(color,6.5,0,1,9.5)+
    socket('5a5a64',0,11,5)+strip(steel,5,11,3,5)+strip(color,11,0,5,.5));
}
function millstone(color) {
  const face=plate(color,0,0,6,6)+disk(3,3,2.51,shade(color,15),9,-25,.61)+
    disk(3,3,1.74,shade(color,-19),8,27,.23)+bolt(3,3,.64,shade(color,-26));
  return scale(face+strip(color,0,6,6,2.5)+strip(color,0,8.5,9,1.5)+strip(color,0,10,9,3)+
    strip(color,0,13,8,3)+strip(color,9,10,1.5,3)+socket('795133',10,2,6,6,'3a241e')+
    strip('795133',10,8,6,2));
}
module.exports={strip,plate,socket,scale,lamp,boiler,chain,cog,flywheel,fan,millstone};
