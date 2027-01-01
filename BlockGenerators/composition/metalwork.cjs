'use strict';
const {rectangle,polygon,bevel,move,group,shade}=require('../core.cjs');
const {bolt,strap,tube}=require('../hardware.cjs');
const {compose,fill}=require('../surface.cjs');
const {slots}=require('./workcase.cjs');

// Keep the hammered planes and chips at fixed positions as the patina spreads.
const oxidation={
  unaffected:['db7548','db7548',0],
  exposed:['b67256','71874c',0.56],
  weathered:['59804a','398862',0.74],
  oxidized:['40835f','478266',0.38]
};
function hammered(stage) {
  const [c,stain,amount]=oxidation[stage];
  let body=fill(c);
  if(amount) {
    const spots=[[12,14,32],[104,19,28],[27,93,27],[93,82,17],[112,116,25],[60,48,16],[70,113,9]];
    for(const [i,[x,y,r]]of spots.entries()) {
      const width=r*(0.5+amount);
      body+=move(x,y,group('scale('+width/20+') rotate('+(36*i)+')',
        polygon([[-19,-9],[2,-20],[18,-11],[11,-4],[21,9],[9,17],[-9,10],[-13,22],[-16,8]],
          shade(stain,i%2?5:-9),amount)+polygon([[9,18],[16,12],[22,22],[14,24]],stain,0.53)));
    }
  }
  return body+polygon([[0,66],[66,0],[90,0],[0,90]],'fff8c5',0.11)+
    polygon([[8,128],[128,8],[128,21],[21,128]],'fff2e1',0.065)+
    polygon([[0,96],[96,0],[108,0],[0,108]],'281724',0.07);
}

function anvil(stage,damage) {
  const c=oxidation[stage][0];
  const surface=bevel(24,0,80,128,0,6,c,30)+
    compose({body:hammered(stage),mask:'M30 6H98V122H30Z'});
  const chip=(x,y,r,angle)=>move(x,y,group('scale('+r+') rotate('+angle+')',
    polygon([[-15,-6],[3,-15],[17,-2],[10,12],[-8,14]],shade(c,32))+
    polygon([[-15,-6],[3,-15],[17,-2],[8,9],[-9,10]],shade(c,-61))+
    polygon([[-15,-6],[3,-15],[0,-6],[-9,10]],shade(c,-82))));
  const pits=chip(53,42,1.21,-7)+chip(71,74,1.52,38)+chip(64,57,0.8,43)+chip(45,76,0.44,13);
  const broken=chip(75,22,0.6,8)+chip(41,100,0.74,29)+chip(88,94,0.63,7)+chip(56,92,0.45,-28);
  return surface+(damage?pits:'')+(damage===2?broken:'');
}

// The two crossed strips of the chain are three model units each. Alternate full and edge-on links.
function link(x,y,w,h,c) {
  const inner='M'+(x+6)+' '+(y+6)+'h'+(w-12)+'v'+(h-12)+'h-'+(w-12)+'Z';
  return compose({body:bevel(x,y,w,h,7,3,c,38),mask:inner,reverse:true});
}
function crossedLinks(c) {
  return link(0,6,24,27,c)+link(0,47,24,33,c)+link(0,95,24,24,c)+
    tube(9,30,6,21,c,32)+tube(9,75,6,24,c,32)+
    link(24,-13,24,29,c)+link(24,25,24,30,c)+link(24,73,24,31,c)+link(24,113,24,28,c)+
    tube(33,13,6,15,c,34)+tube(33,51,6,27,c,34)+tube(33,100,6,16,c,34);
}

function track(c,curve) {
  const tie=strap(7,-8,114,16,'795031',25);
  if(!curve)return slots(4,i=>move(0,16+i*32,tie))+tube(16,0,16,128,c,34)+tube(96,0,16,128,c,34)+
    slots(4,i=>bolt(12,16+i*32,4,'4c3933')+bolt(116,16+i*32,4,'4c3933'));
  // Concentric rails are centred on the SE corner. At each boundary they meet the straight at 24 and 104.
  // Taper the inner ends so a sleeper never crosses a tile edge at the small radius.
  const tapered=compose({body:tie,mask:'M0 -10H65L116 -1V1L65 10H0Z'});
  const sleeper=move(128,128,group('rotate(18)',move(-128,0,tapered))+
    group('rotate(45)',move(-128,0,tapered))+group('rotate(72)',move(-128,0,tapered)));
  const arc=r=>Array.from({length:25},(_,j)=>{
    const a=Math.PI*j/48;
    return [128-r*Math.cos(a),128-r*Math.sin(a)];
  });
  const band=(u,v,tone)=>polygon(arc(u).concat(arc(v).reverse()),tone);
  return sleeper+[24,104].map(r=>band(r-8,r+8,shade(c,-31))+band(r-5,r+8,c)+
    band(r+1,r+5,shade(c,30))+band(r+6,r+8,shade(c,-16))).join('');
}

function lantern(c,soul,index) {
  const accent=shade(soul?'4fdff2':'ffae35',[0,27,-12][index]);
  const glass=rectangle(0,16,48,56,accent)+
    polygon([[2,43],[13,26],[23,26],[6,53]],'fffbe8',0.49)+
    polygon([[7,60],[21,35-index*4],[26,44],[36,30],[43,60]],'ffffdf',0.86);
  const braces=[-1,1].map(sign=>move(24,44,group('rotate('+(sign*33)+')',strap(-34,-3,68,6,c,24)))).join('');
  const body=glass+braces+strap(-4,16,56,7,c,30)+strap(-4,64,56,8,c,25);
  const bail=link(88,8,24,32,c)+link(88,48,24,27,c)+link(88,72,24,24,c);
  const cap=bevel(96,96,32,32,0,5,c,30);
  return compose({body,mask:'M0 16H48V72H0Z'})+bevel(8,0,32,16,0,4,c,28)+
    bevel(0,72,48,48,0,6,c,27)+bevel(7,79,34,34,6,6,accent,-23)+
    bevel(14,86,20,20,4,3,shade(accent,31),27)+bail+cap;
}
module.exports={oxidation,hammered,anvil,crossedLinks,track,lantern};
