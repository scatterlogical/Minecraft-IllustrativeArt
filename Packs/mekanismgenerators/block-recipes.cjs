'use strict';
const recipes=require('../../Workshop/blocks/production.cjs')(
  __dirname,'wave12b','e082e20eb6e02f7e',{group:'b',kind:'alloy',contrast:13});

const vent=recipes.find(recipe=>recipe.key==='block/turbine_vent');
vent.alpha='opaque';
vent.draw=({use})=>{
  const {bevel,rectangle,polygon}=use('core');
  const color='565964';
  let body=rectangle(0,0,128,128,color)+use('panel')({color,rim:10,depth:20,corner:4,studs:1});
  for(let row=0;row<5;row++) {
    const y=18+row*19;
    body+=bevel(16,y,96,15,3,3,'222433',-20);
    body+=polygon([[20,y+3],[105,y+3],[111,y+8],[25,y+8]],'787e87');
  }
  return {body,mcmeta:require('./direct.json')[vent.key].metadata};
};
module.exports=recipes;
