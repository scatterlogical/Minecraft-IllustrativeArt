'use strict';
const {bevel,polygon,rectangle,turn,shade}=require('../core.cjs');

// A symmetric cable profile maintains the section on every side, including reflected quads.
// The bend follows concentric chamfers, with no central fitting.
function conductor(color,line,ports) {
  if(!/^(|w|nw|we|nws|nwse)$/.test(ports))throw Error(ports);
  const bedding=shade(color,-31),insulation=shade(color,-13),core=shade(line,-62);
  const layers=[[34,insulation],[26,bedding],[16,core],[12,line],[6,shade(line,28)]];
  let body=rectangle(0,0,128,128,color);
  const angle={n:0,e:90,s:180,w:-90};
  for(const [r,tone]of layers) {
    if(ports==='nw') {
      const lo=64-r,hi=64+r,a=lo*0.365,b=hi*0.365;
      body+=polygon([[0,lo],[lo-a,lo],[lo,lo-a],[lo,0],[hi,0],[hi,hi-b],[hi-b,hi],[0,hi]],tone);
    }else if(ports==='we') {
      body+=rectangle(0,64-r,128,2*r,tone);
    }else {
      const cut=Math.min(r*0.54,11);
      body+=bevel(64-r,64-r,2*r,2*r,cut,1,tone,0);
      for(const side of ports)body+=turn(angle[side],rectangle(64-r,0,2*r,64,tone));
    }
  }
  return body;
}
module.exports=conductor;
