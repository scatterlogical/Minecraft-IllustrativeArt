'use strict';
function shattered(k) {
  const {p,pen}=k;
  const shards=[
    [[0,0],[6,0],[8.25,6.3],[4.3,4.94],[1.43,5.6],[0,4]],
    [[6.6,0],[12,0],[11.75,2.5],[8.8,6.09]],
    [[12.62,0],[16,0],[16,5.5],[11.7,6.7],[9.23,6.5],[12.43,2.87]],
    [[0,5.16],[1.26,6.14],[4.12,5.5],[7.9,6.95],[4.02,10.7],[0,12]],
    [[0,12.66],[4.64,11.3],[8.18,7.64],[7.3,13.7],[4.52,16],[0,16]],
    [[5.55,16],[8.08,14.02],[8.82,7.61],[12.81,12.3],[15.62,16]],
    [[9.43,7.05],[11.43,7.35],[16,6.03],[16,15.21],[13.35,11.83]]
  ];
  return shards.map((s,i)=>p(s,i%2?'cdf4fa':'a5dae8',i%3?0.58:0.74)+
    pen('M'+s.slice(0,3).join('L'),'f2ffff',0.27,0.95)).join('')+
    p([[2.2,4.79],[5.8,0.6],[4.19,3.95]],'f7ffff')+p([[10,14],[11,11],[11.51,11.89]],'ecffff',0.8);
}
module.exports=['glass_broken','leather_light','leather_dark'].map((name,i)=>({
  key:'block/'+name,alpha:i?'opaque':'translucent',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    if(!i)return k.atlas(shattered(k));
    const color=i===1?'b65332':'3c1d14';
    return k.atlas(k.tile('hide',{seed:726,color,depth:i===1?15:10}));
  }
}));
