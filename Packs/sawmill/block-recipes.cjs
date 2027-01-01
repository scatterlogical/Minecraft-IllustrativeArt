'use strict';
const recipes=require('../../Workshop/blocks/production.cjs')(
  __dirname,'wave2a','69090a1b1ac8ddf9',{group:'d',kind:'alloy',contrast:13});

// The two poses move the teeth by one texel. The spine occupies column eight in both poses.
const blade=recipes.find(recipe=>recipe.key==='block/saw_blade');
blade.alpha='cutout';
blade.draw=({sheet,use})=>{
  const {bevel,polygon}=use('core');
  const rows=[0,1].map(offset=>{
    let body=bevel(64,16,8,56,0,2,'74777c',31);
    for(let tooth=offset;tooth<7;tooth+=2) {
      const y=16+tooth*8;
      body+=polygon([[56,y],[66,y+1],[66,y+8],[61,y+7]],'535761')+
        polygon([[56,y],[66,y+1],[63,y+4]],'d7dbd9');
    }
    return [body];
  });
  return {...sheet(rows),mcmeta:{animation:require('./playback.json')[blade.key]}};
};
module.exports=recipes;
