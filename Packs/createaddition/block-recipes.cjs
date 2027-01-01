'use strict';
const entries=[];
function add(name,draw,alpha='opaque',checks={}) {
  entries.push({key:'block/'+name,draw,alpha,composition:true,...checks});
}
require('./accumulator.cjs')(add);
require('./motors.cjs')(add);
require('./terminals.cjs')(add);
require('./lightning.cjs')(add);
require('./provisions.cjs')(add);
require('./older.cjs')(add);
module.exports=entries;
