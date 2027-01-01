'use strict';
const recipes=require('../../Workshop/blocks/production.cjs')(
  __dirname,'wave6d','b9a50c3ef464ad21',{group:'a',kind:'alloy',contrast:13});

for(const recipe of recipes) {
  const name=recipe.key.split('/').at(-1);
  if(!['brass_block','sturdy_hammer_head','seismic_hammer_body_inner','seismic_hammer_body_side',
    'seismic_hammer_pole'].includes(name))continue;
  recipe.alpha=name.endsWith('_side')||name.endsWith('_pole')?'opaque':'cutout';
  recipe.draw=context=>context.use('production/inlays').casting(context,name);
}
module.exports=recipes;
