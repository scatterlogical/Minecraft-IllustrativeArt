'use strict';
module.exports=[{
  key:'block/wooden_zipline_hook',alpha:'cutout',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    const face=k.place(0,0,6,6,k.tile('timber',{angle:90,bark:true,boards:4,color:'967344',grain:2,depth:14}));
    const foot=k.place(0,8,6,6,k.tile('timber',{color:'9e7c49',turns:2.6,endgrain:true}));
    const band=k.r(0,0,6,1,'584d4a')+k.panel(0,0,6,1,'a5a09a',0.19)+k.bolt(1.1,0.52,0.37,'777275');
    const iron=k.r(1,6,4,2,'605b59')+k.panel(1,6,4,2,'a5a19b',0.32)+k.gleam(1.53,6.31,2.53,1.4);
    return k.atlas(k.crop(face,[0,0,6,6])+band+iron+k.crop(foot,[0,8,6,6])+
      k.r(6,8,6,6,'514c4a')+k.panel(6,8,6,6,'a7a49e',0.56)+k.bolt(9,11,1.8,'767574'));
  }
}];
