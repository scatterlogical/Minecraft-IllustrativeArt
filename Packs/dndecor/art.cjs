'use strict';
// Inventory only. Placed artwork is owned by block-recipes.cjs.
module.exports=kit=>{
  const {rot,plate,pin,c:{h,b}}=require('../../Workshop/finishes.cjs')(kit);
  return key=>{
    if(key!=='item/belt_connector')throw Error('Unknown inventory sprite '+key);
    return rot(36,plate(h,33,9,62,110,9)+plate(b,24,43,80,42,7)+pin(64,64,1.34));
  };
};
