'use strict';
module.exports=[{
  key:'block/redstone_computer',alpha:'opaque',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    const {r,p,panel,pen}=k;
    const monitor=panel(0.98,0.93,14.04,9.07,'201f28',0.56,-32)+panel(1.73,1.65,12.54,7.72,'102320',0.32)+
      pen('M3 3.17L4.74 4.47L3 5.78M5.43 5.84H8.02','66fb79',0.61)+
      r(6,3.15,4.19,0.46,'20c651')+r(10.72,3.15,1.37,0.46,'20c651')+
      r(3,7.31,6.72,0.43,'32cf63')+r(10.71,6.77,1.88,1.02,'82ff7f')+k.gleam(2.15,2.09,6.5,6.76,0.08);
    const drive=panel(1.11,11.09,13.78,2.45,'272632',0.36,-22)+r(2,11.83,10.56,0.64,'0e101c')+
      p([[5.6,14.23],[10.4,14.23],[9.73,15.16],[6.27,15.16]],'43e362')+k.bauble(13.54,12.24,0.58,'ec4534',true);
    return k.atlas(k.fill('292735')+k.bevel(0,0,16,16,0.85,0.57,'595561',24)+monitor+drive);
  }
}];
