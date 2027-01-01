'use strict';
const recipes=[];
function add(name,draw,alpha='opaque') {
  recipes.push({key:'block/'+name,alpha,composition:true,draw(ctx) {
    const kit=ctx.use('seasonal')(ctx),art=draw(kit);
    return typeof art==='string'?kit.atlas(art):art;
  }});
}
const cut=(name,draw)=>add(name,draw,'cutout');
for(const name of ['winter','garlands','harvest','paper'])require('./'+name+'.cjs')(add,cut);
module.exports=recipes;
