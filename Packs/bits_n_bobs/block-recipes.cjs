'use strict';
const entries=[];
function add(name,draw,alpha='opaque',checks={}) {
  entries.push({key:'block/'+name,draw,alpha,composition:true,...checks});
}
require('./enamel.cjs')(add);
require('./furniture.cjs')(add);
require('./lighting.cjs')(add);
require('./characters.cjs')(add);
require('./construction.cjs')(add);
require('./girder.cjs')(add);
require('./transmission.cjs')(add);
module.exports=entries;
