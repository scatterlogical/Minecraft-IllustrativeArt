'use strict';
const {rectangle,group,move}=require('../core.cjs');
module.exports=function project(art,[columns,rows,fit,rects],color) {
  const {w,h}=art;
  const side=art.mcmeta?.animation?w:h;
  const scaleX=w/columns,scaleY=side/rows;
  let d='',mask='',body='';
  for(let i=0;i<rects.length;i+=4) {
    const [x,y,width,height]=rects.slice(i,i+4);
    d+='M'+x+' '+y+'h'+width+'v'+height+'h-'+width+'Z';
  }
  // Keep a strip's frame offsets relative to the model island, even when that island is off-centre.
  for(let y=0;y<h;y+=side) {
    mask+='<path transform="translate(0 '+y+') scale('+scaleX+' '+scaleY+')" d="'+d+'"/>';
    if(fit) {
      const [left,top,right,bottom]=fit;
      const scale='scale('+(right-left)/columns+' '+(bottom-top)/rows+')';
      const target='<use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#legacyDrawing"/>';
      const frame='<g clip-path="url(#legacyCell)">'+move(0,-y,target)+'</g>';
      body+=move(left*scaleX,y+top*scaleY,group(scale,frame));
    }
  }
  const defs='<defs><clipPath id="legacyUV">'+mask+'</clipPath>'+
    (fit?'<clipPath id="legacyCell"><path d="M0 0H'+w+'V'+side+'H0Z"/></clipPath>'+
      '<g id="legacyDrawing">'+art.body+'</g>':'')+'</defs>';
  return {...art,body:defs+'<g clip-path="url(#legacyUV)">'+rectangle(0,0,w,h,color)+(fit?body:art.body)+'</g>'};
};
