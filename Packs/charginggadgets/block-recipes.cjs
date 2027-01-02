'use strict';
function charger(k,lit) {
  const {panel,bauble,p,r,repeat,move,shade}=k;
  const colors=['72c63b','f68e26','db452b'];
  const indicators=colors.map((c,i)=>bauble(11.48-i*3.48,3.76,1.08,lit?c:shade(c,-55),lit)).join('');
  const bank=panel(1.95,5.66,12.1,9.71,'60727c',0.56,-31)+panel(2.51,6.24,10.98,8.6,'1e242c',0.34);
  const cells=colors.map((c,i)=>move(3.32,7.02+2.53*i,
    panel(0,0,9.36,1.98,lit?c:shade(c,-69),0.34,30)+
    repeat(2,j=>r(2.91+3.12*j,0,0.31,1.98,'29242c',0.74))+
    (lit?p([[0.48,0.32],[2.38,0.32],[1.66,0.89],[0.48,0.89]],'fff3ac',0.63):''))).join('');
  return indicators+bank+cells;
}
module.exports=['bottom','top','side','fronton','frontoff'].map(part=>({
  key:'block/charging_station_'+part,alpha:'opaque',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx),cabinet=ctx.use('gadget-cabinet');
    return k.atlas(part.startsWith('front')?cabinet(k,'front')+charger(k,part==='fronton'):cabinet(k,part));
  }
}));
