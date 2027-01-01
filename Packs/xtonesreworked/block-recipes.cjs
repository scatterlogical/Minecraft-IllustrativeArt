'use strict';
const keys=require('../../Backlog/wave2e.json').xtonesreworked;
module.exports=keys.map(key=>({
  key,alpha:key.startsWith('block/glaxx/')?'translucent':'opaque',
  draw:({use})=>use('decor/xtones')(key)
}));
