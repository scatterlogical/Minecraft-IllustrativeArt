'use strict';

const {random,shade,polygon,move,bevel,group,rectangle,facets,turn}=require('../core.cjs');
const {regular,compose}=require('../surface.cjs');
const {bolt,strap}=require('../hardware.cjs');
const {carving}=require('../ribbon.cjs');
const timber=require('../timber.cjs');

function leaf(x,y,color,angle,size=1) {
  const body=polygon([[0,3],[-12,-8],[-14,-23],[-7,-19],[1,-33],[10,-26],[8,-16],[15,-18],[10,-5]],
    shade(color,-29))+polygon([[0,-1],[-10,-9],[-11,-18],[-6,-15],[1,-29],[7,-24],[4,-12],[11,-14],[8,-6]],
    color)+polygon([[0,-2],[-9,-10],[-11,-18],[-6,-15],[1,-29],[0,-14],[3,-16]],shade(color,23));
  return move(x,y,group('rotate('+angle+') scale('+size+')',body));
}

function fruit(x,y,color,r=11) {
  return move(x,y,facets(regular(1,2,r+1,6,0.21),regular(0,0,r*0.72,6,0.28),color,43)+
    polygon([[-0.6*r,-0.1*r],[-0.4*r,-0.57*r],[0,-0.6*r],[-0.16*r,-0.2*r]],shade(color,94)));
}

function branch(seed,nodes,width,color) {
  const {band}=carving(seed,0.48).ribbon(nodes,width,{edge:nodes[0][1]<0});
  return band(-1,1,shade(color,-35))+band(-0.77,0.61,color)+band(-0.62,-0.27,shade(color,22));
}

function sapling(seed,wood,color,accent=color) {
  const roll=random(seed);
  const limbs=[[58,97,26,68],[67,78,97,43],[60,66,36,32],[68,54,73,25],[62,105,95,84]];
  let body=branch(seed,[[61,132,1.5],[57,104,1.1],[66,81,0.87],[59,63,0.72],[72,27,0.29]],8,wood);
  for(const [x,y,u,v]of limbs) {
    const sign=Math.sign(u-x);
    body+=branch(seed+u,[[x,y,1.1],[u-sign*6,y-10,0.71],[u,v,0.26]],5,wood);
    for(const a of [-70,-18,35,91])body+=leaf(u,v,shade(color,roll()*26-10),a*sign+roll()*23,0.65+roll()*0.23);
    body+=leaf(u+4,v+4,accent,49*sign,0.59);
  }
  return body;
}

// Top and bottom anchors agree for a column of growth. The terminal piece curls back on itself.
function vine({color,berry,end,lit,layer='base',seed=5}) {
  const trail=[[65,-6,0.9],[65,7,0.9],[43,30,0.76],[49,49,0.93],[84,69,0.75],[90,86,0.82]];
  const tip=end?[[78,106,0.74],[52,113,0.69],[34,97,0.47],[42,83,0.37],[57,89,0.16]]:
    [[67,106,0.88],[65,123,0.9],[65,135,0.9]];
  let body=branch(seed,trail.concat(tip),6,color);
  body+=branch(seed+31,[[53,43,1],[81,37,0.78],[95,20,0.65],[87,9,0.12]],4,color);
  for(const [x,y,a]of [[54,18,-79],[46,40,-126],[56,52,57],[79,37,109],[85,68,58],[88,92,135]]) {
    body+=leaf(x,y,color,a,0.84);
  }
  const glow=fruit(95,44,berry,11)+fruit(34,61,shade(berry,18),9);
  if(layer==='emission')return glow;
  if(layer==='specular')return rectangle(0,0,128,128,'810000')+fruit(95,44,'80004e',11)+fruit(34,61,'80004e',9);
  return body+(lit?glow:'');
}

function shelf(wood,seed) {
  const roll=random(seed),ink=shade(wood,-43);
  const covers=['bc4940','cf983f','4c8f81','555489','658739','426191','8a4768'];
  let body=rectangle(0,0,128,128,ink);
  for(const y of [54,117]){
    let x=3;
    while(x<109) {
      const width=13+roll()*7,height=33+roll()*16,c=shade(covers[Math.floor(roll()*covers.length)],-16);
      const left=x+1,top=y-height;
      const lean=(roll()-0.5)*9;
      const cover=bevel(left,top,width-1,height,2,2,c,28);
      const stitching=rectangle(left+2,top+5,width-5,2,'e7cd8b',0.78)+rectangle(left+2,y-7,width-5,2,'d9b279',0.81);
      body+=group('rotate('+lean+' '+left+' '+y+')',cover+stitching);
      x+=width;
    }
    body+=bevel(0,y,128,11,0,2,wood);
  }
  return body;
}

function hatch(color,trim,arched=false) {
  const opening=arched?'M17 58L26 36L45 23L74 19L99 31L111 55V109H17Z':'M16 16H112V112H16Z';
  let body=compose({body:timber({color,angle:90,boards:4}),mask:opening,reverse:true});
  for(const a of [0,90])body+=turn(a,bevel(58,12,12,104,2,3,color));
  for(const x of [8,120])for(const y of [12,116])body+=bolt(x,y,5,trim);
  return body;
}

function fronds(seed,color,fire=false) {
  const roll=random(seed);
  let body='';
  for(let i=-2;i<=2;i++) {
    const high=97-18*Math.abs(i)+12*roll();
    const x=t=>64+i*(6+22*t*t);
    const y=t=>130-high*t;
    const nodes=[0,0.29,0.68,1].map(t=>[x(t),y(t),1.15-t]);
    body+=branch(seed+i,nodes,5,color);
    for(let j=2;j<7;j++) {
      const t=j/7;
      for(const d of [-1,1]){
        const hue=fire?(j>4?'fd7720':'c53711'):shade(color,Math.floor(26*roll())-4);
        body+=leaf(x(t),y(t),hue,d*(fire?19:54)+i*10,0.69-0.041*j);
      }
    }
  }
  return body;
}

function slattedBox(color,accent,seed) {
  const body=timber({color,seed,boards:4,grain:2,groove:4})+bevel(0,0,15,128,0,3,shade(color,-16))+
    bevel(113,0,15,128,0,3,shade(color,-16));
  return body+strap(0,8,128,10,accent,20)+strap(0,110,128,10,accent,20);
}

module.exports={fronds,leaf,fruit,branch,sapling,vine,shelf,hatch,slattedBox};
