'use strict';
function record(k,blue) {
  const {disk,p,pen,gleam}=k;
  const vinyl=blue?'282738':'733f1a',band=blue?'416eac':'ad7532';
  return disk(8,8,5.97,blue?'233362':'4e290f',18)+disk(8,7.84,5.63,band,18)+disk(8,8,4.99,vinyl,21)+
    pen('M4 9.8A4.46 4.46 0 0 1 11 4.7M10 11.46A4 4 0 0 0 12 8','fff5cf',0.13,0.21)+
    pen('M4.4 7.1A3.72 3.72 0 0 1 7 4.4M7 12.31A4.4 4.4 0 0 0 11 11.26','100f18',0.19,0.48)+
    disk(8,8,2.47,'211720',13)+disk(8,7.91,2.21,blue?'cfefee':'442215',13)+
    p([[5.9,7.4],[6.74,6.14],[8.34,5.79],[9.74,6.54],[6.1,8.91]],blue?'fafafa':'c8914c')+
    gleam(8.1,7.27,1.81,2,0.32)+disk(8,8,0.82,band,10)+disk(8,8,0.47,'131121',9);
}
function pancake({disk,p,spin,panel}) {
  return disk(8,8,5.98,'865021',16)+disk(7.97,7.79,5.7,'e3ac50',16)+
    p([[3.5,7.86],[4.8,4.63],[8.34,3.04],[11.37,4.2],[13,7.74],[12,10.57],[8.71,12.79],
      [6.14,12.22],[3.66,10.1]],'be7e2d')+
    p([[4.4,8.32],[5.17,5.83],[7.86,4.64],[11.62,6.03],[10.03,6.35],[10.9,8.8],[7.6,10.6],
      [6.36,9.45]],'d79436')+spin(-17,8,8,panel(6.24,6.73,3.4,2.69,'ffdd76',0.37));
}
module.exports=['aeronautics/music_disc_cloud_skipper','supplementaries/music_disc_heave_ho',
  'supplementaries/pancake','supplementaries/pancake_disc'].map((name,i)=>({
  key:'block/music_discs/'+name,alpha:'cutout',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(i<2?record(k,i===0):pancake(k));
  }
}));
