'use strict';
const recipes=[];
function register(key,draw,alpha) {
  recipes.push({key,alpha,composition:true,draw(ctx) {
    const kit=ctx.use('seasonal')(ctx),art=draw(kit);
    return typeof art==='string'?kit.atlas(art):art;
  }});
}
const add=(name,draw,alpha='opaque')=>register('block/'+name,draw,alpha);
const cut=(name,draw)=>add(name,draw,'cutout');
// These item sprites double as UV sheets for the trays, mugs and gifts.
const item=(name,draw,alpha='cutout')=>register('item/'+name,draw,alpha);
for(const name of ['lights','boughs','tray','traditions','kitchen'])require('./'+name+'.cjs')(add,cut,item);
module.exports=recipes;
