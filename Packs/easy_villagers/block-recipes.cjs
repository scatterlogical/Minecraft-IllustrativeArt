'use strict';
// Each post and rail exposes four different one-unit cuts of this strip.
module.exports=[{
  key:'block/farm',alpha:'opaque',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx),{p,r,repeat,move,shade}=k;
    const base=['97c3cc','b3d6d9','799da9','8cb5c1','98c5ce','badddf','7fa4b2','668596'];
    return k.atlas(repeat(16,i=>move(i,0,
      r(0,0,1,16,base[i%8])+r(0,0,0.18,16,shade(base[i%8],29))+r(0.82,0,0.18,16,shade(base[i%8],-30))+
      p([[0,5.3],[1,4.2],[1,6],[0,7.1]],'ebffff',0.55)+p([[0,7.6],[1,6.5],[1,6.89],[0,8]],'ffffff',0.5)+
      repeat(2,j=>move(0,1.14+j*12.91,r(0,0,1,0.73,'607987')+r(0.13,0.09,0.68,0.4,'e2f4f3'))))));
  }
}];
