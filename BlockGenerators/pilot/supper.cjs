// Pots, roasts, sliced mains and plated sides. The model supplies serving size and platter.
'use strict';
const {shade,polygon,rectangle,bevel,group,move,spiral}=require('../core.cjs');
const {outline,disk}=require('../hardware.cjs');
const {compose,fill}=require('../surface.cjs');
const {leaf,fruit}=require('../composition/grove.cjs');
const {within}=require('./flux.cjs');
const {crumb,swirl,dripping,layers}=require('./bakery.cjs');
const {broccoli}=require('./allotment.cjs');
const {pose,kernel}=require('./produce.cjs');

function plate(body,points) {
  return compose({body,mask:outline(points)});
}
function cut(x,y,r,cured=false) {
  const meat=cured?'ac4e57':'bb2820';
  let body=disk(x,y,r,meat,9,44,r*0.18)+disk(x,y,r*0.77,shade(meat,13),10,18,r*0.13);
  for(const [a,b] of [[-4,1],[1,-4],[3,3],[5,-2],[-2,-4]])body+=fruit(x+a*r/9,y+b*r/9,cured?'e69d88':'ed7350',r/9);
  return body;
}

function salami(cured) {
  const base=fill(cured?'8e4242':'8d0f0b')+cut(64,64,40,cured);
  return within(base,[[48,24,32,8],[40,32,48,8],[32,40,64,8],[24,48,80,32],[32,80,64,8],[40,88,48,8],[48,96,32,8]]);
}

function pasta(side,pizza=false) {
  const sauce=crumb('f6d780',['e39444','f8f0bf','feaa4c']);
  if(side)return layers('bd702b','dc4b15');
  let body=fill('b47531')+bevel(5,5,118,118,12,9,'df9337',36)+
    within(sauce,[[14,14,100,100]]);
  if(pizza)for(const [x,y] of [[25,36],[63,25],[97,30],[34,68],[79,58],[105,78],[28,96],[57,99],[88,102]]) {
    body+=cut(x,y,11);
  }
  return body;
}

function noodles() {
  let body=fill('9b5922');
  for(const [x,y,r] of [[8,16,40],[48,27,43],[92,15,35],[116,42,34],[28,69,50],[84,71,42],[122,101,36],
    [11,110,46],[64,117,40]]) {
    body+=spiral(x,y,r,r*0.82,1.59,9,'ba7831',y)+spiral(x,y-2,r,r*0.82,1.59,9,'ffdc84',y);
  }
  return body;
}

function stew(color,ingredients) {
  const bits=[[31,44],[56,69],[94,55],[80,84],[32,81],[69,48],[99,81],[42,63],[68,86],[84,40],[23,56],[100,111],
    [45,106],[76,109],[33,27],[55,21],[105,20]];
  let bowl=swirl(color);
  for(const [i,[x,y]] of bits.entries()) {
    const item=ingredients[i%ingredients.length];
    let chunk='';
    switch(item) {
      case 'cream':chunk=spiral(0,0,16,9,1.21,8,'f9e6bf');break;
      case 'celery':chunk=leaf(0,8,'6c873d',16,0.53);break;
      case 'rice':chunk=pose(0,0,30,0.62,kernel('fff0ad'));break;
      case 'basil':chunk=leaf(0,6,'467231',-44,0.57);break;
      case 'broccoli':chunk=group('scale(0.43)',broccoli('648234'));break;
      case 'noodle':chunk=spiral(0,0,13,13,1.18,7,'fff28f');break;
      case 'corn':chunk=fruit(0,0,'ebba23',6);break;
      case 'pea':chunk=fruit(0,0,'95b034',5);break;
      case 'dumpling':chunk=fruit(0,0,'f4dda5',10);break;
      case 'tomato':chunk=fruit(0,0,'da4518',6);break;
      case 'carrot':chunk=disk(0,0,8,'e27f24',7,23,3)+disk(0,0,4,'fcb445');break;
      default:{
        const meat={beef:'7c3822',lamb:'8a5236',pork:'b67052',ham:'c46b54',chicken:'e1b677',potato:'ebc27f'}[item];
        if(!meat)throw Error('No stew ingredient '+item);
        chunk=bevel(-7,-7,15,14,4,2,meat,26);
      }
    }
    bowl+=pose(x,y,i*43,0.71+(i%4)*0.09,chunk);
  }
  return bowl;
}

function bake(eggplant,part) {
  const mince=eggplant?'892536':'a6411f',cheese=eggplant?'fcecc1':'ffe37c';
  const top=crumb(cheese,[mince,'db8542','c68f4a','899743'],eggplant?17:38)+
    polygon([[3,67],[51,16],[39,44],[56,41],[23,70],[31,60]],'fff8c4');
  if(part==='top')return top;
  const hill=dripping(mince,cheese,101)+rectangle(0,119,128,9,eggplant?'552039':'ae6c22');
  if(part==='side')return within(hill,[[0,88,128,40]]);
  const portion=layers(mince,cheese)+within(top,[[0,0,128,78]])+
    polygon([[0,65],[51,72],[71,69],[121,59],[98,81],[83,79],[68,90],[40,76],[29,84]],cheese);
  return plate(portion,[[3,27],[31,7],[54,0],[88,0],[117,13],[131,32],[131,106],
    [94,124],[61,130],[36,121],[3,96]]);
}

