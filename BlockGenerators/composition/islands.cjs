'use strict';
const {move,group,rectangle,shade,bevel,polygon}=require('../core.cjs');
const {compose}=require('../surface.cjs');

// Paint in local model coordinates. One image may be used on several identical faces.
// Coordinates are normalised to 128 for the entire unwrap, in min-x, min-y, width, height order.
function paint(layout,design) {
  const placements=new Map();
  for(const [index,[bone,faces]] of layout.entries())for(const [side,box] of Object.entries(faces)) {
    const [x,y,w,h]=box;
    if(w<=0||h<=0||x<0||x+w>128.0001||y<0||y+h>128.0001)throw Error('Bad island '+box);
    if(!placements.has(String(box)))placements.set(String(box),{bone,index,side,x,y,w,h});
  }
  const largeFirst=[...placements.values()].sort((a,b)=>b.w*b.h-a.w*a.h);
  return largeFirst.map(slot=>{
    const {x,y,w,h}=slot;
    const art=design(slot);
    if(!art)throw Error('Missing surface '+JSON.stringify(slot));
    return move(x,y,compose({body:group('scale('+w/128+' '+h/128+')',art),mask:'M0 0H'+w+'V'+h+'H0Z'}));
  }).join('');
}

function casting({w,h},color,depth=28) {
  const m=Math.min(w,h);
  const edge=m*0.12;
  const body=rectangle(0,0,w,h,shade(color,-depth*0.7))+
    bevel(0,0,w,h,edge,edge,color,depth)+polygon([[edge,edge],[w*0.68,edge*0.9],[w*0.36,h*0.37],
      [edge,h*0.49]],shade(color,depth*0.68))+
    polygon([[w-edge,h*0.38],[w-edge,h-edge],[w*0.27,h-edge],[w*0.59,h*0.79]],shade(color,-depth*0.47));
  return group('scale('+128/w+' '+128/h+')',body);
}
module.exports={paint,casting};
