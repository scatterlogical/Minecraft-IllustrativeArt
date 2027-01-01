'use strict';
const {rectangle,bevel,polygon,turn,move,group,shade}=require('../core.cjs');
const {disk,bolt}=require('../hardware.cjs');
const {compose,regular}=require('../surface.cjs');
const panel=require('../panel.cjs');
const steel='838289',rim='585864',dark='282738',ink='161825';

function cover(color=steel) {
  return panel({color,trim:rim,rim:10,corner:7,seed:62,depth:20,studs:1,shine:0.06});
}
function lip(x,y,w,h,color,cut=4) {
  return bevel(x-3,y-3,w+6,h+6,cut,3,rim,-22)+bevel(x,y,w,h,cut,2,color,31);
}
function slots(x,y,w,rows,pitch) {
  let body='';
  for(let i=0;i<rows;i++)body+=bevel(x,y+pitch*i,w,pitch*0.67,2,2,dark,-31);
  return body;
}
function casework(name,side) {
  const front=side==='front',right=side==='right';
  if(front)throw Error('Select a terminal face for '+name);
  let body=cover();
  if(side==='bottom')return cover('585864')+bevel(16,16,96,96,8,4,rim,-29);
  const drive=name==='disk_drive';
  if(side==='back') {
    body+=lip(21,20,86,39,'797984')+lip(21,69,86,39,'666572');
    if(drive)body+=slots(27,72,74,3,10);
    return body;
  }
  if(side==='top')return body+lip(17,16,94,23,'777681')+lip(17,48,94,62,'909097');
  const inset=lip(15,17,27,94,rim)+lip(51,17,62,94,steel)+(drive?slots(58,26,48,7,11):'');
  return body+(right?group('translate(128 0) scale(-1 1)',inset):inset);
}

function phosphor(x,y,w,h,color) {
  return bevel(x,y,w,h,Math.min(5,h/4),Math.min(3,h/5),color,34)+
    polygon([[x+3,y+2],[x+w*0.78,y+2],[x+w*0.63,y+h*0.3],[x+3,y+h*0.42]],'fffffa',0.18);
}
function screen(kind,color,lit) {
  const hue=lit?color:'393944';
  const back=lit?shade(color,-81):'1d1f29';
  let body=rectangle(24,24,80,72,back);
  if(['grid','crafting_grid','pattern_grid'].includes(kind)) {
    for(let i=0;i<9;i++) {
      const x=30+i%3*24,y=29+Math.floor(i/3)*21;
      const item=kind==='grid'||(kind==='crafting_grid'?[0,1,2,4,7]:[0,2,4,6,8]).includes(i);
      body+=phosphor(x,y,18,17,item?hue:shade(back,16));
    }
  } else if(kind==='autocrafter_manager') {
    for(let i=0;i<4;i++)body+=phosphor(31,31+i*15,12,10,hue)+phosphor(49,31+i*15,[46,29,39,20][i],10,hue);
  } else if(kind==='autocrafting_monitor') {
    for(let i=0;i<4;i++)body+=phosphor(31,32+i*15,[32,49,58,20][i],9,hue);
    body+=phosphor(90,32,6,52,hue);
  } else throw Error('Missing screen '+kind);
  return body+polygon([[24,24],[94,24],[25,70]],'ffffff',lit?0.12:0.035);
}

function rack(drive=false) {
  let body=cover('7b7b82');
  // The renderer offsets a 5 by 2 disk by 2 or 9 texels, advancing exactly three rows.
  const top=drive?16:48,step=24;
  for(let i=0;i<(drive?4:3);i++)for(const x of [16,72]) {
    const y=top+i*step;
    body+=bevel(x-2,y-2,44,20,2,3,dark,-36)+rectangle(x,y,40,16,ink);
  }
  return body;
}

function storage(tier,liquid,color) {
  const body=cover()+disk(64,64,49,rim,8,-30,5,0.39);
  const bezel=disk(64,64,43,color,8,42,6,0.39);
  let face=liquid?disk(64,64,32,steel,8,-28,5,0.39):disk(64,64,31,shade(color,26),8,27,4,0.39);
  if(liquid)face+=polygon([[64,40],[79,65],[77,76],[65,81],[52,77],[49,65]],color);
  for(let i=0;i<tier;i++)face+=bevel(64-5*tier+10*i,101,7,8,2,1,'e6eef3');
  return body+bezel+face;
}

function field(color,t,reverse) {
  const light=shade(color,32);
  let body=rectangle(8,8,112,112,shade(color,-87));
  for(let i=0;i<4;i++) {
    const r=8+((i+(reverse?1-t:t))%4)*13;
    const ring=regular(64,64,r,8,Math.PI/8);
    const path='M'+ring.map(([x,y])=>x+' '+y).join('L')+'Z';
    body+='<path d="'+path+'" stroke="#'+color+'" stroke-width="4" fill="none"/>';
  }
  return compose({body,mask:'M8 8H120V120H8Z'})+disk(64,64,15,light,6,26);
}

function cable(color) {
  const outline=shade(color,-61);
  let body=rectangle(0,0,128,128,outline);
  for(const angle of [0,90])body+=turn(angle,rectangle(0,48,128,32,outline)+
    rectangle(0,51,128,24,color)+rectangle(0,53,128,5,shade(color,52))+
    rectangle(0,71,128,4,shade(color,-28)));
  return body+bevel(48,48,32,32,4,3,shade(color,-17),34)+disk(64,64,9,color,6,28);
}

function servicePlate(x,y,w,h,color) {
  const lipSize=Math.min(3,w/7,h/7);
  return bevel(x,y,w,h,lipSize,lipSize,color,26);
}
module.exports={ink,dark,rim,steel,cover,lip,casework,screen,rack,storage,field,cable,slots,phosphor,servicePlate};
