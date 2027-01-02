'use strict';
const copper='cd7856';
function metal(k,x,y,w,h,c=copper,lip=0.36) {
  return k.r(x,y,w,h,k.shade(c,-52))+k.panel(x,y,w,h,c,lip)+k.gleam(x+w*0.31,y,w*0.34,h,0.11);
}
function outlet(k,x,y) {
  return k.disk(x,y,1.76,'843526',8)+k.disk(x,y,1.28,'45222b',8)+k.disk(x,y,0.86,'180f1e',6);
}
const faces={
  floor_sprinkler:k=>metal(k,0,4,4,12)+k.repeat(3,i=>metal(k,0,4+4*i,4,0.82,'8f4838',0.13))+
    metal(k,4,0,4,14)+metal(k,8,0,4,14,'b35e40')+metal(k,12,0,4,5)+metal(k,12,9,4,5)+
    outlet(k,6,7)+metal(k,8,5,4,4)+k.bolt(10,7,1.47,'ee9a66'),
  sprinkler_side:k=>metal(k,2,0,12,6)+k.repeat(2,i=>k.bolt(4.84+6.32*i,3,0.74,'bb6442')),
  sprinkler_grid:k=>k.repeat(2,i=>metal(k,6+3*i,4,1,8,'535054',0.17))+
    k.repeat(2,i=>metal(k,4,6+3*i,8,1,'474549',0.16)),
  sprinkler_top:k=>metal(k,2,2,12,12,'a8563b',0.64)+k.panel(3,3,10,10,'6e3329',0.6)+
    k.disk(8,8,4.51,'391720',8,47,0.6)+k.disk(8,8,3.36,'271222',8),
  sprinkler_bottom:k=>k.repeat(4,i=>k.spin(90*i,8,8,metal(k,2,2,10,2)+k.bolt(3,3,0.67,'e39664'))),
  slicer_head:k=>metal(k,0,0,12,12,'9e9fa5')+metal(k,2,2,8,8,'c5c6c9')+
    k.repeat(4,i=>k.spin(90*i,6,6,k.bolt(1.13,1.13,0.58,'c1bdba')))+
    metal(k,0,12,12,2,'98999c')+metal(k,0,14,12,1,'d2d1cd',0.18)
};
module.exports=Object.entries(faces).map(([name,draw])=>({
  key:'block/'+name,alpha:'cutout',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(draw(k));
  }
}));
for(const flow of [false,true])module.exports.push({
  key:'block/fluid/fertilizer_'+(flow?'flowing':'still'),alpha:'translucent',composition:true,
  draw({sheet,use}) {
    const fluid=use('fluid');
    const rows=Array.from({length:32},(_,i)=>{
      const cell=fluid({color:flow?'249344':'229548',glow:'5ac865',depth:17,bubbles:0,bands:4,
        bend:0.59,phase:i/32,flow,opacity:180/255});
      return flow?[[cell,cell],[cell,cell]]:[[cell]];
    });
    return {...sheet(rows.flat()),mcmeta:{animation:flow?{}:{frametime:1}}};
  }
});
