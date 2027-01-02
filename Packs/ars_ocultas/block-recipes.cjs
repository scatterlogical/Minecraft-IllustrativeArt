'use strict';
module.exports=['top','side'].map(face=>({
  key:'block/altar_'+face,alpha:'opaque',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    const stone=ctx.use('altar')(k,{top:face==='top',stone:'352747',gem:'f1ca53'});
    const rail=k.r(3,0,10,0.86,'8b829b')+k.r(3,0.86,10,0.32,'514660');
    return k.atlas(stone+k.repeat(4,i=>k.spin(90*i,8,8,rail)));
  }
}));
