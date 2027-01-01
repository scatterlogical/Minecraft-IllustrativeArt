// Woven rushes, twisted cord, and wrapped bales. Coordinates are pixels on the 128px model face.
'use strict';
const {bevel,move,group,polygon,rectangle,shade}=require('../core.cjs');
const {path,fill}=require('../surface.cjs');
const {bolt}=require('../hardware.cjs');
const {grain}=require('./produce.cjs');
const {within}=require('./flux.cjs');
const textile=require('../textile.cjs');
const timber=require('../timber.cjs');

function cord(x,y,width,height,color='936136') {
  let body=rectangle(x,y,width,height,shade(color,-39));
  const pitch=height/Math.max(1,Math.round(height/(width*0.82)));
  for(let i=0;i<height/pitch-0.01;i++) {
    const knot=polygon([[0,3],[11,0],[16,3],[16,9],[5,14],[0,12]],color)+
      polygon([[1,3],[12,0],[15,3],[2,8]],shade(color,25))+
      polygon([[6,10],[16,5],[16,9],[5,14]],shade(color,-18));
    body+=move(x,y+pitch*i,group('scale('+width/16+' '+pitch/14+')',knot));
  }
  return body;
}

function net() {
  let body='';
  for(let x=8;x<128;x+=32)body+=cord(x,0,16,128);
  body+=group('translate(128 0) rotate(90)',body);
  for(let x=8;x<128;x+=32)for(let y=8;y<128;y+=32) {
    if((x+y)%64===16)body+=cord(x,y,16,16);
  }
  return body;
}

function roping(fence) {
  const end=cord(40,112,16,16);
  let body=cord(56,0,16,128);
  const links=fence?[21,61]:[3,35,67,99];
  for(const y of links) {
    const run=path('M-1 16Q29 17 52 1L68 0Q93 14 129 16V29Q93 28 62 13Q28 29 -1 29Z','52341f')+
      path('M-1 17Q33 16 55 2L68 2Q96 16 129 17V26Q97 25 63 10Q28 26 -1 26Z','946033')+
      path('M-1 17Q33 16 55 2L68 2Q96 16 129 17V20Q93 19 63 5Q29 19 -1 20Z','bc8850');
    body+=move(0,y,run)+cord(56,y,16,15,'a6703e');
  }
  return body+(fence?end:'');
}

function gate(wall) {
  const x=wall?0:16,w=wall?128:96;
  let body=wall?'':cord(0,16,16,112)+cord(112,16,16,112)+cord(16,112,16,16);
  body+=path('M'+x+' 32q'+w/2+' 16 '+w+' 0v12q-'+w/2+' 17 -'+w+' 0Z','59381c')+
    path('M'+x+' 33q'+w/2+' 17 '+w+' 0v7q-'+w/2+' 17 -'+w+' 0Z','bb874a');
  for(const u of [26,58,90])body+=cord(u,43,12,40);
  return body+path('M'+x+' 71q'+w/2+' 15 '+w+' 0v13q-'+w/2+' 16 -'+w+' 0Z','603e23')+
    path('M'+x+' 71q'+w/2+' 15 '+w+' 0v7q-'+w/2+' 16 -'+w+' 0Z','ac713e');
}

function basket(bamboo,face) {
  const color=bamboo?'c5954d':'946640';
  const band=bamboo?'dfc458':'7b5535';
  const plait=textile({fabric:'canvas',color,density:bamboo?10:8,depth:16});
  const strips=[0,112].map(y=>bevel(0,y,128,16,3,3,band)).join('')+
    [0,112].map(x=>bevel(x,16,16,96,3,3,band)).join('');
  if(face==='handle')return within(plait+strips+bolt(8,23,5,'795e46')+bolt(120,23,5,'795e46'),[[16,16,96,96]],true);
  if(face==='top')return within(plait+strips,[[16,16,96,96]],true);
  if(face==='bottom')return plait+strips+rectangle(16,16,96,96,'281509',0.21);
  const lip=bevel(43,20,42,24,4,3,band,-27);
  return within(plait+strips+lip,[[48,24,32,16]],true);
}

function tatami(edge) {
  let body=textile({fabric:'canvas',color:'d8b47a',density:12,depth:10});
  const band='393842';
  const hem=(x,y,w,h)=>rectangle(x,y,w,h,band)+rectangle(x+1,y+1,w-2,h-2,'56565e');
  if(edge==='side')return rectangle(0,112,128,16,band)+rectangle(0,113,128,3,'534f58');
  body+=hem(0,0,8,128)+hem(120,0,8,128);
  if(edge!=='even')body+=hem(0,0,128,8);
  if(edge!=='odd')body+=hem(0,120,128,8);
  return body;
}

function bale(rice,face) {
  const golden=rice?'d2a82b':'a5723c',dry=rice?'527c24':'986434';
  if(face!=='side')return fill(face==='top'?golden:dry)+grain(face==='top'?golden:dry,rice?7:11);
  let body=timber({color:dry,groove:1,boards:16,depth:15,seed:12,angle:90});
  if(rice) {
    const panicles=fill(golden)+grain(golden,7);
    body+=within(panicles,[[0,0,128,46]]);
  }
  for(const y of rice?[85]:[18,94])body+=move(0,y+12,group('rotate(-90)',cord(0,0,12,128,rice?'789239':'b48c48')));
  return body;
}

function sack(face) {
  const color='946340';
  const weave=textile({fabric:'canvas',density:12,depth:13,color});
  if(face==='bottom')return weave+bevel(9,9,110,110,13,8,'805036',-25);
  if(face==='top') {
    const pile=fill('cbb693')+grain('ece1c3');
    return weave+bevel(7,7,114,114,16,11,'b98752',-30)+within(pile,[[20,20,88,88]]);
  }
  let body=weave+rectangle(0,0,128,23,'331a0d',0.37)+
    group('translate(0 34) rotate(-90)',cord(0,0,13,128,'744223'));
  if(face==='tied')body+=cord(66,29,9,49)+cord(76,29,8,34)+bolt(75,27,7,'cda068');
  return body;
}

module.exports={cord,net,roping,gate,basket,tatami,bale,sack};