function salad(style) {
  const tomato=style!=='ceasar';
  let bowl=fill('266027');
  for(const [i,[x,y]] of [[27,53],[51,40],[71,74],[101,64],[72,37],[43,84],[82,89]].entries()) {
    bowl+=leaf(x,y,i%2?'65a529':'357c36',i*81,1.13);
    if(tomato&&i%2===0)bowl+=fruit(x,y,'d03922',13);
    if(style!=='garden')bowl+=disk(x+5,y-5,style==='caprese'?11:6,'f5e4a5',7,28,3);
  }
  return plate(bowl,[[9,20],[36,3],[66,4],[71,8],[100,6],[117,24],[118,90],[82,110],
    [19,103],[9,83]]);
}

function joint(kind) {
  const chicken=kind==='chicken_breast',wellington=kind==='wellington';
  const tint=chicken?'c37441':wellington?'a43d28':kind==='pot_roast_cut'?'80402f':'8c4932';
  const meat=crumb(tint,[shade(tint,-22),shade(tint,23)],87);
  if(kind==='meatloaf')return meat+disk(64,68,29,'672619',8,20,7);
  if(chicken)return plate(meat+
    polygon([[14,84],[61,77],[73,54],[114,47],[93,73],[78,75],[64,101],[29,109]],'eda76c')+
    polygon([[35,80],[74,60],[52,79]],'fbc088'),
    [[8,60],[67,22],[119,27],[131,52],[109,98],[73,128],[21,123],[7,110]]);
  if(wellington)return plate(fill('bb7634')+disk(65,71,49,'915333',9,35,10)+disk(67,72,37,'782421',8,-28,8)+
    polygon([[14,58],[29,31],[88,34],[98,52],[71,43],[52,45]],'efad55'),
    [[2,32],[28,17],[84,18],[123,56],[113,119],[89,136],[32,123],[4,98]]);
  if(kind==='meatloaf_slice')return plate(meat+disk(64,68,43,'9d5640',10,24,6),
    [[-1,37],[45,-8],[84,4],[140,36],[131,102],[85,132],[64,126],[0,95]]);
  if(kind!=='pot_roast_cut')throw Error('Unknown roast '+kind);
  return plate(meat+polygon([[26,62],[86,24],[92,36],[70,38],[59,52]],'a0624d'),
    [[15,37],[33,18],[94,18],[102,75],[81,98],[31,103],[13,76]]);
}

function garnish(name) {
  switch(name) {
    case 'broccoli':
      return within(fill('477428')+move(43,35,broccoli('2e6f25'))+move(88,80,broccoli('2a5825')),
        [[16,16,56,33],[24,49,32,31],[56,64,64,25],[60,89,55,39]]);
    case 'carrot':return within(fill('d36b24')+disk(31,24,14,'ff872b',7,31,5)+disk(64,59,21,'f89432',6,36,7),
      [[16,8,32,32],[40,40,48,40]]);
    case 'green_bean':return within(fill('77a833')+rectangle(66,26,5,63,'bed669'),[[64,24,16,72]]);
    case 'lemon':return within(fill('f4c321')+disk(68,68,25,'ffeb7a',9,16,6)+spiral(68,68,13,12,1,7,'ffffc2'),
      [[56,40,24,8],[48,48,40,8],[40,56,56,24],[48,80,40,8],[56,88,24,8]]);
    case 'mashed_potatoes':return plate(swirl('f4e2b9'),
      [[2,40],[40,13],[83,13],[123,31],[125,93],[90,107],[27,107],[3,76]]);
    case 'stuffing':return plate(crumb('aa612c',['bf4632','643422','6d8023','e9c279'],46),
      [[11,41],[43,17],[92,23],[118,58],[101,103],[35,106],[13,82]]);
    case 'tomato':return fruit(32,39,'ed4025',31)+fruit(94,35,'e53621',28)+fruit(66,92,'e43926',33);
    case 'squash':return fruit(35,35,'eda123',34)+fruit(91,92,'9cc632',33);
    case 'veg_medley':
      return within(fill('7e4c32')+fruit(15,37,'e47e21',13)+fruit(47,34,'f9a42a',16)+
        fruit(39,71,'985178',21)+fruit(80,62,'80a437',16),[[0,24,32,32],[32,16,32,40],[16,56,48,40],[64,40,32,40]]);
    default:throw Error('Unmapped side '+name);
  }
}
module.exports={salami,pasta,noodles,stew,bake,salad,joint,garnish};
