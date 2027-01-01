// Processing chambers and tools for Mekanism machines and their factory lines.
'use strict';
const {rectangle,polygon,bevel,shade,move,turn,group}=require('../core.cjs');
const {disk,tube,bolt,strap}=require('../hardware.cjs');
const {fill}=require('../surface.cjs');
const {inset,radial,prism,within}=require('./flux.cjs');
const {plate,frame,vents,carbon,iron,dark,steel,teal,amber}=require('./multiblock.cjs');

const green='4eca77',glass='adc6d2';
function lens(x,y,w,h,color=glass) {
  return rectangle(x,y,w,h,color,0.12)+
    polygon([[x,y+h*0.48],[x+w*0.45,y],[x+w*0.62,y],[x,y+h*0.7]],color,0.54)+
    polygon([[x+w*0.51,y+h],[x+w,y+h*0.38],[x+w,y+h*0.61],[x+w*0.69,y+h]],color,0.43);
}

function casework(color=steel) {
  return plate(color)+frame(8,9,112,109,iron)+strap(4,105,120,14,steel,24)+
    bolt(15,112,4,'96969c')+bolt(113,112,4,'96969c');
}
function window(x,y,w,h,color=dark) {
  return bevel(x,y,w,h,6,5,carbon,-21)+bevel(x+5,y+5,w-10,h-10,4,3,color,-24);
}

function screen(x,y,w,h,on) {
  return window(x,y,w,h,on?'266459':dark)+(on?polygon([[x+7,y+7],[x+w-8,y+7],
    [x+w-12,y+h*0.59],[x+7,y+h*0.41]],'61dbad'):'')+lens(x+8,y+8,w-16,h-16);
}

function grate(x,y,w,h,n,hot=false,phase=0) {
  let body=window(x,y,w,h);
  const pitch=(w-16)/n;
  for(let i=0;i<n;i++) {
    const u=x+8+i*pitch,y0=y+8;
    const height=(h-14)*(0.59+0.26*Math.sin(i*4.6+phase*2*Math.PI));
    if(hot)body+=polygon([[u,y+h-7],[u+pitch*0.2,y+h-7-height],[u+pitch*0.42,y+h-8-height*0.58],
      [u+pitch*0.76,y+h-5-height],[u+pitch,y+h-7]],'e26a23')+
      polygon([[u+3,y+h-7],[u+pitch*0.55,y+h-8-height*0.8],[u+pitch-1,y+h-7]],'ffdc62');
    if(i)body+=tube(u-3,y0-1,6,h-14,steel,28);
  }
  return body;
}

// A brushed roller with a travelling helical highlight. Opposing shafts turn in opposite directions.
function roller(x,y,w,h,phase,color=iron) {
  let body=tube(x,y,w,h,color,34);
  for(let i=-2;i<7;i++) {
    const a=y+(i+phase)*18;
    body+=polygon([[x,a+7],[x+w,a],[x+w,a+9],[x+1,a+16]],'161721',0.48);
  }
  return within(body,[[x,y,w,h]]);
}
function rotor(x,y,r,phase) {
  const spokes=radial(strap(55,12,18,52,'96949b',26));
  return inset(x-r,y-r,r*2,r*2,disk(64,64,63,steel,10,-24)+
    turn(phase*90,spokes)+bolt(64,64,16,carbon));
}

