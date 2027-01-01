'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');
const models=require('./model-inputs.json');
const {housing,locked}=require('./machines.cjs');
const {environment,spires,compound}=require('./materials.cjs');
const receiver=require('./receivers.cjs');

module.exports=collection(models,face=>{
  for(const key of models.keys) {
    const device=key.match(/^([a-z]+?)(t1|t2)?_(top_active|top|bottom|side)$/);
    if(device) {
      const [,name,tier,part]=device;
      face(key,'opaque',(ctx,i)=>housing(ctx,name,tier,part,i));
    } else if(key==='inventory_holder'||key==='playeraccessor') {
      face(key,'opaque',ctx=>locked(ctx,key==='playeraccessor'));
    } else if(/^(energytransmitter|experienceholder|itemcollector)/.test(key)) {
      face(key,'mapped',(ctx,i)=>receiver(ctx,key,i));
    } else if(key.startsWith('raw_')) {
      face(key,'mapped',ctx=>spires(ctx,key.slice(4,-4)));
    } else if(/^(coalblock|charcoal|ferricore|blazegold|celestigem|eclipsealloy)/.test(key)) {
      face(key,'opaque',ctx=>compound(ctx,key,Number(key.at(-1))));
    } else {
      const alpha=key.includes('blank')||key==='eclipsegateblock'?'blank':
        key.startsWith('fluid_')?'translucent':
        /goopatterblock_top|goorender_side[0-7]|time_crystal_cluster/.test(key)?'cutout':'opaque';
      face(key,alpha,(ctx,i)=>environment(ctx,key,i));
    }
  }
});
