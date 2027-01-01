'use strict';

module.exports=function parts(ctx) {
  const {use,sheet}=ctx;
  const core=use('core');
  const {group,move,rectangle,shade,polygon,facets,bevel}=core;
  const {compose,regular,trim}=use('surface');
  const {disk,bolt,tube,strap}=use('hardware');
  const {clip,fit}=use('legacy/rolling-stock').compose();
  const {carving,carved,lit}=use('ribbon');
  const ribbon=carving(32,0.63).ribbon;
  const path=(points,color,alpha)=>polygon(points,color,alpha);
  const fill=(color,alpha)=>rectangle(0,0,128,128,color,alpha);
  const opacity=(a,body)=>compose({opacity:a,body});
  const rotate=(a,x,y,body)=>group('rotate('+a+' '+x+' '+y+')',body);
  const edge=(color,width=6,depth=22)=>trim({color,width,depth,chipping:0.96});
  const mask=(outline,body,reverse=false)=>compose({mask:outline,body,reverse});
  const stroke=(points,width,color,alpha=1)=>{
    const d=points.map(pair=>pair.slice(0,2).join(' ')).join('L');
    return '<path d="M'+d+'" stroke-width="'+width+'" stroke="#'+color+'" stroke-linejoin="bevel" fill="none" '+
      'opacity="'+alpha+'"/>';
  };
  const jewel=(x,y,r,color,n=5,phase=0.32)=>{
    const outer=regular(x,y,r,n,phase);
    const inner=regular(x-r*0.11,y-r*0.18,r*0.64,n,phase+0.05);
    return polygon(regular(x,y+1.4,r*1.1,n,phase),shade(color,-91))+
      facets(outer,inner,color,51,shade(color,10))+
      polygon([[x-r*0.54,y-r*0.17],[x-r*0.13,y-r*0.66],[x+r*0.36,y-r*0.56],[x-r*0.19,y-r*0.11]],
        'fff9e2',0.58);
  };
  const cut=(points,width,color,depth=27,settings={})=>carved(ribbon(points,width,settings),color,depth);
  const inset=(x,y,w,h,color,lip=5,d=23)=>bevel(x,y,w,h,lip,lip,shade(color,-14),-d)+
    bevel(x+lip,y+lip,w-2*lip,h-2*lip,lip*0.68,lip*0.82,color,d);
  const animated=(count,draw,animation={})=>({
    ...sheet(Array.from({length:count},(_,i)=>[draw(i,i*2*Math.PI/count)])),mcmeta:{animation}
  });
  return {...ctx,...core,trim,regular,edge,path,fill,opacity,rotate,mask,stroke,jewel,disk,bolt,tube,strap,
    clip,fit,carving,ribbon,carved,lit,cut,inset,animated};
};
