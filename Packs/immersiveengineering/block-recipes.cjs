'use strict';
const components=require('./components.cjs');
const {deduplicate}=require('../../Workshop/blocks/collection.cjs');
const entries=[];
function add(name,draw,alpha='opaque',checks={}) {
  entries.push({key:'block/'+name,alpha,composition:true,...checks,draw(ctx) {
    const result=draw(components(ctx),ctx);
    // Repeated kiln sections and window surrounds reuse the same local clipping definitions.
    return typeof result==='string'?deduplicate(result):{...result,body:deduplicate(result.body)};
  }});
}
function atlas(prefix,draw,inventory) {
  for(const [size,keys] of Object.entries(inventory))for(const key of keys) {
    const name=prefix+'/'+key;
    const [width,height=width]=size.split('x').map(Number);
    add(name,t=>t.assembly(name,draw(t,key),width,height),require('./apertures.json')[name]?'cutout':'opaque');
  }
}
require('./foundry.cjs')(add,atlas);
require("./mills.cjs")(add,atlas);
require("./fittings.cjs")(add,atlas);
require("./materials.cjs")(add,atlas);
require("./electrical.cjs")(add,atlas);
require("./joinery.cjs")(add,atlas);
require("./motion.cjs")(add,atlas);
require("./signs.cjs")(add);
require("./shaders.cjs")(add);
module.exports=entries;
