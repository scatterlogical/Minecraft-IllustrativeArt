'use strict';

// The saved UV rectangles carry pigment and coverage. Draw the material independently on each island.
const {rectangle,group,bevel,shade,polygon}=require('../core.cjs');
const {fit}=require('./components.cjs');
const timber=require('../timber.cjs');
const {pigment}=require('../../Workshop/details/materials.cjs');
const table=require('../../Workshop/alignment/tables.cjs');

function island(kind,x,y,w,h,color) {
  const min=Math.min(w,h);
  if(min<3) return rectangle(x,y,w,h,color);
  if(kind==='join') {
    const grain=timber({color,boards:h>10?3:1,grain:2,groove:4,seed:Math.round(x+y+18),depth:16});
    return fit(x,y,w,h,'<svg width="128" height="128" overflow="hidden">'+grain+'</svg>');
  }
  const edge=Math.min(1.2,min*0.13);
  const light=kind==='pane'?'def4fa':shade(color,44);
  return rectangle(x,y,w,h,color)+bevel(x,y,w,h,0,edge,color,26)+
    polygon([[x+edge,y+h*0.52],[x+w*0.38,y+edge],[x+w*0.62,y+edge],[x+edge,y+h*0.82]],
      light,kind==='pane'?0.32:0.16);
}

module.exports=recipe=>{
  const {grid:[width,height,columns,rows],kind,poses}=recipe;
  if(columns!==1||rows!==1||poses.length!==1) throw Error('Animated island requires a frame table');
  const scale=2*Math.max(1,Math.floor(64/Math.max(width,height)));
  let body='';
  for(const [id,alpha,boxes] of table[poses[0]]) {
    const color=pigment(id).slice(1);
    let surface='';
    for(let i=0;i<boxes.length;i+=4) surface+=island(kind,...boxes.slice(i,i+4),color);
    body+='<g opacity="'+alpha/100+'">'+surface+'</g>';
  }
  return {body:group('scale('+scale+')',body),w:width*scale,h:height*scale};
};
