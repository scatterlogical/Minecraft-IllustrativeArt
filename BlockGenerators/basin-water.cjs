'use strict';
// Coloured water for fixed, untinted model faces in sinks and gutter channels.
module.exports=function water(ctx,stillFrame=false) {
  const k=ctx.use('seasonal')(ctx);
  const draw=i=>k.tile('fluid',{
    seed:37,color:'3559d7',glow:'8cbff8',depth:13,bands:5,bend:0.89,bubbles:0,opacity:179/255,phase:i/32
  });
  return stillFrame?k.atlas(draw(0)):k.animate(32,{frametime:2},draw);
};
