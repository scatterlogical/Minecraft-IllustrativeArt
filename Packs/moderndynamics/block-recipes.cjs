'use strict';
// The TOP property swaps only the exposed end and side. Both sections share the warning stripe phase.
const contracts=require('./block-contracts.json');
module.exports=require('../../BlockGenerators/legacy/contracts.cjs')(contracts,require('./base.cjs'),kit=>{
  const {steel,brass,teal,pin}=kit;
  const {plate,gear}=kit.production.standard;
  const {arrow,repeat,four}=require('./fittings.cjs')(kit);
  const wall=plate(steel,0,0,128,128,6)+four(pin(13,13,1.3));
  const vents=plate(steel,24,17,80,94,7,true)+repeat(5,i=>plate(teal,31,26+i*16,66,12,3));
  const parts={
    column:'',
    end:wall+gear(brass,64,64,1.12),
    side:wall+vents,
    side_top:wall+arrow(brass,64,65,1.63,-90)
  };
  return (key,{use})=>{
    const stripes=use('industrial')({
      finishType:'hazard',color:'282327',accent:'e6b132',trim:'4b4749',density:3
    });
    const part=parts[key.slice('block/machine_extender_'.length)];
    if(part===undefined)throw Error('Unknown extender face '+key);
    return stripes+(part?kit.production.fit(27,27,74,74,part):'');
  };
});
