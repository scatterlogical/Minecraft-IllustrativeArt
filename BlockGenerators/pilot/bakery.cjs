// Sliced pastries. Each filling extends to the side UVs exposed by removal of a portion.
'use strict';
const {move,group,turn,shade,polygon,bevel,rectangle,spiral,random}=require('../core.cjs');
const {disk,strap}=require('../hardware.cjs');
const {fill}=require('../surface.cjs');
const {within}=require('./flux.cjs');
const {fruit,leaf}=require('../composition/grove.cjs');
const {floret}=require('../composition/fieldcrops.cjs');

function crumb(color,pieces=[],seed=21,crumbsOnly=false) {
  let body=fill(color)+polygon([[0,81],[19,64],[27,65],[41,46],[94,0],[46,5],[8,32],[0,29]],
    shade(color,9))+polygon([[0,118],[28,106],[61,112],[100,94],[128,96],[128,128],[0,128]],shade(color,-11));
  if(crumbsOnly)body='';
  const roll=random(seed);
  for(let i=0;i<29;i++) {
    const x=5+118*roll(),y=4+120*roll();
    const tint=pieces.length?pieces[i%pieces.length]:shade(color,roll()*43-22);
    body+=disk(x,y,1.7+roll()*3.9,tint,6,10,1,i);
  }
  return body;
}

function swirl(color) {
  return fill(color)+spiral(65,66,60,55,1.27,9,shade(color,-14))+
    spiral(62,60,57,56,1.32,9,shade(color,14));
}

function layers(color,cream,jam) {
  let body=crumb(color);
  for(const y of [63,87,110]) {
    body+=rectangle(0,y,128,9,shade(color,-47))+rectangle(0,y+1,128,6,cream);
    if(jam)for(const x of [9,49,92])body+=disk(x+14*Math.sin(x*y),y+4,6,jam,6,11,2);
  }
  return body;
}

function dripping(cake,cream,y=56) {
  let icing=rectangle(0,0,128,y,cream);
  for(const [x,w,h] of [[0,24,19],[23,14,35],[36,26,23],[61,31,12],[91,23,32],[113,15,17]]) {
    const p=(u,v)=>[x+w*u,y+h*v];
    icing+=polygon([p(0,0),p(1,0),p(0.83,0.92),p(0.45,1),p(0.1,0.72)],shade(cream,-18))+
      polygon([p(0,0),p(1,0),p(0.72,0.75),p(0.34,0.79),p(0.1,0.53)],cream);
  }
  return crumb(cake)+icing;
}

function piped(color) {
  let body=fill(color);
  for(const y of [70,94])for(let x=16;x<128;x+=32) {
    body+=polygon([[x-18,y-8],[x+17,y-8],[x+11,y+2],[x,y+9],[x-13,y+1]],shade(color,-33))+
      polygon([[x-17,y-10],[x+17,y-10],[x+9,y],[x,y+4],[x-12,y]],shade(color,17));
  }
  return body;
}

function flowers() {
  // The piped roses use four corners, a central bud and three narrow, rotated side slots.
  let body=within(fill('ae515e'),[[0,0,56,49],[72,0,56,49],[0,72,128,56],[0,49,24,23],
    [40,49,48,23],[88,49,40,23]]);
  for(const [x,y] of [[27,26],[99,25],[27,101],[99,103]]) {
    body+=disk(x,y,29,'547248',6,24,5)+floret(x,y,'e6878f','ae3b61',2.26)+
      spiral(x,y,15,16,1.7,6,'be4e60')+spiral(x-1,y-3,15,14,1.7,6,'ffb4bc');
  }
  return body+floret(62,64,'e7667b','fec345',1.96);
}

