'use strict';
const parts=require('./components.cjs');
const list=[];
function add(path,paint,alpha='opaque',checks={}) {
  list.push({key:'block/'+path,alpha,composition:true,...checks,draw:context=>paint(parts(context))});
}
require('./forestry.cjs')(add);
require('./tower.cjs')(add);
require('./connections.cjs')(add);
require('./magic.cjs')(add);
require('./serpents.cjs')(add);
require('./carvings.cjs')(add);
require('./stone.cjs')(add);
require('./relics.cjs')(add);
require('./grove.cjs').register(add);
require('./undergrowth.cjs')(add);
module.exports=list;
