'use strict';
// Fullbright vertex tint supplies colour. Keep the four-of-eighty border neutral and uniformly opaque.
module.exports=[{
  key:'block/cube_overlay',alpha:'cutout',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(k.r(0,0,80,4,'ffffff')+k.r(0,76,80,4,'ffffff')+
      k.r(0,4,4,72,'ffffff')+k.r(76,4,4,72,'ffffff'),80);
  }
}];
