// Two stages of a layered crop share the stem tip at 64,54. Only the blossom accepts a tint.
'use strict';
const {polygon,group,shade,move,bevel,spiral}=require('../core.cjs');
const {fruit,leaf,branch}=require('../composition/grove.cjs');
const {floret}=require('../composition/fieldcrops.cjs');
const {blade}=require('./sprig.cjs');
const {pose}=require('./produce.cjs');

function stem(age,mob) {
  const color=mob?'305a30':'237627',bud=mob?'537d46':'4e9d24';
  const rise=[30,41,47,53,58,62,73,79][age];
  const y=128-rise;
  const stalk=[[65,134,1.23],[62,126-rise*0.28,1.08],[66,128-rise*0.66,0.8],[64,y,0.64]];
  let body=branch(71,stalk,6,color);
  const size=0.37+Math.min(age,5)*0.145;
  for(const sign of [-1,1]) {
    body+=blade(64+sign,124+sign,sign*59,size*0.77,size*(1.04+sign*0.12),color);
    if(age>=2)body+=leaf(65,116+sign*3,shade(color,9),sign*(39-sign*5),size*0.86);
    if(age>=3)body+=blade(63,126,sign*84,size*0.61,size,shade(color,-14));
  }
  if(age<=4) {
    const curl=branch(51,[[0,3,0.95],[-2,-10,0.88],[5,-17,0.86],[17,-14,0.8],[18,-4,0.68],
      [10,0,0.6],[6,-6,0.48],[12,-8,0.15]],5.7,bud);
    body+=pose(64,y,age*19-44,0.60+age*0.14,curl);
  } else if(age<7) {
    body+=blade(64,y+5,7,age===6?1.41:0.94,age===6?1.14:0.85,bud);
    for(const sign of [-1,1])body+=blade(64,y+6,sign*23,0.54,age===6?0.72:0.51,color);
  } else {
    body+=branch(21,[[63,93,0.8],[47,83,0.56],[32,67,0.54],[27,54,0.18]],5,color);
    body+=branch(22,[[64,89,0.8],[86,79,0.63],[96,68,0.51],[101,50,0.12]],5,color);
    body+=blade(65,78,52,0.63,0.79,bud)+blade(65,81,-49,0.68,0.79,bud);
  }
  return body;
}

// Clasp, alternating planes and glint travel together when a petal is rotated.
function shard(x,y,a,w,h,color,light) {
  const root=polygon([[0,6],[-12,-15],[-10,-43],[-3,-60],[7,-50],[13,-39],[11,-13]],shade(color,-55));
  const facets=polygon([[0,2],[-10,-15],[-8,-42],[-3,-58],[6,-49],[11,-40],[8,-13]],color)+
    polygon([[-3,-58],[-8,-42],[4,-38],[10,-40]],light)+
    polygon([[4,-38],[10,-40],[8,-13],[0,2]],shade(color,-29))+
    polygon([[-8,-42],[4,-38],[-5,-35],[-6,-20]],light,0.7)+
    polygon([[-10,-15],[0,-24],[8,-13],[0,2]],shade(color,30),0.63);
  return move(x,y,group('rotate('+a+') scale('+w+' '+h+')',root+facets));
}
function rock(color,light) {
  return shard(61,64,-43,0.72,0.91,shade(color,-12),light)+
    shard(68,65,39,0.81,0.99,shade(color,7),light)+shard(64,68,4,1.27,1.04,color,light);
}
function ingot(color,light,fire) {
  let body='';
  for(const sign of [-1,1]) {
    body+=blade(64,51,sign*87,0.44,0.91,shade(color,-17));
    body+=blade(64,41,sign*154,0.37,0.73,shade(color,-27));
    body+=fruit(64+sign*11,67,light,3.7);
  }
  return body+shard(64,55,-1,1.18,0.82,fire||color,light)+
    polygon([[51,44],[66,57],[78,39],[75,51],[63,61]],color);
}
function dust(color,light) {
  let body='';
  for(const sign of [-1,1]) {
    body+=branch(47,[[64,44,1],[64+sign*18,33,0.86],[64+sign*27,44,0.63],[64+sign*22,65,0.3]],5,color);
    body+=branch(26,[[62,44,1],[64+sign*10,26,0.46],[64+sign*18,16,0.21]],4,color);
    for(const [a,b,r] of [[22,69,4],[31,52,3],[18,15,4],[29,39,5]])body+=fruit(64+sign*a,b,light,r);
  }
  return body+floret(64,40,color,light,1.57)+fruit(64,38,light,7.2);
}
function bells(color,green,ice=false) {
  let body=branch(46,[[64,59,0.96],[62,35,0.86],[65,8,0.6]],6,green);
  for(const sign of [-1,1])for(let i=0;i<(ice?1:3);i++) {
    const x=64+sign*(ice?24:14+6*(i%2)),y=13+i*19+sign*2;
    body+=branch(42+i,[[64,y+1,0.8],[64+sign*9,y-7,0.7],[x,y-5,0.68],[x,y+3,0.44]],4,green);
    if(ice)body+=shard(x,y+3,-sign*178,0.79,0.73,color,'edffff');
    else {
      body+=blade(x,y-4,sign*175,0.7,0.45,color);
      body+=blade(x,y,sign*146,0.58,0.41,shade(color,32));
      body+=fruit(x+sign*3,y+14,'ffe362',3.2);
    }
  }
  return body;
}
function nature() {
  const path=[[65,60,1.14],[69,47,0.99],[49,31,1.1],[52,15,0.96],[66,7,0.83],[83,14,0.77],
    [81,27,0.69],[69,33,0.67],[63,21,0.49],[70,18,0.18]];
  return branch(18,path,6,'288233')+blade(54,39,-51,0.8,1.09,'49a92e')+
    branch(73,[[66,52,1],[50,47,0.95],[39,56,0.79],[42,68,0.59],[52,64,0.28]],4,'3b9422');
}

