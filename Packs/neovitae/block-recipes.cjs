'use strict';
const tools=require('./drawing.cjs');
const entries=[];
function add(name,draw,alpha='opaque',absolute=false) {
  entries.push({key:(absolute?'':'block/')+name,draw:ctx=>draw(tools(ctx)),alpha,composition:true});
}
require('./dungeon.cjs')(add);
require('./arrays.cjs')(add);
require('./signs.cjs')(add);
require('./materials.cjs')(add);
require('./crafter.cjs')(add);
require('./tau.cjs')(add);
require('./machines.cjs')(add);
require('./athanor.cjs')(add);
require('./altar.cjs')(add);
module.exports=entries;
