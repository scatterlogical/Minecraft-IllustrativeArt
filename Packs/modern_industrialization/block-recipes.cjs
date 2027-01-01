'use strict';
const recipes=require('../../BlockGenerators/legacy/records.cjs')(__dirname);

for(const recipe of recipes.filter(r=>r.key.includes('/runic_multis/overlay_front'))) {
  recipe.draw=({use,sheet})=>{
    const {rune}=use('production/inlays');
    if(!recipe.animation)return {body:rune(-1),w:128,h:128};
    return {...sheet([0,1,2,3].map(frame=>[rune(frame)])),mcmeta:{animation:recipe.animation}};
  };
}
module.exports=recipes;
