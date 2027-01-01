'use strict';
const {polygon,shade,rectangle,move,group,random}=require('../core.cjs');
const {compose}=require('../surface.cjs');

// A UV can be shared across ages. Only divide the skin when two regions are actually disjoint.
function areas(parts) {
  const patches=[];
  for(const [name,rects]of Object.entries(parts))for(const box of rects) {
    let [x,y,u,v]=box;
    if(u<=x||v<=y)continue;
    for(let i=patches.length-1;i>=0;i--) {
      const [a,b,c,d]=patches[i].box;
      if(x>=c||u<=a||y>=d||v<=b)continue;
      x=Math.min(x,a);
      y=Math.min(y,b);
      u=Math.max(u,c);
      v=Math.max(v,d);
      patches.splice(i,1);
    }
    patches.push({name,box:[x,y,u,v]});
  }
  return patches;
}

function husk(w,h,color,kind,seed) {
  let body=rectangle(0,0,w,h,color);
  const roll=random(seed);
  const ribs=kind==='stem'?2:kind==='petal'?3:kind==='bunch'?4:5;
  const pitch=w/ribs;
  for(let i=0;i<ribs;i++) {
    const c=shade(color,roll()*20-10),x=pitch*i;
    const lean=(roll()-0.5)*pitch*0.68;
    body+=polygon([[x,0],[x+pitch*0.91,0],[x+pitch+lean,h*0.46],[x+pitch*0.69,h],[x+pitch*0.2,h],
      [x+lean,h*0.47]],shade(c,i===1?27:9));
    body+=polygon([[x+pitch*0.81,h*0.21],[x+pitch+lean,h*0.46],[x+pitch*0.69,h],[x+pitch*0.51,h],
      [x+pitch*0.77+lean,h*0.55]],shade(c,-20));
  }
  if(kind==='bunch') {
    for(let j=0;j<3;j++)for(let i=0;i<3;i++) {
      const x=i*w/3,y=h*(j+0.15)/3;
      body+=move(x,y,group('scale('+w/30+' '+h/30+')',
        polygon([[1,0],[9,1],[7,9],[3,10],[0,6]],shade(color,-22))+
        polygon([[1,0],[7,1],[6,7],[3,8],[0,5]],shade(color,22))+
        polygon([[1,1],[3,1],[2,5]],shade(color,54))));
    }
  }
  if(kind==='rind') {
    for(let i=0;i<Math.floor(w*h/160);i++) {
      const x=roll()*w,y=roll()*h;
      body+=move(x,y,polygon([[-4,0],[1,-3],[4,1],[0,5]],shade(color,-24))+
        polygon([[-4,0],[1,-3],[1,1],[0,3]],shade(color,19)));
    }
  }
  return compose({body,mask:'M0 0H'+w+'V'+h+'H0Z'});
}
function atlas(parts,style,color,seed) {
  let body=rectangle(0,0,128,128,color);
  for(const {name,box}of areas(parts)) {
    const [x,y,u,v]=box;
    const stem=/stem|stalk/i.test(name)||(name==='?'&&x>=14);
    const petal=/petal|flower/i.test(name);
    const tone=stem?'788742':petal?'f7ca97':color;
    const kind=stem?'stem':petal?'petal':style;
    body+=move(x*8,y*8,husk((u-x)*8,(v-y)*8,tone,kind,seed+x+16*y));
  }
  return body;
}
module.exports={atlas};
