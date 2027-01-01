// Cast iron, stove inserts and range fittings. Leave the cooking surface available for runtime items.
'use strict';
const {rectangle,polygon,shade,bevel,move,group}=require('../core.cjs');
const {path,fill}=require('../surface.cjs');
const {disk,bolt,strap}=require('../hardware.cjs');
const {inset,within}=require('./flux.cjs');
const masonry=require('../masonry.cjs');
const timber=require('../timber.cjs');
const iron='48454c',dark='28262d',rim='636069';

function casting(x,y,w,h,c=iron) {
  return rectangle(x,y,w,h,dark)+bevel(x,y,w,h,3,3,c,33)+
    polygon([[x+4,y+4],[x+w*0.6,y+4],[x+w*0.36,y+h*0.32],[x+w*0.21,y+h*0.27],[x+4,y+h*0.65]],
      'f4e9f1',0.085);
}

function pan(pot,face) {
  const x=pot?16:8,w=128-2*x;
  if(face==='bottom')return casting(x,x,w,w,dark)+disk(64,64,w*0.43,'313037',10,21,4);
  if(face==='top')return casting(x,x,w,w,rim)+bevel(x+7,x+7,w-14,w-14,8,6,pot?'201d24':'302e34',-27)+
    polygon([[x+12,92],[60,x+14],[89,x+13],[56,65],[49,62],[26,97]],'fffcff',0.056);
  if(pot&&face==='handle') {
    return casting(0,0,16,64)+casting(16,0,112,16)+casting(8,64,112,8)+casting(8,72,8,56)+casting(112,72,8,56);
  }
  if(pot&&face==='parts') {
    const spoon=rectangle(0,0,16,112,'8c572e')+inset(0,0,16,112,timber({color:'956036',angle:90,boards:1}));
    return within(spoon,[[0,0,16,112]])+casting(16,0,16,16)+casting(32,0,48,16,'99452b')+
      casting(32,16,48,16,'803b26')+casting(80,0,16,16);
  }
  if(pot)return casting(16,48,96,80)+casting(16,48,96,15,dark)+casting(16,116,96,12,dark)+
    bolt(30,75,6,rim)+bolt(98,75,6,rim)+polygon([[23,70],[40,70],[28,103],[23,99]],'aaaaaa',0.12);
  let handle=casting(24,112,16,16,dark);
  for(const x of [40,56,72,88]) {
    const color=shade('88432f',x===56?12:-7);
    handle+=casting(x,32,16,96,color)+casting(x,32,16,22,rim)+bolt(x+8,64,4,'72422c');
  }
  return casting(0,0,128,32,'37343d')+casting(0,0,128,9)+handle;
}

function grid() {
  let bars='';
  for(let y=0;y<128;y+=16)bars+=casting(0,y,128,8);
  for(let x=0;x<128;x+=24)bars+=casting(x,0,8,128,rim);
  return bars+casting(0,120,128,8);
}

function trestle() {
  const brace=polygon([[3,48],[3,31],[25,13],[40,14]],iron)+polygon([[4,43],[4,36],[27,14],[32,14]],rim);
  return casting(0,0,128,16)+casting(0,16,8,112)+casting(120,16,8,112)+brace+
    group('translate(128 0) scale(-1 1)',brace)+bolt(7,9,4,rim)+bolt(121,9,4,rim);
}

function flame(phase) {
  let body='';
  for(const [index,x] of [12,36,23,48].entries()) {
    const f=(phase+index*1.5)*Math.PI/3;
    const y=54-(20+21*Math.sin(f/2)**2)*(index%2?0.76:1);
    const dx=8*Math.sin(f);
    const tongue=(w,offset,color)=>polygon([[x-w,51],[x-w*0.62,37+offset/3],[x-2+dx,y+offset+8],[x+dx,y+offset],
      [x+w*0.57,29+offset],[x+w,39+offset/2],[x+w*0.76,54],[x-w*0.66,55]],color);
    body+=tongue(12,0,'d73c09')+tongue(9,5,'ff8e0c')+tongue(5,11,'ffde40');
  }
  return body;
}

function grate(phase) {
  const light=phase>=0;
  let body=casting(0,0,128,128)+bevel(13,13,102,102,8,6,light?'872509':'211b22',-29);
  for(let i=0;i<4;i++)for(let j=0;j<4;j++) {
    const x=31+22*i,y=31+22*j,fire=Math.sin((i-j+phase)*Math.PI/2);
    body+=disk(x,y,14,light?shade('cb500b',55*fire):dark,6,23,3);
    if(light)body+=disk(x,y,7+4*fire,shade('ffa91a',32*fire),6,33,2);
  }
  for(const x of [15,37,59,81,103])body+=casting(x,15,10,98,dark)+casting(15,x,98,10);
  for(const x of [9,119])for(const y of [9,119])body+=bolt(x,y,6,rim);
  return body;
}

function stove(face,phase=-1) {
  if(face==='top')return grate(phase);
  const bricks=masonry({seed:32,rows:4,columns:2,depth:22,edge:4,joint:3,color:'964939',mortar:'673e36'});
  if(face==='bottom')return bricks+casting(28,18,72,110,dark)+bevel(37,25,54,86,4,4,'1f1c26',-15);
  const base=bricks+casting(0,0,128,26)+strap(0,9,128,14,dark,21)+bolt(10,10,5,rim)+bolt(118,10,5,rim);
  if(face==='side')return base;
  const mouth=path('M27 128V70L35 52L55 40H75L96 55L101 76V128Z','582619')+
    path('M32 128V73L43 55L58 46H72L91 59L96 78V128Z',phase<0?'1d1010':'7c260d')+
    polygon([[53,32],[79,32],[74,50],[58,51]],'b0654f')+polygon([[53,32],[79,32],[77,36],[55,36]],'d88562');
  const hearth=phase<0?'':move(35,60,flame(phase));
  return base+mouth+hearth+casting(26,114,76,14,dark);
}

function board() {
  const surface=timber({color:'c08a48',seed:23,boards:3,depth:12,groove:2});
  const cuts=polygon([[36,30],[76,89],[55,64]],'986431')+polygon([[43,47],[54,63],[43,51]],'e1bd74');
  const wood=fill('946739')+bevel(8,8,112,112,7,5,'d69d59')+inset(13,13,102,102,surface)+
    bevel(92,44,16,40,4,3,'956433',-25)+cuts;
  return within(wood,[[8,8,88,120],[96,8,8,40],[96,80,8,48],[104,8,16,120]]);
}

module.exports={casting,pan,grid,trestle,flame,grate,stove,board};
