// Jar labels, garnished tableware and measured pours.
'use strict';
const {rectangle,polygon,shade,bevel,move,turn,group,random,wrap}=require('../core.cjs');
const {fill,compose}=require('../surface.cjs');
const {disk,strap}=require('../hardware.cjs');
const {fruit}=require('../composition/grove.cjs');
const {floret}=require('../composition/fieldcrops.cjs');
const {blade,herb}=require('./sprig.cjs');
const {text}=require('./terminal.cjs');
const {within,gleam}=require('./flux.cjs');

function spice(color,accent,seed,kind) {
  let body=fill(shade(color,-17));
  const roll=random(seed);
  for(let x=0;x<128;x+=16)for(let y=0;y<128;y+=16) {
    const tint=shade(roll()<0.16?accent:color,roll()*36-13);
    const clove=kind==='chopped'?blade(0,10,roll()*157-74,1,0.74,tint):
      disk(0,0,7+roll()*8,tint,kind==='minced'?5:7,kind==='ground'?10:22,4,roll());
    body+=wrap(x+10*roll(),y+10*roll(),clove,28);
  }
  return body;
}

function label(name,kind,color,accent,profile) {
  const paper=fill('876944')+bevel(2,2,124,124,7,5,'f5e9ca',31)+
    polygon([[10,11],[110,8],[82,12],[84,15],[16,17],[10,23]],'fff9df');
  if(!name)return paper;
  const lettering=name.toUpperCase();
  const width=lettering.length*9-3,scale=Math.min(2.21,106/width);
  let sketch=move(64,79,group('scale(1 0.25)',disk(0,0,25,'cab789',7,7,3)));
  if(kind==='chopped') {
    sketch+=move(24,6,group('scale(0.62 0.58)',herb(3,profile)));
  } else {
    sketch+=polygon([[20,64],[57,26],[67,18],[106,62],[107,74],[83,84],[40,83],[20,72]],shade(color,-48))+
      polygon([[24,65],[60,29],[66,23],[94,59],[95,67],[63,80],[29,73]],color)+
      polygon([[35,62],[65,25],[56,52],[49,47],[41,65]],shade(color,31));
    for(const [x,y] of [[62,39],[38,66],[71,59],[59,68],[86,67]]) {
      sketch+=disk(x,y,kind==='minced'?8:4,accent,5,23,1);
    }
  }
  return paper+sketch+text(64-width*scale/2,104-4*scale,scale,lettering,'382117');
}

function pane(x,y,w,h,r=4,shine=true) {
  let frame=rectangle(x,y,w,r,'e6f6f7')+rectangle(x,y+r,r,h-r,'c7e5ea')+
    rectangle(x+r,y+h-r,w-r,r,'97bbc8')+rectangle(x+w-r,y+r,r,h-2*r,'accdda');
  if(shine)frame+=gleam(x+r+2,y+r+11,9)+gleam(x+w-14,y+h-r-3,8);
  return frame;
}

function jars() {
  const cork=within(spice('bc935d','97703e',26,'ground'),[[64,0,64,64]]);
  // The pitcher handle, the mouth, the upper and lower glass walls each use separate UV slots.
  const lip=rectangle(16,0,32,4,'bcdde3')+rectangle(16,8,32,8,'97bbc8')+
    strap(16,0,32,4,'bcdde3',19)+strap(16,8,32,8,'bcdde3',28);
  const pitcher=pane(0,20,16,16,4,false)+pane(16,20,32,40)+lip+
    pane(24,64,24,24,4,false)+rectangle(0,64,4,16,'aac9d7')+rectangle(12,68,4,4,'e3fbfe')+
    rectangle(20,65,4,9,'dbf2f2');
  const ends=pane(0,96,32,32,4,false)+pane(32,96,32,32,4,false);
  const jar=pane(76,84,40,44)+strap(76,64,40,4,'c5e1ed',19)+strap(76,72,40,8,'d3f0f7',31);
  return cork+compose({body:pitcher+ends+jar,opacity:0.73});
}

function juice(color) {
  let body=fill(color);
  for(const [x,y,w,h] of [[72,8,48,44],[8,32,48,16],[8,56,48,16],[8,80,48,48],[80,80,48,48]]) {
    body+=bevel(x,y,w,h,3,3,color,19)+polygon([[x+4,y+5],[x+w-6,y+3],[x+w-9,y+7],
      [x+w*0.42,y+6],[x+w*0.3,y+10],[x+4,y+9]],'fffff4',0.29)+
      polygon([[x+w-4,y+h-5],[x+w*0.49,y+h-4],[x+w-4,y+h*0.54]],shade(color,-14));
  }
  return within(body,[[72,8,48,40],[80,48,32,16],[88,64,16,8],[8,32,48,16],[8,56,48,16],
    [8,80,48,8],[0,88,64,32],[8,120,48,8],[80,80,48,48]]);
}

function porcelain(style) {
  const holly=style==='holiday';
  const ink=holly?'ae2334':'334989';
  let body=fill('e7e0d4')+polygon([[0,47],[34,3],[94,0],[52,20],[47,18],[0,75]],'fffef7',0.39)+
    polygon([[121,92],[74,124],[108,89],[106,85],[128,65]],'978f91',0.15);
  if(style==='quartz')return body;
  body+=disk(64,64,42,'ded8d4',12,-19,7)+disk(64,64,37,'ede8df',12,7,6);
  if(style==='base'||style==='foot')return body;
  const stripe=polygon([[31,21],[96,21],[99,26],[96,24],[32,24],[28,28]],ink)+
    polygon([[26,23],[32,21],[32,24],[23,33],[21,31]],ink);
  let flowers='';
  for(let i=0;i<4;i++) {
    let sprig=holly?fruit(64,34,'ae1530',4):floret(64,36,ink,'f5ecd9',0.67);
    for(const side of [-1,1])for(let j=0;j<3;j++) {
      sprig+=blade(64+side*(5+5*j),36+2*j,side*(57+11*j),0.38,0.29,holly?'34753e':ink);
      if(!j)sprig+=blade(64+side*6,35,side*141,0.42,0.27,holly?'3d7941':ink);
    }
    flowers+=turn(i*90,sprig);
    body+=turn(i*90,stripe);
  }
  return body+flowers;
}
module.exports={spice,label,pane,jars,juice,porcelain};
