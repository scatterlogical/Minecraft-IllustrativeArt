'use strict';
const {rectangle,facets,shade,bevel,polygon,move,group,spiral,wrap}=require('../core.cjs');
const {compose,path,regular,fill}=require('../surface.cjs');
const {bolt,strap,strapFace,tube,outline,disk}=require('../hardware.cjs');
const {branch,fruit,leaf}=require('../composition/grove.cjs');
const {jewel,frame,star}=require('./runestone.cjs');
const timber=require('../timber.cjs');
const colors={aurum:'844425',edelwood:'543019',arcane_edelwood:'633317',deorum:'b97825',fungyss:'c2bfcb'};
const brass='c28839';
function board(type,frame=0) {
  const wood=colors[type];
  let body=timber({color:wood,boards:2,seed:type==='fungyss'?43:26,depth:18,groove:5,grain:1});
  if(type==='arcane_edelwood')for(const x of [23,80]){
    const y=x===23?3:67;
    body+=move(x,y,polygon([[-23,0],[17,0],[9,8],[0,8],[-11,23],[-13,10]],brass)+
      polygon([[-16,1],[11,1],[4,4],[-7,4],[-10,9]],'f6c059'));
  }
  if(type==='aurum') {
    for(const [x,y] of [[27,24],[79,93],[110,42]]) {
      const i=(x+frame)%3;
      body+=star(x,y,[3,5,4][i],['9d5622','b96e28','e7a447'][i],16);
    }
  }
  return body;
}
function door(type,part) {
  const color=colors[type],fungus=type==='fungyss',dark=type==='edelwood';
  const gilt=type==='arcane_edelwood',metal=type==='deorum';
  const hatch=part==='trapdoor',bottom=part==='bottom',trim=fungus?'8d899c':dark?'442016':brass;
  const leafPanel=bottom||gilt;
  const bars=!leafPanel||metal;
  const border=metal||gilt?'d69636':shade(color,13);
  let body=metal?fill(color):timber({seed:55,boards:3,angle:90,color,depth:16,groove:3,grain:1});
  const y=bottom?0:24,height=hatch?80:104;
  for(const x of [0,104])body+=tube(x,0,24,128,color,24);
  for(const v of hatch?[0,104]:[bottom?104:0])body+=strapFace(0,v,128,24,color,22);
  let opening='';
  if(fungus&&!bottom) {
    opening='M24 35L37 24H92L104 35V104H24Z';
    for(const x of [38,80])opening+=' M'+x+' 26h8v76h-8Z';

  } else if(metal)opening='M24 '+y+'H104V'+(y+height)+'H24Z';
  else if(gilt&&hatch)opening='M29 29H39V99H29Z M89 29H99V99H89Z';
  else if(!gilt&&dark)opening=bottom?'M46 0H82V3L72 11H57V3Z':
    hatch?'M24 36L35 26H92L104 36V92H24Z':'M24 48L42 26H86L104 45V98H82V128H46V98H24Z';
  else if(!gilt&&!fungus)opening=bottom?'M52 0H76V3L79 14L64 23L50 15Z M42 57H86L71 83H57Z':
    'M27 30H101V97H27Z'+(hatch?'':' M52 116L64 103L76 116V128H52Z');
  if(opening)body=compose({body,mask:opening,reverse:true});
  if(fungus&&bottom)body+=strap(15,31,98,18,color,26)+strap(15,82,98,18,color,26);
  if(fungus&&bars)for(const v of [44,67,89])body+=strapFace(22,v,84,7,color,31);
  if(metal){
    for(const x of [32,88])body+=tube(x,y,8,height,'bf7d2c',37);
    if(bottom)body+=tube(60,0,8,104,'e2a943',35)+strap(34,47,60,9,'cf9035',37);
    else {
      body+=frame(43,43,42,42,'faac35',7);
      for(const a of [0,90,180,270])body+=group('rotate('+a+' 64 64)',
        polygon([[57,46],[63,19],[69,44],[81,41],[74,50],[52,50],[45,40]],'e69a39')+
        polygon([[58,44],[63,20],[63,44]],'ffda6c'));
      if(!hatch)body+=tube(60,85,8,43,brass,39);
    }
  } else if(gilt) {
    body+=frame(12,13,104,102,brass,6);
    if(bottom)body+=move(3,4,spiral(63,60,37,37,2,5,'3f1c0f'))+spiral(63,60,37,37,2,5,'d08b32');
    else if(hatch)body+=jewel(64,78,13,brass);
    else body+=star(64,63,36,brass,32)+jewel(64,63,15,'8ab0da');
  } else if(!fungus&&!bottom){
    if(dark) {
      body+=polygon([[21,25],[33,25],[65,52],[94,25],[109,25],[76,62],[102,89],[98,101],
        [64,74],[34,103],[22,93],[54,62]],color)+tube(59,20,10,37,color,19);
    } else for(const a of [0,90,180,270])body+=group('rotate('+a+' 64 64)',
      polygon([[19,19],[42,19],[53,39],[55,56],[39,54],[19,39]],'da8c31')+
      polygon([[25,24],[40,24],[47,47],[25,37]],'ffcd58'));
  } else if(!fungus)body+=frame(22,27,84,69,border,6);
  if(!hatch) {
    const v=bottom?78:26;
    body+=strap(0,v,20,11,trim,28)+bolt(8,v+5,4,shade(trim,31));
    if(bottom)body+=disk(110,10,8,'342124',5)+bolt(110,9,6,metal?'f4ce83':brass);
  }
  return body;
}
function bark(face='',i=0) {
  const inside=face==='inside';
  let body=timber({seed:47,bark:true,boards:6,angle:90,color:inside?'5e3517':'4a2017',
    depth:inside?12:19,grain:1});
  if(face==='face') {
    body+=path('M10 51L28 19L50 42L33 36L24 51L19 68Z M75 45L97 16L120 59L97 42Z '+
      'M25 94L54 81L70 64L78 83L107 94L83 97L63 119L52 97Z','1b0d14')+
      path('M23 69L36 40L57 48L31 49Z M73 46L99 42L111 58L96 50Z M44 95L63 112L77 96L65 126Z','773323');
  }
  if(face==='oil')for(const [x,y] of [[29,24],[90,74]]) {
    body+=move(x,y,path('M-12 16L-7 -6L0 -13L9 -1L12 17L4 23L-4 19L-6 34Z','21101a')+
      polygon([[-7,12],[-3,5],[7,7],[5,17],[0,21],[-4,22+i*4]],'181621')+
      polygon([[-5,9+i*3],[2,7+i*3],[-3,15+i*4]],'72515a'));
  }
  return body;
}
function twig() {
  let body=strapFace(0,0,24,32,'532919',19)+strapFace(24,0,64,24,'522818',18)+
    strapFace(16,24,32,16,'532419',22);
  for(const [x,y,w] of [[104,0,24],[112,24,16],[96,48,32]])body+=rectangle(x,y,w,w,'411c12')+
    disk(x+w/2,y+w/2,w*0.48,'77432b',7,23)+spiral(x+w/2,y+w/2,w*0.38,w*0.36,1.5,5,'4d2519');
  return body;
}
function boughs() {
  let body='';
  for(const [x,y,color,flip] of [[0,0,'a22225',false],[64,0,'ca4a21',true],[0,64,'96183c',false]]) {
    const limb=branch(3,[[64,29,1.1],[35,22,0.8],[18,38,0.54],[14,52,0.18]],4,'511f14')+
      leaf(34,24,color,-157,0.74)+leaf(49,24,color,-120,0.79)+leaf(33,22,color,-64,0.84);
    body+=move(x,y,group(flip?'translate(64 0) scale(-1 1)':'scale(1)',limb));
  }
  return body;
}
function sapling() {
  return branch(7,[[64,130,1.4],[68,100,1],[50,52,0.79],[57,27,0.6],[76,17,0.16]],9,'532618')+
    branch(8,[[53,63,1],[30,42,0.8],[21,73,0.21]],6,'5f2b19')+
    branch(11,[[68,97,1],[92,52,0.75],[103,72,0.27]],6,'492018')+
    leaf(22,62,'c24c21',159,0.94)+leaf(75,16,'881631',152,0.75)+leaf(103,68,'9f1540',158,0.85);
}
function ladder() {
  let body=tube(16,0,17,128,'74421a',29)+tube(95,0,17,128,'74421a',29);
  for(const y of [12,76]){
    body+=strap(8,y,112,31,'633618',22);
    for(const x of [24,104])body+=bolt(x,y+15,7,brass);
  }
  return body;
}
function orchid(stage,yellow=false) {
  const color=yellow?'58812d':'976023';
  let body=branch(12,[[63,132,1.2],[57,104,1],[73,77,0.84],[64,37,0.47],[78,20,0.22]],5,color);
  const buds=[[57,104,29,87],[61,98,99,79],[70,74,37,56],[69,63,99,37],[65,42,72,20]];
  for(let j=0;j<buds.length;j++) {
    const [x,y,u,v]=buds[j],s=Math.sign(u-x);
    body+=branch(18+j,[[x,y,1],[u-s*9,v+16,0.73],[u,v,0.23]],4,color);
    if(j>stage-2)body+=leaf(u,v+7,shade(color,16),s*29,0.88);
    else {
      const radius=j===stage-2?0.58:0.94;
      for(let i=0;i<5;i++){
        body+=move(u,v,group('rotate('+(i*72+10*j)+') scale('+radius+')',
          polygon([[0,3],[-9,-8],[-6,-13],[2,-17],[9,-9]],'f3ba27')+
          polygon([[0,3],[-6,-10],[1,-15],[5,-12]],'fff2a0')));
      }
      body+=fruit(u,v,'d8811d',6);
    }
  }
  if(yellow)return body;
  const scale=[0.2,0.32,0.45,0.56,0.69,0.82,0.95][stage];
  return move(64,128,group('scale('+scale+')',move(-64,-128,body)));
}
function fungus() {
  let body='';
  for(const [x,y,s] of [[43,38,1],[88,70,0.69]]){
    const cap=branch(34,[[0,92,1.4],[16,78,1.2],[5,64,0.72],[0,16,1.1]],11,'bab6c8')+
      polygon([[-37,13],[-33,1],[-19,-15],[4,-24],[26,-16],[39,9],[36,20],[1,28],[-32,21]],'2a2767')+
      polygon([[-35,12],[-31,1],[-15,-15],[5,-21],[24,-15],[35,12],[1,19]],'4654ae')+
      polygon([[-31,0],[-14,-16],[2,-20],[-2,-7],[-19,7]],'647cd7')+
      fruit(-12,-7,'c1d3ff',8)+fruit(17,4,'a5adf0',6);
    body+=move(x,y,group('scale('+s+')',cap));
  }
  return body;
}
function spots() {
  let body=fill('434ea4');
  for(const [x,y,r] of [[22,23,22],[96,57,15],[39,98,18],[124,126,11]])body+=wrap(x,y,
    facets(regular(0,0,r,7),regular(-2,-1,r*0.64,7),'9ba3dd',39,'d6daf8'),r*1.5);
  return body;
}
function palm() {
  let body=branch(38,[[62,132,1],[66,65,0.8],[63,36,0.74],[65,0,0.12]],6,'466125');
  for(const sign of [-1,1])for(let i=0;i<5;i++) {
    const y=42+i*18;
    body+=leaf(64,y,shade('548e3d',12-i*6),sign*(18+i*7),0.69+0.28*Math.sin(i*0.68));
  }
  return body;
}
module.exports={board,door,bark,twig,boughs,sapling,ladder,orchid,fungus,spots,palm};
