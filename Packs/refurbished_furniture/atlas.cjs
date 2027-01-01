'use strict';
// Layout coordinates are model texture units. Each UV unit receives 8 or 4 output pixels.
// Only silhouette, apertures and layer opacity are controlled by clip paths.
module.exports=function kit(use,part,c,wood) {
  const {group,move,shade,rectangle:box,polygon:poly,bevel}=use('core');
  const {disk,bolt,tube}=use('hardware');
  const {eye,pane,repeat}=use('decor/instruments');
  const steel='9396a1',iron='52515b',black='27232a',cream='e7deca',brass='ba8c48';
  const path=([x,y,w,h])=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z';
  let index=0;
  function clip(body,areas,holes=[]) {
    const id='plane'+index++;
    const d=areas.map(path).join('')+holes.map(path).join('');
    return '<defs><clipPath id="'+id+'"><path clip-rule="evenodd" d="'+d+'"/></clipPath></defs>'+
      '<g clip-path="url(#'+id+')">'+body+'</g>';
  }
  function pack(width,height,body,areas=[[0,0,width,height]],holes=[],overlay='') {
    return {w:8*width,h:8*height,body:group('scale(8)',clip(body,areas,holes)+overlay)};
  }
  function paint(x,y,w,h,body) {
    return move(x,y,group('scale('+w/128+' '+h/128+')',clip(body,[[0,0,128,128]])));
  }
  function metal(x,y,w,h,color=steel,slope=23) {
    const edge=Math.min(.62,w*.18,h*.18);
    let body=pane(x,y,w,h,color,edge,slope);
    if(Math.min(w,h)>3)body+=poly([[x+edge,y+h*.62],[x+w*.62,y+edge],[x+w*.84,y+edge],
      [x+edge,y+h*.84]],'fff6ec',.105);
    return body;
  }
  function board(x,y,w,h,color=c,vertical=false,n=2,seed=5) {
    return paint(x,y,w,h,use('timber')({color,seed,angle:vertical?90:0,boards:n,grain:n>1?2:1,
      depth:n>1?15:11,groove:n>1?3:5,chipping:.79}));
  }
  function fabric(x,y,w,h,color=c) {
    return paint(x,y,w,h,use('textile')({color,fabric:'wool',depth:12}));
  }
  function sheet(x,y,w,h,color=c) {
    return wood?board(x,y,w,h,color):metal(x,y,w,h,color,16);
  }
  function vents(x,y,w,h,n,color=iron) {
    return repeat(n,i=>pane(x,y+i*h/n,w,h*.66/n,shade(color,-44),Math.min(h*.16/n,.28),-26));
  }
  function handle(x,y,w,h,color=steel) {
    const l=Math.min(w,h)*.26;
    return bevel(x,y+l,w,h,l,l,black)+bevel(x,y,w,h,l,l,color,43);
  }
  function ribs(x,y,w,h,n,color=steel) {
    return repeat(n,i=>tube(x+w*i/n,y,w/n,h,color,34));
  }
  function opaque(x,y,w,h,color,alpha) {
    return box(x,y,w,h,color,alpha/255);
  }
  function glass(x,y,w,h,color='fffdfa',back=false) {
    const s=back?-1:1;
    const face=poly([[w*.2,h*.6],[w*.43,h*.19],[w*.53,h*.2],[w*.25,h*.68]],color)+
      poly([[w*.56,h*.63],[w*.69,h*.39],[w*.76,h*.4],[w*.59,h*.72]],color);
    return group('translate('+(x+(back?w:0))+' '+y+') scale('+s+' 1)',face);
  }
  return {use,part,c,wood,steel,iron,black,cream,brass,clip,pack,paint,move,group,shade,box,poly,bevel,
    disk,bolt,tube,eye,pane,repeat,metal,board,fabric,sheet,vents,handle,ribs,opaque,glass};
};
