'use strict';
const metals={
  leadstone:'586783',hardened:'919899',redstone:'287973',signalum:'dc531a',
  resonant:'c7ad47',advanced:'3854c6',ultimate:'8e43cd'
};
function cells(k,color) {
  const {r,panel,repeat,gleam,p,shade}=k;
  return r(0,0,16,16,shade(color,-47))+panel(0,0,16,16,color,0.43)+
    panel(0.85,0.85,14.3,14.3,'0a0e25',0.23)+repeat(9,i=>{
      const x=1.16+4.62*(i%3),y=1.16+4.62*Math.floor(i/3);
      return panel(x,y,4.39,4.39,'1b2051',0.2,18)+r(x+0.21,y+2.07,3.96,0.19,'383c6c');
    })+gleam(1.3,1.24,9.3,9.3,0.11)+p([[3,14.33],[14.37,3],[14.37,4.18],[4.75,14.33]],'949fec',0.14);
}
function mount(k,c) {
  const {panel,move,r,bolt,spin,repeat,shade,gleam}=k;
  const chassis=r(0,0,16,16,shade(c,-53))+panel(0,0,16,16,c,0.49)+gleam(1,1,10,10,0.09)+
    repeat(4,i=>spin(90*i,8,8,bolt(1.51,1.51,0.59,'adb3bb')));
  const socket=repeat(4,i=>spin(90*i,8,8,panel(5.56,5.56,1.85,1.85,'343043',0.24)));
  return chassis+socket+panel(6.57,6.57,2.86,2.86,'454353',0.28)+
    move(16,0,chassis+panel(4,4,8,8,shade(c,-32),0.5)+bolt(8,8,2.5,'be8847'))+
    move(32,0,cells(k,c))+r(0.5,16.5,16,1,c)+r(0.5,16.5,16,0.3,shade(c,38))+
    r(0.5,18,16,3,shade(c,-35))+panel(0.5,18,16,3,c,0.47)+
    repeat(2,i=>bolt(1.75+i*13.5,19.5,0.5,'bec4ca'))+
    repeat(2,i=>move(19.5+i*3,16.5,r(0,0,2,8,'363542')+r(0.2,0,1.43,8,i?c:'85868b')+
      r(0.36,0,0.29,8,i?shade(c,38):'c7c7c8')+r(0,6.8,2,0.42,'504f5a')));
}
module.exports=Object.entries(metals).flatMap(([tier,c])=>[false,true].map(particle=>({
  key:'block/'+(particle?'particle_':'')+tier,alpha:particle?'opaque':'cutout',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(k.scale(2,2,particle?cells(k,c):mount(k,c)),particle?32:128);
  }
})));
