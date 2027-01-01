'use strict';
const {polygon,shade,move,group,random,rectangle,turn,facets}=require('../core.cjs');
const {leaf,branch,fruit}=require('./grove.cjs');
const {regular}=require('../surface.cjs');

function family(name) {
  if(/banana|plantain|buddhas_hand/.test(name))return 'crescent';
  if(/pear|avocado|fig|papaya/.test(name))return 'pear';
  if(/bean|almond|cashew|pecan|olive|pistachio|date|kumquat|mango|finger_lime|clove|carob/.test(name))return 'pit';
  if(/star_|starfruit/.test(name))return 'star';
  if(/berry|cherry|rowan|haw|coffea|sloe|asai|currant|juniper|allspice/.test(name))return 'cluster';
  if(/apple|peach|nectarine|pomegranate|persimmon|plum/.test(name))return 'apple';
  if(/nut|beech|hazel|acorn|coconut|walnut/.test(name))return 'nut';
  if(name==='cinnamon')return 'roll';
  return 'round';
}

function produce(name,color,x,y,size,angle=0) {
  const type=family(name);
  const light=shade(color,57),dark=shade(color,-37);
  let body='';
  if(type==='cluster') {
    for(const [u,v,r]of [[-6,-4,6],[6,-6,5.6],[0,6,6.5]])body+=fruit(u,v,color,r);
  } else if(type==='crescent') {
    const finger=polygon([[-10,-12],[-6,-13],[-4,-2],[2,6],[12,8],[9,12],[-3,10],[-10,1]],dark)+
      polygon([[-9,-10],[-7,-10],[-4,-1],[2,6],[10,9],[-1,8],[-8,1]],color)+
      polygon([[-8,-8],[-5,0],[4,7],[-3,5],[-7,1]],light);
    body=move(3,-4,finger)+move(-1,2,finger);
  } else if(type==='star') {
    const star=Array.from({length:10},(_,i)=>{
      const a=i*Math.PI/5-1.3,r=i%2?8:15;
      return [Math.cos(a)*r,Math.sin(a)*r];
    });
    body=facets(star,star.map(([u,v])=>[u*0.65,v*0.65-1]),color,35)+fruit(0,0,light,3);
  } else if(type==='roll') {
    body=polygon([[-9,-14],[9,-14],[9,10],[5,14],[-8,12]],dark)+rectangle(-5,-13,9,23,color)+
      rectangle(-4,-10,2,17,light)+polygon([[-6,-14],[0,-17],[7,-13],[4,-10],[-2,-10]],light);
  } else {
    const shapes={
      pear:[[-4,-14],[3,-14],[5,-6],[11,3],[8,11],[1,14],[-9,10],[-11,1],[-6,-6]],
      pit:[[-4,-12],[2,-15],[8,-6],[7,5],[1,13],[-5,11],[-9,1]],
      apple:[[-12,-6],[-6,-12],[1,-9],[7,-12],[13,-5],[10,6],[6,12],[0,10],[-6,12],[-11,5]],
      nut:[[-11,-1],[-5,-10],[2,-14],[9,-7],[12,1],[7,11],[-4,12],[-10,7]]
    };
    const contour=shapes[type]||regular(0,1,13,7,0.2);
    body=facets(contour,contour.map(([u,v])=>[u*0.76-0.8,v*0.76-1.4]),color,39);
    if(type==='nut'||type==='pit') {
      body+=polygon([[-1,-11],[2,-3],[0,10],[-2,4],[0,-4]],dark);
    }
    body+=polygon([[-7,-4],[-4,-8],[-2,-7],[-4,-2],[-7,-1]],light);
    if(type==='apple'||type==='pear')body+=polygon([[-1,-7],[-2,-16],[2,-18],[1,-8]],'674426');
  }
  return move(x,y,group('rotate('+angle+') scale('+size+')',body));
}

function bloom(color,age) {
  let body='';
  const radius=[4,8,11,6][age];
  for(let i=0;i<5;i++) {
    const petal=polygon([[-4,0],[-6,-8],[-2,-13],[4,-11],[6,-7],[3,0]],shade(color,-30))+
      polygon([[-2,0],[-5,-8],[-1,-12],[4,-9],[2,-4]],color);
    body+=group('rotate('+(i*72+age*8)+')',petal);
  }
  return group('scale('+radius/12+')',body+fruit(0,0,'ffd572',3.4));
}

function harvest(name,seed,age,color) {
  const roll=random(seed);
  let body='';
  const small=family(name)==='cluster';
  const sites=[[22,32],[80,19],[106,69],[47,78],[17,108],[81,112]];
  for(const [x,y]of sites.slice(0,small?6:5)) {
    const u=x+roll()*9-5,v=y+roll()*8-5;
    const lean=roll()*48-24,scale=0.81+roll()*0.28;
    const stem=polygon([[-6,-17],[0,-13],[2,1],[-1,0],[-2,-10]],'544725');
    const calyx=leaf(-2,-10,'617438',lean+64,0.31);
    let head;
    if(age<4)head=bloom(color,age);
    else head=produce(name,color,0,0,[0.3,0.51,0.73,1][age-4],lean);
    body+=move(u,v,group('scale('+scale+')',stem+calyx+head));
  }
  return body;
}

function bin(name,color,seed) {
  const roll=random(seed);
  let body=rectangle(0,0,128,128,shade(color,-72));
  const pitch=['round','apple','pear'].includes(family(name))?34:27;
  for(let j=0;j<6;j++)for(let i=0;i<7;i++) {
    const x=i*pitch+roll()*8-(j%2?12:0),y=j*pitch*0.88+roll()*5;
    body+=produce(name,shade(color,roll()*29-16),x,y,pitch/24,roll()*108-54);
  }
  return body;
}

function sapling(name,part,seed) {
  const conifer=name==='spruce',flat=name==='acacia',short=name==='bush';
  const height=short?48:0;
  const tips=conifer?[[32,85],[94,79],[45,56],[82,49],[64,26]]:
    [[25,flat?46:68],[100,flat?37:58],[40,flat?35:32],[72,flat?32:21],[73,flat?53:83]];
  const roll=random(seed);
  let stem=branch(seed,[[63,133,1.4],[56,109,1.1],[66,80,0.8],[61,57,0.57],[69,32,0.24]],9,'bebebe');
  let top='',crop='';
  for(const [x,y]of tips) {
    const v=y+height*(1-y/122),base=Math.min(119,v+27);
    stem+=branch(seed+x,[[61,base,1],[x+(x<60?11:-11),v+12,0.7],[x,v-5,0.26]],5,'c8c8c8');
    for(const angle of [-75,-34,13,64]) {
      const a=angle*(conifer?1.92:1)+(roll()-0.5)*22;
      const s=0.56+roll()*0.21;
      const tuft=leaf(0,0,shade('dadada',roll()*39-22),a,s);
      top+=move(x,v,flat?group('scale(1.18 0.66)',tuft):tuft);
    }
    if(x!==40)crop+=fruit(x-2,v-3,'d7d7d7',6);
  }
  return {stem,top,fruit:crop}[part];
}
module.exports={produce,harvest,bin,sapling};
