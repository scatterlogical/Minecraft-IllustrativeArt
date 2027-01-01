'use strict';
const recipes=require('../../Workshop/blocks/production.cjs')(
  __dirname,'wave5c','2643b07d4e31180f',{group:'c',kind:'alloy',contrast:13});

const entro=recipes.find(recipe=>recipe.key==='block/flower/entro_flower');
entro.alpha='cutout';
entro.draw=context=>context.use('production/inlays').blossom(context);
module.exports=recipes;
