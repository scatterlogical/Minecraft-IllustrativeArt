'use strict';
function template(k) {
  const {r,p,bauble,panel,repeat,move}=k;
  const reader=panel(8.81,2.5,5.61,3.51,'849397',0.48,-28)+panel(9.41,3.12,4.41,2.26,'444f59',0.24,-21)+
    r(10.13,3.83,2.92,0.67,'20212e')+r(10.13,4.21,1.18,0.29,'a7e9ec');
  const rack=panel(2.19,6.77,11.62,9.23,'495360',0.62,-32)+
    repeat(3,i=>move(3.17+3.37*i,7.68,panel(0,0,2.92,8.32,'9ca9ac',0.42)+
      p([[0.4,0.51],[2.49,0.51],[2.49,2.1],[1.43,2.54],[0.4,2.14]],'dae2de')+
      panel(0.86,3.1,1.2,4.48,'515e67',0.19,-21)));
  return bauble(2.61,4.08,1.11,'e9532f',true)+bauble(5.98,4.08,1.11,'ed982e',true)+reader+rack;
}
const names=['construction_block','construction_block_dense','constructionblock_dense','construction_block_powder'];
module.exports=[...names,...['front','bottom','side','top'].map(p=>'template_manager_'+p)].map(name=>({
  key:'block/'+name,alpha:'opaque',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    if(name.startsWith('template_manager_')) {
      const part=name.slice(17);
      return k.atlas(ctx.use('gadget-cabinet')(k,part)+(part==='front'?template(k):''));
    }
    if(name==='construction_block_powder')return k.atlas(k.tile('soil',{seed:63,color:'e1dacb',depth:8,count:12}));
    const dense=name.endsWith('dense');
    const cast=k.tile('rock',{seed:17,count:dense?5:9,stretch:2,color:dense?'aaa59f':'b4ada5',depth:dense?6:11});
    return k.atlas(cast+(dense?'':k.repeat(4,i=>k.r(0,i*4+1,16,0.23,'6d696d',0.24))));
  }
}));
