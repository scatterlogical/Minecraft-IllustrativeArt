'use strict';

function pump(k,face) {
  const {disk,spin,p,repeat,bolt,bevel,panel,r,pen}=k;
  const base=k.fill('141322')+bevel(0,0,16,16,1.06,0.74,'303244',27)+
    repeat(4,i=>spin(90*i,8,8,bolt(1.34,1.31,0.76,'666578')));
  if(face==='top') {
    const stripe=p([[0,0],[1.16,0],[0.44,1.53],[-0.72,1.53]],'db9929');
    const wheel=disk(8,9.7,5.31,'151524',10,-28)+disk(8,9.7,4.62,'247194',10)+
      disk(8,9.7,3.81,'162438',10)+repeat(5,i=>spin(72*i,8,9.7,
        p([[7.57,9.68],[6.81,7.08],[7.44,6.12],[8.71,6.15],[8.03,7.29],[8.44,9.75]],'439fb4')+
        p([[7.57,9.68],[6.81,7.08],[7.44,6.12],[7.37,7.18]],'8ed3de')))+bolt(8,9.7,1.37,'698696');
    return base+wheel+panel(2.1,1.35,11.8,2.63,'181925',0.33,-23)+
      repeat(5,i=>k.move(3.26+2.18*i,1.84,stripe));
  }
  const socket=disk(8,8,5.91,'171927',10,-31)+disk(8,8,5.21,'3e485d',10)+disk(8,8,4.29,'121925',10,-36);
  if(face==='bottom')return base+socket+disk(8,8,3.29,'196179',10,-29)+
    repeat(3,i=>r(6.05+i*1.68,5.44,0.6,5.12,'142537'));
  return base+socket+pen('M5 7.65L8 4.83L11 7.65M8 5.18V11.63','1d7b9e',1.31)+
    pen('M5 7.39L8 4.57L11 7.39M8 5.18V11.34','60d1e2',0.53);
}
module.exports=['top','side','bottom'].map(face=>({
  key:'block/pump_'+face,alpha:'opaque',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(pump(k,face));
  }
}));
