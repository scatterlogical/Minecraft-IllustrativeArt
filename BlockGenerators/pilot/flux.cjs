// Shared enamel cases, crystal sockets and glass in device coordinates (128 units to a block).
'use strict';
const {shade,rectangle,polygon,bevel,turn,group,move}=require('../core.cjs');
const {fill,regular,compose}=require('../surface.cjs');
const {bolt,disk}=require('../hardware.cjs');

const enamel='d6d5e2',steel='9297ae',iron='4b4961',ceramic='282638',fluix='844eb7',ice='75b4ec';
function radial(body,count=4) {
  return Array.from({length:count},(_,i)=>turn(360*i/count,body)).join('');
}

function inset(x,y,w,h,body) {
  return move(x,y,group('scale('+w/128+' '+h/128+')',body));
}

// Clip a single continuous drawing to a UV island or a set of disjoint islands.
function within(body,areas,reverse=false) {
  const mask=areas.map(([x,y,w,h])=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z').join(' ');
  return compose({body,mask,reverse});
}

// Oblique face and offset facets keep the core separate from its metal seat.
function prism(x,y,r,color=fluix,sides=6) {
  const points=regular(x,y,r,sides,0.31);
  let body=polygon(points,shade(color,-38));
  const crown=regular(x-0.13*r,y-0.12*r,r*0.59,sides,-0.08);
  for(let i=0;i<sides;i++) {
    const j=(i+1)%sides;
    const light=35*Math.cos((i+1.1)*Math.PI*2/sides);
    body+=polygon([points[i],points[j],crown[j],crown[i]],shade(color,light));
  }
  return body+polygon(crown,shade(color,12))+
    polygon([[x-r*0.45,y-r*0.45],[x-r*0.05,y-r*0.77],[x+r*0.23,y-r*0.48],
      [x-r*0.12,y-r*0.45],[x-r*0.58,y+r*0.02]],'fff7ff',0.68);
}

function socket(x,y,r,color=fluix,rim=steel) {
  return disk(x,y,r,ceramic,8,23,r*0.14,0.39)+disk(x,y,r*0.9,rim,8,29,r*0.18,0.39)+
    disk(x,y,r*0.68,iron,8,-42,r*0.12,0.39)+prism(x,y,r*0.55,color);
}

function lid(color=enamel,center='b6bbcc') {
  let body=fill(iron)+bevel(2,2,124,124,12,6,color,23)+bevel(13,13,102,102,13,6,center,-32);
  body+=polygon([[20,72],[74,19],[96,19],[21,99]],'f6f6ff',0.17)+
    polygon([[27,109],[108,32],[106,37],[36,109]],'fffce5',0.12);
  return body+radial(bolt(13,13,4.3,steel));
}

// Top and foot share their seam on all sides. Keep the panel join at V=9, above a cell slot.
function housing(vents=0) {
  let body=fill(iron)+bevel(1,1,126,70,8,5,enamel,24)+bevel(1,72,126,55,5,6,'aeb2c8',24);
  body+=polygon([[10,64],[70,6],[96,6],[36,65]],'ffffff',0.13)+
    polygon([[16,66],[49,65],[42,59],[31,63],[30,52],[25,64]],'c1c2d2')+
    polygon([[50,122],[83,121],[74,118],[71,111],[62,119]],steel);
  if(vents)for(let i=0;i<3;i++)body+=bevel(120-vents,81+13*i,vents,9,3,2,iron,-34);
  return body+bolt(12,12,4,steel)+bolt(116,12,4,steel);
}

function duct(x,y,width,length,color,depth=32) {
  return rectangle(x,y,width,length,ceramic)+rectangle(x+2,y,width-4,length,shade(color,-depth))+
    rectangle(x+4,y,width-8,length,color)+rectangle(x+4,y,3,length,shade(color,depth));
}

function frame(bits=15,width=8,color=iron) {
  let body='';
  for(let i=0;i<4;i++)if(bits&(1<<i)) {
    const near=bits&(1<<((i+3)%4)),far=bits&(1<<((i+1)%4));
    const tone=shade(color,[10,-9,-17,6][i]);
    body+=turn(i*90,rectangle(0,0,128,width,shade(tone,-21))+
      rectangle(0,1,128,width-3,tone)+rectangle(0,1,128,2,shade(tone,24))+
      polygon([[42,width-2],[52,width*0.42],[55,width-4],[73,width-2]],shade(tone,-14))+
      (near&&width>=12?bolt(width/2,width/2,width*0.31,shade(tone,34)):'')+
      (far&&width>=12?bolt(128-width/2,width/2,width*0.31,shade(tone,34)):''));
  }
  return body;
}

function gleam(x,y,length,mirror=false) {
  const shard=polygon([[0,0],[2,-8],[length-6,-length-1],[length,-length],[length-3,-length+7],
    [length*0.42,-length*0.26]],'eff8ff')+
    polygon([[9,2],[length+2,-length+5],[length-1,-length+13]],'bbd8fa',0.76);
  return move(x,y,mirror?group('scale(-1 1)',shard):shard);
}

// Ribbon centre lines also define the inlaid channels beneath animated light.
function circuit(points,color,width) {
  return '<polyline fill="none" stroke="#'+color+'" stroke-linejoin="bevel" stroke-width="'+width+
    '" points="'+points.map(p=>p.join(',')).join(' ')+'"/>';
}
module.exports={enamel,steel,iron,ceramic,fluix,ice,radial,inset,within,prism,socket,lid,
  housing,duct,frame,gleam,circuit};
