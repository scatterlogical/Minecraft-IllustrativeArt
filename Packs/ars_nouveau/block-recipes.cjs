'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');
const inputs=require('./model-inputs.json');
const botanical=require('./archwood.cjs');
const stonework=require('./stonework.cjs');
const {device}=require('./devices.cjs');
const sigil=require('./sigils.cjs');

const entries=collection(inputs,face=>{
  for(const key of inputs.keys) {
    const plant=/archfruit|archwood|log_oak_top|manabloom|sourceberry/.test(key)&&
      !['grate_archwood','archwood_sconce'].includes(key);
    const brick=/sourcestone|^grate_/.test(key)&&!key.endsWith('sconce');
    const mapped=inputs.masks[key];
    const clipped=
      /leaves|sapling|sourceberry\/|manabloom|grate_|fire_\d|^runes|greater_rune|_transparent|spell_sensor/.test(key);
    const alpha=
      mapped?'mapped':clipped?'cutout':['warp_portal','source_gem_block'].includes(key)?'translucent':'opaque';
    const draw=plant?botanical:brick?stonework:mapped?device:sigil;
    face(key,alpha,(ctx,i,t)=>draw(ctx,key,i,t));
  }
});
for(const entry of entries) {
  const key=entry.key.slice(6),id=inputs.masks[key];
  const scale=id?inputs.boundaries[id-1][0]/16:key.startsWith('grate_')?2:1;
  const closed=key==='scry_crystal_closed';
  if(scale===1&&!closed)continue;
  const draw=entry.draw;
  entry.draw=ctx=>{
    const body=ctx.use('core').group('scale('+scale+')',draw(ctx));
    const result={body,w:128*scale,h:128*scale};
    // Both stock models select the occupied image. The blockstate chooses the right model.
    if(closed)result.models={scryers_crystal_closed:{parent:'ars_nouveau:block/scryers_crystal_occupied',
      textures:{1:'ars_nouveau:block/'+key,particle:'ars_nouveau:block/'+key}}};
    return result;
  };
}
module.exports=entries;
