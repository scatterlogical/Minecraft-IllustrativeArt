'use strict';
const {shade,polygon,rectangle,move,group,bevel}=require('../core.cjs');
const timber=require('../timber.cjs');
const {bolt}=require('../hardware.cjs');

// Workshop assembly coordinates are local. Keep the original rectangular footprint for each part.
function plate(m,x,y,w,h,t=4,reverse=false) {
  const edge=Math.max(0,Math.min(t,w/4,h/4));
  const color=m[reverse?2:3];
  if(!edge) return rectangle(x,y,w,h,color);
  const lip=edge*0.69;
  const chamfer=bevel(x,y,w,h,edge,lip,color,reverse?-38:35);
  if(w<30||h<15) return chamfer;
  return chamfer+polygon([[x+edge,y+lip],[x+w*0.57,y+lip],[x+w*0.42,y+lip*1.36],
    [x+w*0.34,y+lip*2],[x+w*0.32,y+lip*1.2]],shade(color,reverse?-22:21));
}
function board(m,x,y,w,h,i=0) {
  const grain=timber({color:m[3],seed:37+17*i,boards:1,depth:19,groove:7,grain:2,knot:i%5===1});
  return move(x,y,group('scale('+w/128+' '+h/128+')',grain));
}
const pin=(x,y,size=1)=>bolt(x,y,size*6,'c18f56');
module.exports={plate,board,pin};
