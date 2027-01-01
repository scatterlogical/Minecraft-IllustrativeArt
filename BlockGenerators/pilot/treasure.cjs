// Interlocking ShulkerModel shells. Top and bottom overlap by four UV units at rest.
'use strict';
const {rectangle,polygon,bevel,shade,turn,move,spiral,facets,group}=require('../core.cjs');
const {atlas,slab}=require('./monument.cjs');
const {within,socket}=require('./flux.cjs');
const {disk}=require('../hardware.cjs');

function rosette(tone) {
  const petal=[[64,17],[84,44],[110,64],[82,80],[64,109],[44,83],[18,64],[44,42]];
  const inner=petal.map(([x,y])=>[64+(x-64)*0.79,64+(y-64)*0.79]);
  let enamel=rectangle(0,0,128,128,tone);
  for(let i=0;i<4;i++) {
    const ridge=[[0,1],[21,1],[41,15],[63,3],[85,15],[102,1],[123,1],[89,33],[65,19],[40,32]];
    enamel+=turn(90*i,polygon(ridge,shade(tone,12))+
      polygon([[0,1],[40,32],[65,19],[89,33],[128,1],[88,44],[64,28],[39,42]],shade(tone,-14)));
  }
  return enamel+facets(petal,inner,shade(tone,7),26,shade(tone,-13))+
      spiral(66,64,21,25,1.7,5,shade(tone,10),-0.24);
}

function shulker({tone,trim,seal,jeweled,head=false}) {
  const {box,finish}=atlas(64);
  const pattern=rosette(tone);
  function corners(accent) {
    let shape='';
    for(let i=0;i<4;i++)shape+=turn(i*90,polygon([[0,0],[32,0],[32,8],[8,8],[8,32],[0,32]],accent));
    return shape;
  }
  function motif(height,lid) {
    let surface=move(0,lid?0:height-128,pattern);
    if(jeweled) {
      for(const x of [0,120])surface+=rectangle(x,0,8,height,trim);
      surface+=rectangle(0,lid?0:height-8,128,8,trim);
    }
    return surface;
  }
  box(0,0,16,12,16,(w,h,i)=>{
    if(i===0)return motif(h,true)+socket(64,63,jeweled?23:18,seal,trim);
    if(i===1)return corners(trim);
    // Lid prongs are at the corners. The base rises in the centre.
    let body=motif(h,true);
    if(!jeweled) {
      for(const x of [0,96])body+=move(x,88,slab(32,8,trim,22,2));
      for(const x of [24,96])body+=move(x,56,slab(8,40,trim,22,2));
      body+=move(32,56,slab(64,8,trim,22,2));
    }
    return within(body,[[0,0,128,64],[0,64,32,32],[96,64,32,32]]);
  });
  box(0,28,16,8,16,(w,h,i)=>{
    if(i===0) {
      const teeth=[[32,0,64,8],[0,32,8,64],[120,32,8,64],[32,120,64,8]];
      return within(rectangle(0,0,128,128,trim),teeth);
    }
    if(i===1)return motif(h,false)+bevel(10,10,108,108,8,5,tone,-19)+
      spiral(64,63,44,45,2.4,5,shade(tone,-29));
    let apron=motif(h,false);
    if(!jeweled) {
      apron+=move(32,0,slab(64,8,trim,23,2));
      for(const x of [32,88])apron+=move(x,0,slab(8,40,trim,22,2));
      for(const x of [0,96])apron+=move(x,32,slab(32,8,trim,22,2));
    }
    return within(apron,[[32,0,64,32],[0,32,128,32]]);
  });
  if(head)box(0,52,6,6,6,(w,h,i)=>{
    const ivory='dbd395';
    let face=slab(w,h,ivory,14,5);
    if(i===3)for(const x of [16,32])face+=disk(x,22,6,'524733',5,-20)+disk(x,21,3,'21190e',5,13);
    return face;
  });
  return finish();
}

// Both pottery models share the same neck. All three broken sherds are cut out of one clay field.
function clay(w,h,tone) {
  return slab(w,h,tone,14,5)+polygon([[5,8],[w*0.48,8],[13,h*0.41]],shade(tone,6))+
    polygon([[w*0.3,h-6],[w*0.47,h*0.6],[w*0.63,h*0.74],[w*0.52,h*0.56],
      [w-7,h*0.4],[w-7,h-6]],shade(tone,-8));
}

function vessel({tone,trim,broken=false}) {
  const {place,finish}=atlas(broken?64:32,32);
  const dark=shade(tone,-20);
  for(const x of [8,16]) {
    const outside=x===8?trim:tone;
    place(x,0,8,8,slab(64,64,outside,27,8)+bevel(10,10,44,44,5,5,dark,-19)+
      bevel(15,15,34,34,4,3,shade(tone,-44),-17));
  }
  for(let i=0;i<4;i++) {
    place(i*8,8,8,3,slab(64,24,trim,21,4));
    place(i*6,11,6,1,slab(48,8,dark,11,2));
  }
  for(const x of broken?[14,28]:[0,14])place(x,13,14,14,clay(112,112,tone));
  if(broken) {
    // texOffs(4,16), (14,19) and (17,21) overlap in the same lower V range.
    for(const x of [0,14,28,42])place(x,27,14,1,slab(112,8,dark,18,2));
  }
  return finish();
}

function cofferMark(tone) {
  const ink=shade(tone,-46);
  const lines=polygon([[8,4],[22,4],[27,9],[99,9],[106,3],[120,3],[120,12],[111,12],
    [105,17],[24,17],[18,13],[8,13]],shade(tone,20));
  const front=move(8,0,clay(112,128,tone))+lines+turn(180,lines);
  const box=polygon([[28,54],[42,37],[88,37],[100,53],[98,92],[28,92]],ink)+
    polygon([[34,53],[44,43],[85,43],[94,53]],shade(tone,12))+
    polygon([[35,60],[94,60],[92,86],[35,86]],shade(tone,-8))+
    polygon([[34,85],[34,61],[41,61],[38,79],[92,85]],shade(tone,-28))+
    bevel(56,52,16,21,4,3,ink,14)+bevel(60,55,8,9,3,2,shade(tone,22));
  return front+group('rotate(-2 64 64)',box);
}
module.exports={shulker,vessel,cofferMark};
