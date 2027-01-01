'use strict';
const {rectangle,turn,shade,bevel,polygon,move,random}=require('../core.cjs');
const {strap,bolt,tube}=require('../hardware.cjs');
const {slots,scale}=require('./workcase.cjs');
const {compose}=require('../surface.cjs');
const timber=require('../timber.cjs');
const textile=require('../textile.cjs');

function pillar(color,top,depth=23) {
  let stone=rectangle(0,0,128,128,shade(color,-22));
  if(top) {
    for(let i=0;i<4;i++) {
      const margin=i*15;
      stone+=bevel(margin,margin,128-2*margin,128-2*margin,4,5,shade(color,-3*i),depth);
    }
    return stone;
  }
  for(let i=0;i<4;i++) {
    const x=32*i,c=shade(color,[0,6,-4,2][i]);
    stone+=rectangle(x,0,32,128,c)+rectangle(x,0,4,128,shade(c,depth))+
      rectangle(x+26,0,6,128,shade(c,-depth))+polygon([[x+26,43+i*12],[x+20,54+i*12],[x+26,60+i*12]],
        shade(c,-depth));
  }
  return stone;
}
function ladder(color,metal=false,style='oak') {
  let body='';
  const iron=metal?'4d4c51':'574334';
  for(const x of [18,91]) {
    body+=tube(x,0,19,128,shade(color,-21),28);
    if(style==='bamboo')for(const y of [18,80])body+=strap(x-1,y,21,8,iron,20);
  }
  for(let i=0;i<4;i++) {
    const y=i*32+6;
    body+=strap(6,y,116,18,color,30,[0.3,0.62,0.43,0.75][i]);
    for(const x of [27,100])body+=bolt(x,y+9,5,iron);
  }
  return body;
}
function cushion(color,wood) {
  const cloth=textile({color,depth:12,fabric:'wool'});
  const seat=compose({body:cloth,mask:'M10 6H118L122 11V116L115 122H12L6 118V11Z'});
  const square=bevel(0,0,128,128,0,9,color)+seat+bevel(52,52,24,24,6,5,color,-32);
  const base=compose({body:timber({color:wood,boards:4,grain:1}),mask:'M0 0H128V128H0Z'});
  return rectangle(0,0,128,128,wood)+scale(64,0,64,64,square)+
    scale(64,64,64,64,base)+bevel(0,0,64,32,0,4,color)+
    strap(0,24,64,7,shade(color,-22),21)+slots(2,i=>tube(i*48,32,16,32,wood,23))+
    bevel(0,64,16,16,0,2,wood);
}
function shingles(color,seed=24) {
  const roll=random(seed);
  let body=rectangle(0,0,128,128,shade(color,-44));
  // Stack from the eaves upward, repeating the upper course over the boundary.
  const courses=Array.from({length:4},()=>[shade(color,roll()*16-8),shade(color,roll()*16-8)]);
  for(let row=3;row>=-1;row--) {
    const index=(row+4)%4;
    for(let col=0;col<2;col++) {
      const x=64*col+32*(index%2),y=row*32;
      const c=courses[index][col],point=28+index*3;
      const face=polygon([[0,0],[64,0],[63,33],[point,47],[1,34]],shade(c,-42))+
        polygon([[1,0],[63,0],[61,31],[point,42],[3,32]],c)+
        polygon([[1,1],[8,3],[7,29],[point,39],[44,36],[point,42],[3,32]],shade(c,19))+
        polygon([[point,42],[52,29],[57,30],[63,14],[61,32]],shade(c,-19));
      body+=move(x,y,face);
      if(x+64>128)body+=move(x-128,y,face);
    }
  }
  return body;
}
function bars(color,solo=false) {
  let body=tube(56,0,16,128,color,35);
  if(!solo) {
    body+=tube(-8,0,16,128,color,35)+tube(120,0,16,128,color,35);
    for(const y of [27,92])body+=strap(-4,y,136,13,color,30)+bolt(64,y+6,8,shade(color,26));
  }
  return body;
}
function lattice(color) {
  return slots(3,i=>tube(12+48*i,0,12,128,color,29))+slots(3,i=>strap(-4,12+48*i,136,12,color,28))+
    slots(4,i=>turn(i*90,bolt(18,18,6,shade(color,-11))));
}
module.exports={pillar,ladder,cushion,shingles,bars,lattice};
