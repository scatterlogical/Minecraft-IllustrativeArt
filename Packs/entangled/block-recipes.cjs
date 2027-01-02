'use strict';
// Twelve bars sample the outer three units. Binding replaces the recessed centre with a rendered block.
function cage(k) {
  const {fill,panel,repeat,spin,p,bolt}=k;
  const rail=panel(0,0,16,3,'693242',0.37)+
    p([[3,0.49],[12.99,0.49],[12.54,1.24],[5.21,1.48]],'8c4654')+
    panel(6.08,0.87,3.84,1.22,'301622',0.23,-22);
  const clasp=panel(0.08,0.08,2.84,2.84,'4e2732',0.28)+bolt(1.48,1.48,0.91,'9a5c5d');
  return fill('291521')+panel(3.24,3.24,9.52,9.52,'633444',0.55,-25)+
    k.gleam(4.1,3.92,7.53,8.14,0.09)+repeat(4,i=>spin(90*i,8,8,rail))+
    repeat(4,i=>spin(90*i,8,8,clasp));
}
function warning(k) {
  const rim=k.r(3,3,10,1,'f53924')+k.r(3,12,10,1,'ac1422')+
    k.r(3,4,1,8,'db2325')+k.r(12,4,1,8,'cb1623');
  return '<g opacity="'+240/255+'">'+rim+k.repeat(4,i=>k.spin(i*90,8,8,
    k.p([[3,3],[5.13,3],[3.81,3.76],[3,5.12]],'ff7051')))+'</g>';
}
module.exports=[['side',cage],['warning',warning]].map(([name,draw])=>({
  key:'blocks/'+name,alpha:name==='side'?'opaque':'translucent',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(draw(k));
  }
}));