function processTool(kind,x,y,w,h,on,phase=0) {
  const green=on?teal:'38514f';
  let body=window(0,0,128,80);
  if(kind==='injecting'||kind==='purifying') {
    const count=kind==='injecting'?2:1;
    for(let i=0;i<count;i++) {
      const pitch=108/count;
      const left=10+pitch*i;
      body+=bevel(left,9,pitch-3,62,4,3,dark,-22);
      if(on)body+=polygon([[left+4,65],[left+4,48],[left+pitch*0.55,43],
        [left+pitch-6,47],[left+pitch-6,65]],'c97639');
      body+=lens(left+4,13,pitch-10,53);
    }
  } else if(kind==='crushing') {
    body+=bevel(10,9,108,60,5,4,'292932',-24);
    body+=roller(18,13,20,52,phase)+roller(90,13,20,52,-phase);
    const y=on?Math.round(29*phase):0;
    body+=bevel(40,11+y,48,24,4,4,iron)+strap(38,28+y,52,8,steel,25);
  } else if(kind==='combining') {
    // A 60-unit clear opening gives the opposed rams 30 units of travel each.
    const position=on?Math.round(15-15*Math.cos(phase*Math.PI*2)):0;
    body+=strap(8,17,112,10,steel,26)+strap(8,53,112,10,steel,26);
    for(const x of [9+position,94-position])body+=bevel(x,9,25,62,5,5,iron,31);
  } else if(kind==='compressing') {
    const stroke=on?10:0;
    body+=tube(50,9,28,14+stroke,steel,28)+strap(22,19+stroke,84,10,iron,26)+strap(18,56,92,10,iron,30);
    if(on)body+=bevel(35,39,58,17,4,3,'ce7842',25);
    body+=lens(9,8,110,64);
  } else if(kind==='enriching') {
    if(on)for(let i=0;i<6;i++) {
      const angle=i*Math.PI/3+phase*Math.PI*2;
      body+=prism(64+33*Math.cos(angle),44+14*Math.sin(angle),7,'ce7842');
    }
    body+=lens(9,8,110,64);
  } else if(kind==='sawing') {
    body+=screen(8,7,70,66,on)+rotor(98,40,18,on?phase:0);
  } else if(kind==='infusing') {
    body+=bevel(12,26,104,33,6,4,green,22)+lens(11,9,106,62);
  } else if(kind==='smelting') {
    body+=screen(7,8,69,64,on)+grate(80,9,42,62,2,on,phase);
  } else throw Error('Unknown machine tool '+kind);
  return move(x,y,group('scale('+w/128+' '+h/80+')',body));
}

function feed(kind,top,on,phase) {
  if(kind==='injecting'||kind==='purifying')return top?
    processTool(kind,17,16,94,86,on)+vents(30,103,68,20,2,carbon):
    vents(16,18,96,40,3,steel)+tube(54,59,20,69,on?amber:carbon,26);
  if(kind==='compressing'||kind==='sawing')return top?
    frame(22,22,84,84,steel)+rotor(64,64,31,phase):
    conveyor(15,34,98,51,on?phase:0);
  if(kind==='smelting')return grate(19,15,90,41,4,on)+vents(19,66,90,39,3,iron);
  if(kind==='crushing')return top?window(22,22,84,84)+rotor(64,64,28,phase):grate(12,10,104,50,4,false);
  if(kind==='combining')return top?grate(26,22,76,84,5,false):grate(15,17,98,45,5,false);
  if(kind==='enriching')return top?frame(18,18,92,92):vents(16,60,96,43,4);
  if(kind==='infusing')return vents(13,21,102,82,7,steel);
  throw Error('No feed for '+kind);
}

function conveyor(x,y,w,h,phase) {
  let body=window(x,y,w,h);
  const pitch=(w-12)/4;
  for(let i=0;i<4;i++) {
    const a=x+6+i*pitch;
    body+=roller(a,y+6,pitch-1,h-12,phase,iron);
  }
  return body;
}

function tunnel(channels,on) {
  let body=casework()+vents(12,14,104,36,3,steel);
  const hot=on?'ad6b3b':carbon;
  if(channels.includes('left'))body+=rectangle(0,56,55,38,dark)+strap(-3,62,56,26,hot,28);
  if(channels.includes('right'))body+=rectangle(74,56,54,38,dark)+strap(77,62,56,26,hot,28);
  return body+bevel(43,49,42,51,6,5,steel,29)+bolt(64,74,10,iron);
}
function stabilizer(top,on,index) {
  let body=plate(iron);
  if(top) {
    body+=window(20,20,88,88);
    if(on)for(let i=0;i<4;i++) {
      const t=(i/4+index/17)*Math.PI*2;
      body+=prism(64+27*Math.cos(t),64+28*Math.sin(t),5+1.3*i,green);
    }
    body+=prism(64,64,12,on?'9def84':'484653')+lens(26,26,76,76)+
      radial(strap(34,0,60,10,on?green:steel,24));
  } else {
    body+=strap(27,2,74,10,on?green:steel,24)+strap(-3,56,134,13,on?green:carbon,24)+
      vents(17,78,94,33,3,steel)+frame(15,18,98,33);
  }
  return body;
}
module.exports={lens,casework,window,screen,grate,roller,rotor,processTool,feed,conveyor,tunnel,stabilizer};
