'use strict';
const recipes=require('../../Workshop/blocks/production.cjs')(
  __dirname,'wave3a','b9a20317d8825760',{group:'c',kind:'join',contrast:13});

// These cultivars have open crowns. Keep the leaf size and colour separate from the fruit bearing overlay.
const openCrowns=new Set(['ash','beliy_naliv_apple','brazilwood','red_delicious_apple','sand_pear','zebrano']);
const colours=require('./foliage.json');
for(const recipe of recipes) {
  const [,kind,species]=recipe.key.split('/');
  if(kind!=='leaves'||!openCrowns.has(species))continue;
  recipe.alpha='cutout';
  recipe.draw=({use})=>use('foliage')({color:colours[species],seed:species.length*89+species.charCodeAt(0),
    form:species.includes('apple')?'broad':'oak',density:4,size:0.82,variation:40});
}
module.exports=recipes;
