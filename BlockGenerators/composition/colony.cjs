'use strict';
// Raised polyps with recessed throats. Wrap each group together, including the shadow.
const {shade,polygon,random,wrap}=require('../core.cjs');
const {regular,fill}=require('../surface.cjs');
function nodule(x,y,r,color,light,phase=0,eye=0.36) {
  const lip=(k,dy=0)=>regular(0,dy,r*k,6,phase).map(([u,v],i)=>[u*[1,.86,1,1.06,.93,1][i],v]);
  return wrap(x,y,polygon(lip(1.08,2),shade(color,-24),.69)+polygon(lip(1),color)+
    polygon(lip(.73,-.08*r),shade(color,10))+polygon(lip(eye),light)+
    polygon(lip(eye*.72,-1),shade(light,19),.71)+polygon([lip(1)[5],lip(.73)[0],lip(.73)[5]],shade(color,29),.64),
    r*1.4);
}
function colony({seed=23,base='08111e',rim='10313c',eye='16606a',power=1,flash='43f6df',rows=5}={}) {
  const roll=random(seed);
  let body=fill(base);
  for(let y=0;y<rows;y++)for(let x=0;x<rows;x++) {
    const pitch=128/rows;
    const u=(x+.25+(y%2)*.43+roll()*.3)*pitch%128,v=(y+.38+roll()*.36)*pitch;
    const r=pitch*(.39+.25*roll()),lit=roll()<.17;
    body+=nodule(u,v,r,shade(rim,15*roll()-11),lit?shade(flash,(power-1)*87):eye,roll(),lit?.27:.49);
  }
  return body;
}
module.exports={colony,nodule};
