'use strict';
const {rectangle,polygon,bevel,shade,turn}=require('../core.cjs');
const {bolt,disk}=require('../hardware.cjs');
const {compose}=require('../surface.cjs');
const frame='51515c',steel='848486',ink='212031',black='12121d';

function sheet(color) {
  return rectangle(0,0,128,128,color)+
    polygon([[0,78],[78,0],[120,0],[0,120]],'fffacf',0.06)+
    polygon([[16,128],[128,16],[128,28],[28,128]],'fffacf',0.05);
}

// Keep the lowermost rail continuous. The information panel takes only the last model unit
// on each side of its rim and the logic base cuts below the intake.
function housing(side,trim=frame,plate=steel) {
  let body=rectangle(0,0,128,128,ink)+bevel(0,0,128,128,4,4,trim,22);
  const inner=bevel(10,10,108,108,11,5,shade(trim,-11),-24)+bevel(15,15,98,98,7,3,plate,21);
  if(side==='side') {
    body+=inner;
    for(let i=0;i<5;i++) {
      const y=23+i*12;
      body+=bevel(26,y,76,11,4,3,'42404c',-23)+rectangle(30,y+2,68,4,ink)+
        polygon([[28,y],[100,y],[97,y+4],[68,y+4],[65,y+3],[63,y+4],[31,y+4]],shade(plate,17-i*2));
    }
    body+=polygon([[15,85],[30,91],[93,91],[113,85],[113,88],[94,94],[29,94],[15,88]],shade(plate,-22));
  }else if(side==='bottom'||side==='top') {
    body+=inner+compose({body:sheet(plate),mask:'M23 18H105L110 23V105L105 110H23L18 105V23Z'});
    if(side==='bottom')body+=[0,90,180,270].map(a=>turn(a,bevel(24,24,28,10,4,3,trim,-20))).join('');
  }else if(side!=='open')throw Error('Unknown machine surface '+side);
  for(const angle of [0,90,180,270])body+=turn(angle,bolt(9,9,5.2,shade(trim,33)));
  return body;
}

function socket(x,y,w,h,color=ink) {
  return bevel(x-5,y-5,w+10,h+10,8,4,'797881',24)+bevel(x,y,w,h,5,5,color,-37);
}
function teeth() {
  let body=bevel(20,96,88,22,5,3,'373543',-17);
  for(let i=0;i<7;i++)body+=bevel(24+i*12,96,8,21,2,2,steel,30);
  return body;
}
function screen({error=false,h=92,light=error?'ad3042':'25765f'}={}) {
  const glass=bevel(18,18,92,h,6,4,light,-39)+
    polygon([[22,22],[106,22],[106,34],[22,Math.min(62,h+12)]],shade(light,38),0.67)+
    polygon([[22,22],[77,22],[22,Math.min(h+11,48)]],'ffffdf',0.1)+
    polygon([[42,h+14],[106,h-9],[106,h+11],[103,h+14]],'130d24',0.17);
  return housing('open')+socket(14,14,100,h+8)+glass;
}
function led(x,y,r,color) {
  return disk(x,y,r+2,ink,8,-20)+disk(x,y,r,color,7,41)+
    polygon([[x-r*0.73,y],[x-r*0.29,y-r*0.7],[x+r*0.37,y-r*0.62],[x,y]],'fffdea',0.84);
}
module.exports={housing,teeth,screen,socket,sheet,led,frame,steel,ink,black};
