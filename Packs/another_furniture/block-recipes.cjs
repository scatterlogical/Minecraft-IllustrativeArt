'use strict';

// Dyenamics and Friends ships this item atlas in another_furniture. The placed panels have separate recipes.
const {dyes}=require('../../BlockGenerators/pilot/drapery.cjs');
module.exports=Object.entries(dyes).map(([dye,color])=>({
  key:'block/curtain/'+dye,
  alpha:'cutout',
  draw:({use})=>use('pilot/drapery').item(color)
}));
