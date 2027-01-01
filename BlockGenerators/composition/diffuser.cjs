'use strict';

const {rectangle,polygon,shade,bevel,group}=require('../core.cjs');
const {regular}=require('../surface.cjs');

function lens(x,y,w,h,color,lit=true) {
  const points=regular(64,64,46,5,0.18);
  const glint=shade(color,lit?46:19);
  const ink=shade(color,lit?-32:-11);
  const glass=bevel(0,0,128,128,17,7,color,lit?23:11)+
    polygon([[8,20],[21,7],[105,7],[84,18],[45,27],[10,65]],glint,0.49)+
    polygon([[112,47],[121,36],[121,107],[108,121],[45,121],[84,109],[105,90]],ink,0.31)+
    polygon(points,ink,0.16)+polygon(regular(63,65,41,5,0.18),color)+
    polygon([[28,46],[71,24],[100,55],[69,44]],glint,0.22);
  return group('translate('+x+' '+y+') scale('+w/128+' '+h/128+')',glass);
}

// CTM type "ctm" chooses a quadrant from one of these four tile contexts.
// Edge rails must meet even where different contexts touch. Keep the interior clear at the cuts.
function pane(color,kind,edges='xy') {
  const frame=kind==='back'?'38373e':'37353d';
  const width=kind==='panel'?6:9;
  let body=rectangle(0,0,128,128,color);
  if(edges.includes('x'))for(const x of [0,128-width]) {
    body+=rectangle(x,0,width,128,frame)+rectangle(x+1,0,2,128,'67656a');
  }
  if(edges.includes('y'))for(const y of [0,128-width]) {
    body+=rectangle(0,y,128,width,frame)+rectangle(0,y+1,128,2,'67656a');
  }
  if(edges==='xy'||edges==='corner')for(const x of [0,128])for(const y of [0,128]) {
    const dx=x?-1:1,dy=y?-1:1;
    const point=(a,b)=>[x+a*dx*width,y+b*dy*width];
    body+=polygon([point(0,0),point(1,0),point(1,1),point(0,1)],frame);
    if(edges==='xy'&&kind==='slab') {
      body+=polygon([point(1,1),point(3.1,1),point(2,1.55),point(1,3.1)],shade(color,-31));
    }
  }
  const light=shade(color,21),shadow=shade(color,-17);
  body+=polygon([[16,43],[47,18],[89,18],[70,23],[41,27]],light,0.6)+
    polygon([[112,82],[86,111],[53,111],[78,103]],shadow,0.45)+
    polygon(regular(64,64,36,5,-0.23),shadow,0.17)+
    polygon(regular(64,65,32,5,-0.23),color);
  return body;
}
module.exports={lens,pane};
