'use strict';
const {group,move,shade,polygon}=require('../core.cjs');
const {sapling,leaf,fruit,branch}=require('../composition/grove.cjs');
const {pose}=require('./produce.cjs');
const {blade}=require('./sprig.cjs');
const {within}=require('./flux.cjs');

function pear(color) {
  return polygon([[-3,-38],[9,-38],[14,-13],[29,9],[25,26],[8,36],[-17,31],[-25,15],[-21,-6],
    [-8,-21]],shade(color,-40))+
    polygon([[-3,-36],[6,-32],[11,-12],[22,9],[14,23],[-11,28],[-22,13],[-18,-4],[-7,-18]],color)+
    polygon([[-17,6],[-9,-13],[1,-17],[-5,2],[-7,-1],[-14,13]],shade(color,44))+
    polygon([[-1,-35],[4,-44],[10,-45],[6,-35]],'684028');
}

function harvest(kind,color,stage) {
  let shape;
  switch(kind) {
    case 'pear':case 'avocado':shape=pear(color);break;
    case 'cherry':
      shape=branch(6,[[-21,3,1],[-17,-22,1],[0,-36,1],[21,-6,0.74]],4,'556427')+
        fruit(-20,10,color,22)+fruit(19,-2,shade(color,8),22)+leaf(-1,-32,'457921',-112,0.74);
      break;
    case 'lemon':case 'lime':
      shape=group('rotate(43) scale(0.91 1.25)',fruit(0,0,color,31)+
        polygon([[-6,-25],[4,-36],[7,-23]],color)+polygon([[-5,23],[1,35],[7,23]],shade(color,-23)));
      break;
    case 'peach':
      shape=fruit(0,0,color,36)+polygon([[9,-30],[-2,-10],[4,12],[1,22],[-8,-9]],shade(color,-28));
      break;
    case 'orange':case 'plum':
      shape=fruit(0,0,color,kind==='orange'?37:32)+blade(0,-24,73,0.62,0.78,'527a23');break;
    default:throw Error('No orchard fruit '+kind);
  }
  // Fruit leaves display V2..13 on several small vertical quads within the crown.
  return pose(63,61,3,[0.43,0.69,0.95][stage],shape);
}

function tree(kind,seed,color,green) {
  let trunk=sapling(seed,'694126',green,shade(green,22));
  for(const [x,y] of [[41,67],[86,42],[90,86]])trunk+=move(x-15,y-14,group('scale(0.23)',
    harvest(kind,color,2)));
  return trunk;
}

function bunch(x,y,hue) {
  let body=branch(92,[[0,-16,1.2],[4,-3,0.8],[0,11,0.26]],5,'694328');
  for(const [u,v] of [[-9,4],[8,3],[-6,15],[6,14],[1,24],[0,7]])body+=fruit(u,v,shade(hue,u),7);
  return move(x,y,body);
}

function vine(ripe,twin,seed) {
  let body='';
  for(const [x,s] of [[30,1],[92,-1]]) {
    body+=branch(seed+x,[[x,-6,1],[x,7,1],[x+s*16,36,0.8],[x-s*8,77,0.92],[x,117,1],[x,136,1]],12,'724925');
    for(const [u,y,side] of [[5,15,-1],[14,38,1],[6,58,-1],[-6,75,1],[-1,103,-1],[0,110,1]]) {
      const angle=side*s;
      body+=leaf(x+u*s,y,shade('326425',side*8),angle*(twin?84:69),0.9);
    }
    if(ripe)body+=bunch(x+8*s,32,'632973')+bunch(x-3*s,87,'592566');
  }
  return body;
}

function thistle(upper) {
  let body=branch(46,[[61,135,1],[61,120,1],[72,78,0.8],[54,40,1],[61,8,1],[61,-7,1]],8,'356041');
  if(!upper) {
    for(const [x,y,a] of [[64,112,57],[72,76,-79],[55,49,64],[59,20,-102]]) {
      body+=leaf(x,y,'37684b',a,1.25)+leaf(x,y,'437a48',a*0.73,1);
    }
    return body;
  }
  body=within(body,[[0,32,128,96]]);
  for(const [x,y,u,v] of [[69,85,27,70],[60,111,99,97],[54,51,62,30]]) {
    body+=branch(x,[[x,y,1],[u,v+21,0.77],[u,v,0.54]],6,'295936');
    for(let i=-3;i<=3;i++)body+=blade(u+i*2,v,i*12,0.54,0.78,shade('b54994',11*i));
    body+=leaf(u,v+19,'316743',-24,0.78)+leaf(u,v+20,'387043',28,0.76);
  }
  return body;
}
module.exports={harvest,tree,bunch,vine,thistle};
