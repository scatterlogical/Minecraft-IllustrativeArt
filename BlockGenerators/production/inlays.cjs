'use strict';
const {rectangle,bevel,polygon,move,shade,group}=require('../core.cjs');

// The frame is six texels across. Both contacts and the indicator must stay in its top two rows.
function indicator(color) {
  return rectangle(0,0,48,16,'b6a9ac')+bevel(0,0,48,16,0,3,'ddd5cf',34)+
    bevel(8,8,8,8,1,1,'29252c',-23)+bevel(23,0,18,16,1,2,shade(color,-39),-26)+
    bevel(25,2,14,12,2,2,color,31)+polygon([[27,3],[36,3],[27,8]],shade(color,62));
}

function swatches(colors,columns,side) {
  return colors.map((color,i)=>move(side*(i%columns),side*Math.floor(i/columns),
    rectangle(0,0,side,side,color)+bevel(0,0,side,side,0,side*0.085,color,18)+
    polygon([[0,side*0.57],[side*0.46,0],[side*0.67,0],[0,side*0.76]],shade(color,22),0.66))).join('');
}

function rune(phase) {
  let body=bevel(16,16,96,96,5,7,'393741',-22)+bevel(24,24,80,80,4,6,'17151c',-16);
  const points=[[40,45,16,8],[52,40,8,16],[44,66,22,8],[68,61,13,9],[78,55,9,12],[46,79,9,8]];
  for(const [i,[x,y,w,h]] of points.entries()) {
    const energy=Math.sin(phase*Math.PI/2+i*1.24);
    const tint=phase<0?'362f42':shade('8240de',energy*45);
    body+=bevel(x-2,y-2,w+4,h+4,1,2,'07070d',-12)+bevel(x,y,w,h,1,2,tint,29);
  }
  return body;
}

function casting({use},name) {
  const copper='c79552',iron='5b5866';
  const join=use('production/joinery');
  const panel=(x,y,w,h,color)=>join.plate([color,color,color,color],x,y,w,h,4);
  if(name==='brass_block')return rectangle(16,0,96,128,copper)+panel(16,0,96,128,'c99a54');
  if(name==='sturdy_hammer_head')return rectangle(0,0,96,128,iron)+panel(0,0,96,128,iron)+
    rectangle(0,13,96,7,'2b2935')+rectangle(0,109,96,7,'2b2935');
  if(name==='seismic_hammer_body_inner')return rectangle(16,8,96,112,'33303d')+panel(16,8,96,112,iron)+
    bevel(28,20,72,88,4,6,'272631',-21)+bevel(44,27,40,74,1,3,'46464b');
  if(name==='seismic_hammer_body_side'||name==='seismic_hammer_pole') {
    let body=rectangle(0,0,128,128,iron)+panel(0,0,128,128,iron);
    for(const y of [0,103])body+=panel(0,y,128,25,copper)+join.pin(12,y+12)+join.pin(116,y+12);
    return body;
  }
}

function blossom({use}) {
  const {regular}=use('surface');
  const bud=(x,y)=>move(x,y,polygon(regular(0,0,13,6,0.2),'104138')+
    polygon(regular(-1,-1,10,5,0.3),'37cf90')+polygon([[-7,-3],[-2,-9],[7,-5],[-1,-3]],'85ffd3'));
  return polygon([[61,112],[56,82],[64,44],[70,88],[66,112]],'237258')+
    polygon([[62,112],[36,91],[23,64],[43,74],[56,90]],'17685f')+
    polygon([[42,88],[26,67],[44,78],[55,96]],'25b68a')+
    polygon([[66,112],[75,80],[106,58],[97,84],[86,98]],'105552')+
    polygon([[75,93],[79,82],[101,64],[88,85]],'23c692')+bud(64,49)+group('translate(1 -2)',bud(57,65));
}

module.exports={indicator,swatches,rune,casting,blossom};
