// Joined masonry, iron instruments and cut crystals used by the two schools of blood magic.
'use strict';
const {shade,rectangle,bevel,polygon,turn,move,group,spiral}=require('../core.cjs');
const {disk,bolt,strap,corners}=require('../hardware.cjs');
const {prism,radial}=require('./flux.cjs');
const {slab}=require('./monument.cjs');
const {compose,regular}=require('../surface.cjs');
const masonry=require('../masonry.cjs');
const rock=require('../rock.cjs');

const ink='251d29',blood='a91324',clay='895046',bronze='723c32',ember='fa7353';
const phases=['a02026','c42c32','e5443f','c93635'];

function droplet(x,y,r,color) {
  const shank=polygon([[0,-28],[7,-11],[12,-1],[8,7],[-2,11],[-12,6],[-14,-3]],shade(color,-29));
  return move(x,y,group('scale('+r/12+')',shank+prism(-1,-2,11,color,6)+
    polygon([[-7,-9],[0,-23],[0,-12],[-4,-7]],shade(color,31))));
}

function casework(tone=clay,trim=bronze) {
  let body=slab(128,128,trim,20,6);
  body+=bevel(8,8,112,112,12,7,tone,21)+corners(shade(tone,7),5,10);
  return body+polygon([[18,104],[43,109],[64,90],[55,101],[78,102],[88,113],[27,113]],shade(tone,-16))+
    polygon([[22,20],[68,15],[33,29],[38,22],[16,35]],shade(tone,14));
}

function dial(on,tone=bronze) {
  return disk(64,64,42,tone,9,-27)+disk(64,64,33,shade(tone,32),8,38)+
    disk(64,64,26,shade(tone,-32),8,-16)+prism(64,64,23,on?ember:'772127');
}

function courses(phase=-1) {
  return masonry({bounded:true,seed:43,depth:15,edge:6,corner:7,variation:5,color:'302c35',
    joint:6,mortar:phase<0?'461924':phases[phase]});
}

function reservoir(x,y,w,h,active) {
  const light=active?'d8382b':'7d2522';
  return bevel(x,y,w,h,8,5,bronze,-28)+bevel(x+5,y+5,w-10,h-10,6,3,light,28)+
    polygon([[x+8,y+h-12],[x+22,y+9],[x+37,y+8],[x+24,y+h-10]],'ffd5b2',active?0.36:0.15)+
    polygon([[x+41,y+h-10],[x+53,y+8],[x+58,y+8],[x+52,y+h-10]],'fff9cb',active?0.42:0.19);
}

function cloud(warm) {
  const base=warm?'b75126':'aa885c';
  const tint=warm?'f88743':'f2d49e';
  const shape=[[16,81],[15,67],[25,57],[33,55],[39,40],[54,33],[69,39],[77,54],
    [89,51],[101,58],[103,67],[113,72],[114,85],[101,93],[78,89],[66,95],[37,94]];
  return move(0,5,polygon(shape,'3a1c16'))+polygon(shape,base)+
    polygon([[18,74],[20,67],[29,59],[37,59],[44,43],[53,38],[67,44],[75,61],[89,56],[97,60],
      [102,73],[107,73],[111,80],[91,84],[73,79],[51,84],[30,81]],shade(base,30))+
    polygon([[24,68],[40,62],[48,44],[56,43],[62,48],[51,48],[43,65],[53,60],[44,72]],tint)+
    polygon([[82,61],[92,58],[96,65],[93,68],[90,62]],tint);
}

function glassFront() {
  let body=rectangle(16,0,12,128,'1e1e26')+bevel(16,0,12,128,2,3,'403a4a');
  for(const y of [0,61,118])body+=strap(18,y,25,10,'504a54',20)+bolt(24,y+4,3,'615c6c');
  return body+group('translate(128 0) scale(-1 1)',body)+rectangle(16,122,96,6,'322e3b')+
    polygon([[29,31],[52,8],[70,8],[29,52]],'dfb9f7',0.15)+
    polygon([[50,114],[99,62],[99,76],[62,114]],'dfb9f7',0.11);
}

function outbreak(i) {
  const shape=[
    [[16,31],[42,37],[37,14],[59,30],[62,49],[76,42],[101,46],[111,34],[114,66],
      [88,74],[83,95],[64,87],[48,106],[21,103],[37,76],[29,57],[9,55]],
    [[26,26],[56,38],[72,17],[75,44],[99,50],[91,67],[111,91],[78,82],[72,105],
      [45,89],[27,75],[40,59],[20,48]],
    [[43,39],[61,42],[73,26],[74,52],[98,58],[82,77],[60,77],[45,93],[52,73],[34,61]]
  ][i];
  const soften=(points,scale)=>points.flatMap(([x,y],j)=>[-1,1].map(d=>{
    const [u,v]=points[(j+d+points.length)%points.length];
    return [x+(u-x)*scale,y+(v-y)*scale];
  }));
  const pool=soften(soften(shape,0.23),0.17);
  let body=polygon(pool,'5c0912')+
    polygon(pool.map(([x,y])=>[64+(x-64)*0.91,63+(y-64)*0.87]),'940f19')+
    polygon([[48,56],[58,51],[75,58],[60,57],[55,67]],'bf3033');
  for(const [x,y,r] of [[[15,87,6],[112,102,9],[89,14,6]],[[11,62,5],[21,95,8],[106,35,6]],
    [[32,21,4],[97,94,6],[40,106,5]]][i])body+=disk(x,y,r,'81111d',6,23);
  return body;
}

function shardstone(tone,accent) {
  return rock({color:tone,count:10,depth:17,openPlanes:false,gap:0.046,bevel:0.27,roughness:0.14})+
    radial(polygon([[52,48],[51,23],[68,15],[83,28],[70,24],[59,33]],accent,0.4));
}

function whirl(frame,color,opacity) {
  const r=[55,48,42,52][frame];
  const paths=[0,1].map(i=>turn(180*i+frame*26,polygon([[59,64-r],[89,14],[109,26],[116,54],
    [110,77],[95,92],[104,72],[99,45],[83,29],[54,27],[27,44]],color,opacity))).join('');
  const aura=disk(64,64,r,shade(color,-20),11,-19,6);
  const trail=spiral(63,64,r*0.85,r*0.8,2.2,6,color,frame*0.3);
  return compose({body:aura,opacity:0.27})+paths+trail;
}

function beam() {
  let body='';
  for(let i=0;i<8;i++) {
    const dx=(i*17)%37;
    const strike=[[63,0],[41-dx*0.4,41],[69,63],[24+dx,100],[85,141],[61,154],[76+dx,188],
      [42,223],[63,256]];
    const shape=strike.map(([x,y])=>[x-3,y]).concat(strike.map(([x,y])=>[x+3,y]).reverse());
    body+=move(0,i*256,polygon(shape,'a86fb5')+move(2,0,polygon(shape,'e5a2ec',0.6))+
      polygon([[72,140],[108,122],[91,101],[125,81],[97,103],[116,125],[81,148]],'b377c3'));
    for(let j=0;j<12;j++) {
      const x=11+(j*29+i*13)%107,y=7+(j*61+i*7)%241;
      body+=move(x,i*256+y,polygon(regular(0,0,3+j%5,5),'b885cf'));
    }
  }
  return {w:128,h:2048,body};
}
module.exports={ink,blood,clay,bronze,ember,droplet,casework,dial,courses,reservoir,cloud,glassFront,outbreak,
  shardstone,whirl,beam};
