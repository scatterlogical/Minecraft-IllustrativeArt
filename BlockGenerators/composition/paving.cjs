'use strict';
// Each course is drawn at paving-stone scale. The model, where present, controls its outside boundary.
const {rectangle,polygon,move,shade,facets,random,wrap,turn}=require('../core.cjs');
const {regular,compose}=require('../surface.cjs');
const {outline}=require('../hardware.cjs');
const rock=require('../rock.cjs');
const masonry=require('../masonry.cjs');

function course(pattern,color,{moss=false,depth=27,seed=43}={}) {
  const roll=random(seed);
  let body=rectangle(0,0,128,128,shade(color,-40));
  const stone=(points,cx,cy,d=0.18)=>{
    const tone=shade(color,roll()*15-8);
    const face=points.map(([x,y])=>{
      const inset=d*(0.73+0.52*roll());
      return [x+(cx-x)*inset,y+(cy-y)*inset];
    });
    let result=facets(points,face,tone,depth);
    const [x,y]=face[0],[u,v]=face[1];
    if(roll()<0.7) {
      result+=polygon([[x,y-1],[u,v-1],[0.64*x+0.36*u,0.64*y+0.36*v+2],
        [0.8*x+0.2*u,0.8*y+0.2*v+4]],shade(tone,depth*0.73));
    }
    if(moss&&roll()>0.33) {
      result+=polygon([[x,y-1],[u,v],[0.57*x+0.43*u,0.6*y+0.4*v+3],
        [0.72*x+0.28*u,y+8],[0.8*x+0.2*u,y+2]],'506336');
    }
    return result;
  };
  function ashlar(x,y,w,h) {
    const r=Math.min(5,w*0.12,h*0.14);
    return move(x,y,stone([[r,0],[w-r,1],[w,r],[w-1,h-r],[w-r,h],[r,h-1],[0,h-r],[1,r]],w/2,h/2));
  }
  if(pattern==='running_bond') {
    return masonry({rows:4,columns:2,joint:2,edge:3.2,corner:3,weather:moss?0.92:0,color,
      mortar:shade(color,-44),depth,seed});
  }
  if(pattern==='flagstone') {
    const bonds=[[0,0,50,36],[50,0,78,36],[0,36,31,61],[31,36,62,22],
      [31,58,62,39],[93,36,35,61],[0,97,79,31],[79,97,49,31]];
    for(const tile of bonds)body+=ashlar(...tile);
  } else if(pattern==='windmill_weave') {
    for(let i=0;i<4;i++)body+=turn(90*i,ashlar(0,0,89,39));
    body+=ashlar(39,39,50,50);
  } else if(pattern==='crystal_floor') {
    for(const x of [32,96])for(const y of [32,96]) {
      body+=stone(regular(x,y,33,8,Math.PI/8),x,y);
    }
    for(const x of [0,64])for(const y of [0,64])body+=wrap(x,y,stone(regular(0,0,16,4),0,0),20);
  } else if(pattern==='basket_weave_paving'||pattern==='square_paving') {
    for(const x of [8,72])for(const y of [0,64]) {
      if(pattern==='square_paving')body+=ashlar(x,y,56,56);
      else if((x===8)===(y===0))body+=ashlar(x,y,56,24)+ashlar(x,y+32,56,24);
      else body+=ashlar(x,y,24,56)+ashlar(x+32,y,24,56);
    }
  } else if(pattern==='diamond_paving') {
    body+=stone([[60,5],[70,5],[123,59],[123,70],[70,123],[59,123],[5,70],[5,59]],64,64,0.135);
    body+=wrap(0,0,stone(regular(0,0,51,4),0,0,0.14),60);
    body+=compose({mask:outline(regular(64,64,48,4)),
      body:rock({color,depth:depth*0.64,seed,count:12,openPlanes:true})});
  } else if(pattern==='honeycomb_paving'||pattern==='clover_paving') {
    const clover=pattern==='clover_paving';
    for(const x of [32,96])for(const y of [32,96]) {
      const r=clover?34:37;
      const contour=regular(x,y,r,8,Math.PI/8);
      const inset=regular(x,y,r-5,8,Math.PI/8);
      const rim=regular(x,y,clover?22:19,8,Math.PI/8);
      body+=facets(contour,inset,color,depth)+facets(rim,regular(x,y,17,8,Math.PI/8),color,-depth);
      for(const i of [0,4]) {
        const [u,v]=inset[i],sign=i===0?1:-1;
        body+=polygon([[u,v],[u-9*sign,v],[u-5*sign,v+4*sign],[u+3*sign,v+2*sign]],
          shade(color,sign*depth*0.85));
      }
      if(moss)body+=polygon([[x-6,y-33],[x+12,y-32],[x+3,y-28],[x,y-23],[x-2,y-29]],'596635');
    }
  } else if(pattern==='dumble_paving') {
    for(let i=0;i<4;i++)for(const x of [8,72]) {
      const X=x+(i%2?32:0);
      const p=[[0,-8],[9,-8],[12,0],[44,0],[47,-8],[56,-8],[56,24],[47,24],[44,16],[12,16],[9,24],[0,24]];
      body+=wrap(X,32*i,stone(p,28,8,0.24),65);
    }
  } else throw Error('No paving course '+pattern);
  return body;
}
module.exports={course};
