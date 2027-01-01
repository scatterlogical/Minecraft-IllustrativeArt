'use strict';
module.exports=function stack({use},kind,material) {
  const {rectangle,bevel,shade}=use('core');
  const {tube,strapFace:strap}=use('hardware');
  const {bearing,cylinder,iron,brass,copper,steel}=use('legacy/rolling-stock');
  const metals={brass,copper,steel};
  const [lip,barrel]=material.split('_cap_');
  const cap=metals[lip],wall=metals[barrel]||cap;
  const flue=(x,y,w,h,tone)=>rectangle(x,y,w,h,shade(tone,-9))+
    bearing(x+w/2,y+h/2,Math.min(w,h)*0.48,tone);
  const base=(x,y,w,h)=>rectangle(x,y,w,h,cap)+bevel(x,y,w,h,4,8,cap,-34)+
    rectangle(x+9,y+9,w-18,h-18,shade(wall,-47));
  function pair(x,y,width,height,tone) {
    let body=rectangle(x,y,width,height,tone);
    for(const f of [0.28,0.72])body+=bearing(x+width/2,y+f*height,height*0.275,wall);
    return body;
  }
  if(kind==='streamlined')return flue(0,0,80,80,cap)+cylinder(0,80,80,32,wall)+
    tube(80,0,16,80,cap,35)+strap(0,112,112,16,cap,22);
  if(kind==='caboosestyle')return {w:256,body:flue(0,0,64,64,brass)+tube(64,0,48,64,'b2b8b7',30)+
    flue(112,0,48,48,brass)+flue(160,0,48,24,steel)+strap(160,24,64,16,iron,27)+
    flue(0,64,64,64,iron)+tube(64,64,48,64,steel,24)+strap(112,96,64,24,'bdc1bd',32)+
    tube(0,128,32,56,iron,25)+flue(128,144,48,24,steel)+flue(128,168,32,32,iron)+strap(0,184,48,8,brass,25)};
  if(kind==='coalburner')return {w:256,body:cylinder(0,0,64,128,wall)+cylinder(0,0,64,32,cap)+
    flue(64,0,64,64,wall)+tube(0,128,80,24,cap,22)+base(0,152,80,80)+base(80,152,80,80)};
  if(kind==='long')return {w:256,body:pair(0,0,88,112,wall)+tube(104,0,16,112,wall,36)+
    tube(120,0,40,80,cap,39)+pair(0,128,96,128,cap)+pair(96,128,96,128,wall)+
    tube(192,128,16,128,cap,28)+tube(208,160,16,96,cap,37)};
  if(kind==='oilburner')return {w:256,body:cylinder(0,0,96,128,wall)+cylinder(0,0,96,34,cap)+
    bevel(96,0,96,96,12,5,wall)+tube(96,104,128,24,cap,33)+base(0,128,128,128)+flue(152,144,96,96,wall)};
  if(kind==='woodburner')return {w:256,body:flue(0,0,128,128,wall)+flue(128,0,96,96,wall)+
    cylinder(128,96,96,96,wall)+tube(0,128,128,40,cap,42)+flue(0,168,64,64,wall)+
    cylinder(64,168,64,32,wall)+cylinder(72,208,128,40,wall)};
  throw Error('Unknown stack '+kind);
};