function garnish() {
  const carrottop=rectangle(40,15,24,10,'70782f')+rectangle(48,8,8,8,'6b8b4d');
  const carrot=carrottop+rectangle(32,24,24,17,'d27827')+rectangle(16,40,32,8,'bd5522')+
    rectangle(16,48,16,8,'cc631a')+rectangle(24,32,20,8,'d47533')+
    polygon([[14,58],[21,35],[42,14],[53,15],[60,28],[44,48]],'c75c16')+
    polygon([[17,56],[22,39],[43,20],[48,25],[46,33],[39,31]],'fa962a')+
    polygon([[37,20],[49,5],[58,12],[61,24],[44,26]],'47752d');
  return carrot+rectangle(56,56,16,16,'ad1939')+rectangle(80,72,24,24,'a32334')+
    rectangle(32,64,8,8,'437328')+leaf(35,86,'41813d',6,0.74)+fruit(31,89,'da5b12',18)+fruit(64,64,'aa1541',11)+
    leaf(95,89,'54822b',12,0.64)+fruit(96,87,'ae1b39',17);
}

function roll() {
  const glaze=rectangle(8,35,28,50,'9d5a25')+rectangle(8,35,28,28,'ffefd8')+
    polygon([[8,61],[20,53],[36,61],[36,75],[30,80],[14,77]],'cc7b31')+
    polygon([[8,49],[36,48],[36,65],[30,63],[27,70],[17,63],[12,67],[8,61]],'faf0dc');
  return glaze+rectangle(8,8,24,24,'a96025')+rectangle(64,8,24,24,'efc17e')+spiral(76,20,12,12,2.12,6,'974e25')+
    rectangle(48,32,32,24,'eeb36c')+rectangle(48,80,56,32,'bb6723')+
    polygon([[50,84],[91,81],[99,88],[95,98],[63,101],[57,96],[53,98]],'df9c4a')+
    rectangle(40,56,48,24,'e5a566')+within(dripping('dd8431','ffedce',64),[[40,56,48,24]]);
}

function wrapper() {
  let paper=polygon([[22,42],[106,42],[92,71],[84,79],[41,81],[31,67]],'437abe');
  for(let i=0;i<6;i++)paper+=polygon([[29+i*12,46],[38+i*12,45],[42+9*i,76],[39+i*9,76]],
    i%2?'a3c6ee':'7ca7ea');
  // The muffin caps occupy V 0.5 to 4. Cupcake fruit, frosting and crumb occupy V 10 to 15.5.
  const fillings=['b97734','40235c','e78527','a92642'];
  const crumbs=['563021','d27631','d96c78','f3ac46'];
  const icings=['fff6e6','ffecc7','fffaf1','632514'];
  for(let i=0;i<4;i++) {
    const x=i*32;
    paper+=bevel(x,2,32,32,1,5,i===2?'d27428':'bb7535',39)+
      polygon([[x+2,22],[x+3,8],[x+22,5],[x+31,14],[x+20,16],[x+14,24]],i===2?'eb9c41':'d89a4d')+
      fruit(x+21,10,fillings[i],5)+fruit(x+13,21,fillings[i],4)+fruit(x+25,27,fillings[i],3)+
      rectangle(x,109,32,18,crumbs[i])+rectangle(x,122,32,5,shade(crumbs[i],-19))+
      rectangle(x,90,32,20,icings[i])+
      polygon([[x,99],[x+8,106],[x+22,103],[x+25,99],[x+32,102],[x+32,111],[x+16,110],[x+7,113],[x,109]],
        shade(icings[i],-18))+
      rectangle(x+9,79,14,11,i===1?'e98b1f':'b21e36')+rectangle(x+12,80,4,3,'f5a87c');
    for(const u of [5,15,24])paper+=rectangle(x+u,113,4,10,shade(crumbs[i],16));
  }
  const dough=['c48b43','c9893f','eba954','f5d38c','f5b835','e7ac67'];
  const chips=['572e24','9f5928','ac6b32','fff2c4','ffe18b','c7214b'];
  for(let i=0;i<6;i++) {
    const x=[0,22,76,98,0,76][i],y=i<4?35:57;
    let biscuit=rectangle(0,0,22,22,shade(dough[i],-57))+disk(11,11,9.7,shade(dough[i],-32),10,17,1)+
      disk(11,10.7,8.4,dough[i],11,17,1.3);
    if(i===1) {
      for(const k of [7,11,15])biscuit+=rectangle(5,k,12,1,'9e5928')+rectangle(k,5,1,12,'b4642b');
    } else if(i===4) {
      biscuit+=disk(11,11,7,'e5911c',6,15,1)+spiral(11,11,7,7,1.25,3,'fdd377');
    } else {
      for(const [u,v] of [[7,7],[14,6],[10,10],[16,11],[7,14],[13,15]]) {
        biscuit+=disk(u,v,[1.4,0,0.94,1.22,0,1.63][i],chips[i],6,38,0.53);
      }
    }
    paper+=move(x,y,biscuit);
  }
  return paper;
}

