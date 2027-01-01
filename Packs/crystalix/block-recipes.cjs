'use strict';
const recipes=require('../../Workshop/blocks/production.cjs')(
  __dirname,'wave4g','6d2b80a383841981',{group:'a',kind:'alloy',contrast:13});

const edge=recipes.find(recipe=>recipe.key==='block/glass/color_top');
edge.alpha='translucent';
edge.draw=({use})=>{
  const {rectangle}=use('core');
  return {w:16,h:128,body:rectangle(0,0,16,128,'e0e0e0',0.48)+rectangle(2,0,2,128,'ffffff',0.27)};
};
module.exports=recipes;
