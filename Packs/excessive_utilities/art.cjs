'use strict';
module.exports=kit=>{
  const item=require('./items.cjs')(require('../../Workshop/armory.cjs')(kit));
  return key=>{
    if(key.startsWith('block/'))throw Error('Use block recipes for '+key);
    return item(key,key.split('/')[1],key.split('/').at(-1));
  };
};