function filling(color,kind) {
  if(kind==='chocolate'||kind==='lime'||kind==='lemon'||kind==='cinn_sauce')return swirl(color);
  let body=fill(shade(color,-32));
  const roll=random(39);
  for(let row=0;row<7;row++)for(let col=0;col<6;col++) {
    const x=col*22+roll()*16-7,y=row*19+roll()*14-6;
    const berry=kind==='blueberry'||kind==='cherry'||kind==='raspberry';
    const tint=shade(color,roll()*42-21);
    const angle=roll()*55-27;
    const piece=berry?fruit(0,0,tint,10+roll()*6):bevel(-13,-11,26,23,6,4,tint,27);
    body+=move(x,y,group('rotate('+angle+')',piece));
  }
  return body;
}

function lattice() {
  let body='';
  for(const x of [24,56,88])body+=rectangle(x,16,16,96,'b47026')+bevel(x,16,16,96,2,3,'e8b45d',26);
  for(const y of [24,56,88])body+=rectangle(16,y,96,16,'b47026')+strap(16,y,96,16,'f2be6c',36);
  for(const x of [24,56,88])for(const y of [24,56,88]) {
    if((x+y)%64===48)body+=bevel(x,y-3,16,22,2,2,'e8b45d',26);
  }
  return body;
}

function pastry(color) {
  return fill(color)+disk(64,63,60,shade(color,9),10,25,9)+
    polygon([[14,72],[30,26],[53,18],[48,22],[63,21],[34,36]],shade(color,28));
}

function vents(color) {
  let crust=pastry(color),mask=[];
  for(let i=0;i<4;i++) {
    crust+=turn(i*90,polygon([[27,31],[49,39],[59,59],[38,49]],shade(color,-31)));
    for(const n of [32,40,48])mask.push([i%2?120-n:n,i>1?120-n:n,8,8]);
  }
  return within(crust,mask,true);
}

function cheese(color,part) {
  if(part==='top') {
    const crust=pastry('dfa665')+rectangle(15,16,98,96,'ffdfac')+bevel(15,16,98,96,6,5,'ffeac0',17);
    return color?crust+within(filling(color,'blueberry'),[[24,24,80,80]]):crust;
  }
  const base=fill('fae4b8')+rectangle(0,106,128,22,'d58b46')+rectangle(0,69,128,11,'edb063');
  if(!color)return base;
  return base+within(dripping('ffe8b9',color,42),[[8,32,112,32]]);
}

function pear() {
  const flesh=fill('e2a92d')+disk(63,80,24,'b57a12',8,35,6)+spiral(67,78,15,17,1.4,6,'dda63e');
  return within(flesh,[[56,16,16,8],[48,24,32,24],[40,48,48,24],[32,72,64,24],[40,96,48,8],[48,104,32,8]]);
}

function holly() {
  return rectangle(24,40,23,16,'416529')+rectangle(40,48,16,16,'b42217')+leaf(35,44,'1f5c31',-47,1.17)+
    leaf(41,43,'386b27',42,1.18)+leaf(84,41,'357e43',31,0.98)+
    disk(43,46,12,'a91824',7,42,3)+fruit(51,54,'c72924',9);
}
module.exports={crumb,swirl,layers,dripping,piped,flowers,garnish,roll,wrapper,filling,lattice,pastry,vents,cheese,
  pear,holly};
