'use strict';
// A common polish for darkstone, its cut courses and the stone furniture.
const {polygon,rectangle,shade,facets,move,turn,spiral,bevel,wrap}=require('../core.cjs');
const {regular,trim,compose,fill}=require('../surface.cjs');
const {disk,strapFace,outline,tube}=require('../hardware.cjs');
const rock=require('../rock.cjs');
const masonry=require('../masonry.cjs');
const gold='c58532',basalt='252533',black='110f1d';

function star(x,y,r,color,depth=49) {
  const points=Array.from({length:10},(_,i)=>{
    const angle=i*Math.PI/5+0.025*Math.sin(i*3.1),a=i%2?0.49:1;
    return [x+r*a*Math.sin(angle),y-r*a*Math.cos(angle)];
  });
  return facets(points,points.map(([a,b])=>[x+0.65*(a-x),y+0.65*(b-y)]),color,depth);
}
function jewel(x,y,r,color,phase=0.1) {
  const shape=regular(x,y,r,6,phase),inside=regular(x-r*0.08,y-r*0.14,r*0.56,6,phase*1.6);
  return facets(shape,inside,color,65,shade(color,18))+
    polygon([shape[5],shape[0],inside[0],inside[5],inside[4]],'fff7e4',0.7);
}
function stone(polished=false) {
  const body=rock({seed:112,count:12,color:polished?'2b2b38':'242430',depth:polished?10:16,variation:9,
    openPlanes:false,bevel:0.28,gap:0.054,stretch:1.21});
  return body+(polished?trim({color:'2b2b38',width:5,depth:10,chipping:0.56}):'');
}
function goldSeams() {
  const ground=stone();
  const bands=rock({seed:112,count:12,color:gold,depth:31,variation:9,openPlanes:false,
    bevel:0.28,gap:0.054,stretch:1.21});
  const mask='M15 2L22 36L35 43L52 71L84 69L113 58L96 68L76 80L57 77L68 109L61 121L59 101L43 77'+
    'L16 73L40 68L27 48L15 43L8 16ZM72 15L82 32L104 38L79 39Z';
  return ground+compose({body:bands,mask});
}
function brick(cracked,tiled) {
  const course=masonry({color:'2b2b38',mortar:black,depth:15,cracks:cracked?1:0,joint:4,edge:5,
    stagger:tiled?0:0.5,rows:2,columns:tiled?2:1,variation:5,seed:24,bounded:true});
  return course+compose({body:stone(),opacity:0.37});
}
function frame(x,y,w,h,color,lip=6,depth=32) {
  const north=shade(color,depth),south=shade(color,-depth);
  const west=shade(color,0.58*depth),east=shade(color,-0.64*depth);
  return move(x,y,polygon([[0,0],[w,0],[w-lip,lip],[lip,lip]],north)+
    polygon([[0,0],[lip,lip],[lip,h-lip],[0,h]],west)+
    polygon([[0,h],[lip,h-lip],[w-lip,h-lip],[w,h]],south)+
    polygon([[w,0],[w,h],[w-lip,h-lip],[w-lip,lip]],east)+
    polygon([[0,0],[w,0],[w-lip*0.3,lip*0.3],[lip*0.3,lip*0.3]],color,0.65));
}
function carved(type) {
  const arcane=type==='arcane'||type==='altar',metal=type!=='plain';
  let body=stone(true);
  body+=frame(7,7,114,114,'161627',7,-16);
  if(arcane)body+=frame(0,0,128,128,gold,8);
  if(type==='altar')return body;
  body+=frame(19,19,90,90,metal?gold:'191926',7,metal?36:-23);
  if(!arcane)return body;
  for(let i=0;i<4;i++)body+=turn(i*90,
    polygon([[1,16],[15,5],[48,35],[80,36],[113,7],[127,13],[95,38],[64,48],[47,47]],gold)+
    polygon([[10,9],[14,8],[48,35],[79,36],[51,40]],'ffcd6a'));
  return body+disk(64,64,28,'754326',8,-24)+disk(64,64,23,gold,8)+jewel(64,64,15,'8bb7d6');
}
function pillar(end=false) {
  let body=fill(basalt);
  for(let i=0;i<6;i++)body+=tube(i*24-7,0,22,128,'303744',18);
  if(end)for(const y of [0,112])body+=strapFace(0,y,128,16,gold,42);
  return body;
}
function capital() {
  return stone(true)+frame(8,8,112,112,gold,8)+frame(26,26,76,76,'45495a',8,-28)+
    disk(64,64,30,'1c1b2a',8)+spiral(64,64,28,28,2,5,gold);
}
function rune(bright) {
  const color=bright?'a3a8ca':'533f50';
  return rock({seed:37,count:9,color,depth:14,stretch:1.6})+
    move(2,4,spiral(62,65,46,48,1.8,5,shade(color,24)))+spiral(62,65,46,48,1.8,5,shade(color,-33));
}
// This common border drives both the cut stone and the separately lit mineral.
function vein(host,crystal,glow) {
  const deposits=[[33,33,20,0.29],[85,71,27,0.14],[40,95,15,-0.12],[82,23,6,0.3],[63,109,5,0.21]];
  const slashes=[
    [[15,74],[31,50],[38,54],[49,42],[45,56],[61,60],[47,70],[33,68],[26,78]],
    [[43,36],[66,10],[82,15],[75,23],[61,25],[54,40]],
    [[57,77],[82,53],[83,61],[103,45],[116,49],[94,70],[81,77],[83,88],[65,98],[72,85]],
    [[20,104],[35,85],[53,88],[62,103],[52,114],[45,99],[33,97],[26,111]],
    [[94,94],[108,87],[119,95],[108,101],[103,116]]];
  const shapes=crystal?deposits.map(([x,y,r,a])=>regular(x,y,r,6,a)):slashes;
  const mask=shapes.map(outline).join(' ');
  if(!glow) {
    let body=host;
    for(const shape of shapes)body+=move(2,4,polygon(shape,'120f27',0.78));
    return compose({body,mask,reverse:true});
  }
  let layer=fill('939de7');
  if(crystal)for(const [x,y,r,a] of deposits)layer+=jewel(x,y,r,'949ffb',a);
  else for(const [i,shape] of shapes.entries()){
    const center=shape.reduce(([x,y],[u,v])=>[x+u/shape.length,y+v/shape.length],[0,0]);
    const inner=shape.map(p=>p.map((x,j)=>center[j]+0.5*(x-center[j])));
    layer+=facets(shape,inner,'9399cc',53,i===2?'fffbff':'dadbf7');
  }
  return compose({body:layer,mask});
}
function ingot(color,gem=false) {
  const gleam=shade(color,44);
  let body=fill(shade(color,-55))+bevel(0,0,128,128,8,8,color,48)+
    bevel(11,11,106,106,5,5,shade(color,-19),-35)+bevel(16,16,96,96,3,6,color,26);
  body+=polygon([[19,71],[67,18],[94,18],[50,61],[57,58],[19,95]],gleam,0.68)+
    polygon([[46,110],[109,50],[109,69],[65,110]],gleam,0.43);
  if(gem)body+=polygon([[18,34],[52,18],[27,47]],'fffcee',0.66);
  return body;
}
function shard(color,tint) {
  return fill(color)+bevel(0,0,128,128,6,9,color,47)+
    polygon([[6,4],[45,12],[64,36],[87,17],[122,6],[99,44],[83,51],[72,64]],tint)+
    polygon([[122,122],[85,112],[61,85],[17,117],[36,70],[55,57]],shade(color,-40))+
    polygon([[6,14],[62,60],[39,80],[8,92]],shade(color,29))+
    polygon([[120,26],[68,62],[98,95],[112,113]],shade(color,-28))+
    jewel(65,60,20,tint);
}
function oreStar(i) {
  let body=rock({color:'656656',depth:22,count:10,stretch:1.25});
  for(const [x,y,r] of [[38,27,21],[92,45,11],[51,91,17],[95,101,12],[16,76,8]]) {
    const c=shade('9c9e87',12*i);
    body+=wrap(x,y,move(1,4,star(0,0,r+2,'49483f',14))+star(0,0,r,c,26),30);
  }
  return body;
}
module.exports={star,jewel,stone,goldSeams,brick,frame,carved,pillar,capital,rune,vein,ingot,shard,oreStar};
