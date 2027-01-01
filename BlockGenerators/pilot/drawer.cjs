// Scaled to the exposed face, leaving the centres free for the drawer renderer's item and count.
'use strict';
const {shade,bevel,rectangle,polygon,move}=require('../core.cjs');
const {bolt,strap}=require('../hardware.cjs');
const {fill}=require('../surface.cjs');
const {inset,within,prism}=require('./flux.cjs');
const timber=require('../timber.cjs');

function compartments(count) {
  if(count===1)return [[8,8,112,112]];
  const sections=[];
  for(const y of [8,72]) {
    if(count===2||(count===3&&y===8))sections.push([8,y,112,48]);
    else for(const x of [8,72])sections.push([x,y,48,48]);
  }
  return sections;
}

function wood({face,rail,seed,depth=15},count) {
  const side=count===0;
  let body=fill(shade(rail,-16))+bevel(0,0,128,128,3,3,rail,18);
  if(count>1)body+=strap(8,56,112,16,rail,19,0.26);
  if(count===4)body+=bevel(56,8,16,112,3,3,rail,19);
  const slots=compartments(count||1);
  slots.forEach(([x,y,w,h],index)=>{
    const angle=side?90:0;
    const surface=timber({color:face,seed:seed*379+index*231,depth,angle,grain:2,
      boards:side?4:h>64?2:1,groove:4,chipping:0.91});
    body+=bevel(x,y,w,h,3,4,shade(rail,3),-24);
    const lip=side?6:4;
    const a=x+lip,b=y+lip,c=w-2*lip,d=h-2*lip;
    body+=within(inset(a,b,c,d,surface),[[a,b,c,d]]);
    if(!side) {
      body+=polygon([[a,b],[a+c,b],[a+c,b+2],[a+3,b+3],[a+3,b+d],[a,b+d]],shade(face,-39),0.46);
    }
  });
  if(side)for(const x of [10,118])for(const y of [10,118])body+=bolt(x,y,5.3,shade(rail,47));
  return body;
}

// All apertures are defined by the front plates and the inset skirts on the model.
function windows(count,perforated=false) {
  const holes=[];
  for(const [x,y,w,h] of compartments(count)) {
    if(perforated) {
      for(let j=0;j<h-16;j+=8) {
        for(let i=j%16?0:8;i<w-16;i+=16)holes.push([x+8+i,y+8+j,8,8]);
      }
    } else {
      const pad=count===1?16:8;
      holes.push([x+pad,y+pad,w-2*pad,h-2*pad]);
    }
  }
  return holes;
}

function frame(count,perforated) {
  const front=perforated?'a2a2ac':'b9c9d7';
  let rim=fill(shade(front,-47))+bevel(0,0,128,128,4,3,front);
  for(const [x,y,w,h] of compartments(count)) {
    rim+=bevel(x,y,w,h,3,2,shade(front,-6));
    const edge=!perforated&&count===1?9:4;
    rim+=bevel(x+edge,y+edge,w-edge*2,h-edge*2,3,edge,perforated?'63626d':'8093a4',-28);
    if(perforated) {
      rim+=polygon([[x+6,y+h*0.6],[x+w*0.45,y+6],[x+w*0.64,y+6],[x+6,y+h*0.9]],'f7faff',0.11);
    } else if(count===1) {
      for(const a of [16,112])for(const b of [16,112])rim+=bolt(a,b,5,'8394aa');
    }
  }
  return within(rim,windows(count,perforated),true);
}

function enameled(count,face,rail) {
  let body=fill(rail)+bevel(0,0,128,128,4,4,rail);
  for(const [x,y,w,h] of compartments(count)) {
    body+=bevel(x,y,w,h,6,4,shade(rail,-23),-23)+bevel(x+4,y+4,w-8,h-8,4,3,face,21);
    body+=polygon([[x+8,y+h*0.51],[x+w*0.41,y+8],[x+w*0.61,y+8],[x+8,y+h*0.73]],shade(face,11));
  }
  return body;
}

function divider(color) {
  let body=fill(shade(color,-12))+bevel(0,0,128,128,3,3,color)+strap(8,56,112,16,color,27)+
    bevel(56,8,16,112,3,3,color)+bolt(64,64,6,shade(color,14));
  return within(body,compartments(4),true);
}

function lock(color) {
  const shackle=bevel(23,3,82,74,15,10,color,35)+bevel(35,15,58,56,11,7,shade(color,-31),-41);
  let body=within(shackle,[[44,24,40,41]],true);
  body+=bevel(10,49,108,77,10,7,shade(color,-58))+bevel(13,51,102,70,8,7,color);
  body+=polygon([[26,91],[51,58],[73,58],[29,113],[26,113]],'fffaee',0.21);
  body+=polygon([[58,91],[49,84],[51,73],[63,68],[76,73],[79,85],[70,91],[73,106],[54,106]],'282427');
  return body;
}

function indicator() {
  // Both strips are rendered in reverse V. The three narrower bands are unused in the 1.5.8 renderer.
  let body='';
  for(let i=0;i<=4;i++) {
    const w=(i||4)*16,y=16*i;
    const color=i?'cc2928':'681b21';
    body+=rectangle(0,y,w,16,shade(color,-48))+bevel(0,y,w,16,3,3,color,-33);
    if(i)body+=polygon([[4,y+5],[w-6,y+5],[w-3,y+11],[6,y+10]],'ff8844',0.73);
  }
  return body;
}

function display(extension,index) {
  const lamp=(x,y,w,h,color)=>{
    const r=Math.min(w,h)*0.48;
    return rectangle(x,y,w,h,'2d272a')+prism(x+w/2,y+h/2,r,color,5);
  };
  const green='67cc48',amber='e6b622',red=index>1?'cc1d30':'58232e';
  const vent=(x,y,w)=>rectangle(x,y,w,8,'363538')+bevel(x,y,w,8,2,2,'5a5a5d',-25);
  const window=(x,y,w,h)=>rectangle(x,y,w,h,'413e45')+bevel(x,y,w,h,5,4,'747379',-29)+
    bevel(x+4,y+4,w-8,h-8,3,2,'bcbcb8',20)+
    polygon([[x+10,y+h-6],[x+w*0.43,y+6],[x+w*0.62,y+6],[x+w*0.42,y+h-6]],'fffbed',0.36);
  if(extension) {
    let signal=window(72,24,32,32)+vent(24,88,80)+vent(24,96,80);
    for(const y of [24,40,56,72])signal+=vent(24,y,40);
    const color=index===0||index===3?green:amber;
    return signal+lamp(72,64,8,8,color)+lamp(80,64,8,8,color)+lamp(96,64,8,8,red);
  }
  return window(24,24,80,32)+vent(24,64,48)+vent(24,80,48)+vent(24,96,48)+
    lamp(96,64,8,8,index>1?amber:green)+lamp(96,80,8,8,index===1?amber:green)+
    lamp(96,96,8,8,index===3?red:'58232e');
}
module.exports={wood,frame,enameled,divider,indicator,display,lock};