function mask(kind,flesh,eye='211621',snout=shade(flesh,27)) {
  const skull=['skeleton','wither_skeleton','face'].includes(kind);
  const ember=['blitz','blizz','basalz','blaze','breeze'].includes(kind);
  const animal=['sheep','rabbit','pig','armadillo','cow'].includes(kind);
  let body='';
  for(const sign of [-1,1]) {
    const mirror=p=>p.map(([x,y])=>[64+sign*x,y]);
    body+=polygon(mirror([[5,50],[23,29],[38,13],[34,33],[26,40],[39,42],[28,51]]),shade(flesh,-45));
    body+=polygon(mirror([[8,47],[36,18],[30,34],[24,42],[35,43],[31,47]]),shade(flesh,10));
    if(kind==='rabbit'||kind==='pig')body+=blade(64+sign*14,32,sign*19,0.84,kind==='pig'?0.61:0.87,snout);
    if(kind==='cow')body+=polygon(mirror([[15,27],[26,24],[30,11],[33,23],[28,31]]),'dccdb0');
    if(kind==='squid'||kind==='ghast')body+=blade(64+sign*12,49,sign*156,0.53,0.53,shade(flesh,-18));
    if(kind==='fish'||kind==='phantom')body+=blade(64+sign*16,39,sign*77,0.97,0.84,flesh);
  }
  const outline=[[36,37],[43,21],[66,18],[86,24],[93,44],[78,58],[60,61],[41,55]];
  body+=polygon(outline,shade(flesh,-42))+
    polygon([[39,37],[45,23],[65,20],[84,26],[90,42],[77,56],[60,58],[43,52]],flesh)+
    polygon([[39,37],[45,23],[65,20],[82,25],[54,27]],shade(flesh,34))+
    polygon([[84,26],[90,42],[77,56],[60,58],[73,52]],shade(flesh,-25));
  if(kind==='sheep')for(let i=-2;i<=2;i++)body+=fruit(64+8*i,23+2*Math.abs(i),'fdf8e4',7);
  if(kind==='cow'||kind==='armadillo')body+=polygon([[42,35],[46,26],[58,23],[60,36],[51,43]],snout);
  if(ember)body+=polygon([[46,48],[53,40],[61,51],[67,41],[70,48],[85,39],[75,54],[62,57]],shade(flesh,-46));
  for(const sign of [-1,1]) {
    const x=64+sign*11;
    if(kind==='slime'||kind==='creeper'||skull)body+=bevel(x-5,30,10,10,2,1.3,eye);
    else if(ember||kind==='enderman'||kind==='phantom') {
      body+=pose(x,35,-sign*13,1,bevel(-8,-3,16,6,1,1,eye));
    } else body+=fruit(x,35,eye,4.7);
    if(kind==='spider')for(const j of [0,1])body+=fruit(x+sign*(5+j*3),31+j*8,eye,2.8);
  }
  if(kind==='creeper')body+=polygon([[60,40],[68,40],[68,44],[74,44],[74,54],[68,50],[60,50],
    [54,54],[54,44],[60,44]],eye);
  if(animal) {
    body+=bevel(53,42,22,11,3,2,snout);
    for(const x of [58,68])body+=bevel(x,45,3,4,0,1,shade(snout,-67));
  }
  if(skull) {
    body+=polygon([[60,46],[64,40],[68,46]],eye);
    for(const x of [57,63,69])body+=polygon([[x,51],[x+3,51],[x+3,57],[x,56]],eye);
  }
  if(kind==='chicken')body+=blade(64,46,173,0.58,0.43,'c63920')+bevel(53,40,22,10,2,2,snout);
  if(['zombie','slime','turtle','ghast'].includes(kind))body+=bevel(56,45,16,5,1,1,snout);
  if(kind==='breeze')body+=spiral(67,46,19,8,1.34,7,snout);
  return body;
}

module.exports={stem,rock,ingot,dust,bells,nature,mask};
