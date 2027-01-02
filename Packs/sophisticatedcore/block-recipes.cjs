'use strict';
module.exports=[false,true].map(flow=>({
  key:'block/xp_'+(flow?'flowing':'still'),alpha:'opaque',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.animate(32,{frametime:3},frame=>k.tile('fluid',{
      color:'88ee19',glow:'e4ff43',flow,depth:27,seed:179,phase:frame/32,
      bands:flow?4:6,bubbles:flow?7:0,bend:0.77
    }));
  }
}));
