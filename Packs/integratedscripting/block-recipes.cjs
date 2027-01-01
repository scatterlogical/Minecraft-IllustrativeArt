'use strict';
const recipes=require('../../Workshop/blocks/production.cjs')(
  __dirname,'wave2b','abf2a53fb1be4839',{group:'b',kind:'alloy',contrast:13});

const stone=recipes.find(r=>r.key==='block/mendesite');
stone.alpha='translucent';
stone.draw=context=>({
  ...context.use('production/b').mendesite(context,'71c7dd'),
  mcmeta:{animation:require('./playback.json')[stone.key]}
});
module.exports=recipes;
