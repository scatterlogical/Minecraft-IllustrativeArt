'use strict';
// Local drawing helpers. The units of all hand-drawn components are eighths of a model pixel.
module.exports=ctx=>{
  const {use,sheet}=ctx;
  const core=use('core'),surface=use('surface'),hardware=use('hardware');
  const {polygon,move,group,shade}=core;
  const {regular}=surface;
  let viewport=0;
  function place(x,y,w,h,body) {
    const id='island'+viewport++;
    const clip='<defs><clipPath id="'+id+'"><rect width="128" height="128"/></clipPath></defs>';
    const shaped=clip+'<g clip-path="url(#'+id+')">'+body+'</g>';
    return move(x,y,group('scale('+w/128+' '+h/128+')',shaped));
  }
  function ink(d,color,width=2,opacity=1) {
    return '<path fill="none" stroke="#'+color+'" opacity="'+opacity+'" stroke-width="'+width+
      '" stroke-linejoin="bevel" d="'+d+'"/>';
  }
  function star(x,y,r,color) {
    return move(x,y,polygon([[-r,0],[-r*.18,-r*.18],[0,-r*1.2],[r*.17,-r*.19],[r,0],
      [r*.17,r*.17],[0,r*1.2],[-r*.19,r*.17]],color));
  }
  function jewel(x,y,r,color,n=5,phase=0,glint='fffde7') {
    const outer=regular(x,y,r,n,phase),inner=regular(x-r*.06,y-r*.09,r*.62,n,phase+.12);
    return core.facets(outer,inner,color,52,shade(color,16))+
      polygon([inner[0],inner.at(-1),[x-r*.25,y+r*.04],[x+r*.13,y-r*.48]],glint,.76);
  }
  function sequence(count,animation,draw,scale=1) {
    const {body,w,h}=sheet(Array.from({length:count},(_,i)=>[draw(i)]));
    return {body:group('scale('+scale+')',body),w:w*scale,h:h*scale,mcmeta:{animation}};
  }
  function atlas(width,body) {
    return {w:width*8,body};
  }
  return {...core,...hardware,...surface,place,ink,star,jewel,sequence,atlas,use};
};
