'use strict';
const entries=[];
function add(name,draw,alpha='opaque',checks={}) {
  entries.push({key:'block/'+name,composition:true,draw,alpha,...checks});
}
require('./architecture.cjs')(add);
require('./furnishings.cjs')(add);
require('./transmission.cjs')(add);
require('./structures.cjs')(add);
require('./logistics.cjs')(add);
require('./casings.cjs')(add);
require('./devices.cjs')(add);
require('./fixtures.cjs')(add);
require('./motion.cjs')(add);
require('./overlays.cjs')(add);
require('./kinetics.cjs')(add);
require('./equipment.cjs')(add);
require('./instruments.cjs')(add);
module.exports=entries;
