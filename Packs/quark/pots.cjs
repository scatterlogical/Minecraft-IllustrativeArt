'use strict';
// Quark supplies twelve explicit pots. The vanilla pot sprite may use a different unwrap.
// Keep the plant geometry and use the unused left side of the pickle atlas for clay.
const geometry=require('./pot-uv.json');
function models() {
  const result={};
  for(const [name,{textures,parts}] of Object.entries(geometry.variants)) {
    const elements=parts.map(index=>geometry.elements[index]);
    result['potted_'+name]={ambientocclusion:false,elements,
      textures:{...textures,flowerpot:'quark:block/potted/sea_pickle'}};
  }
  return result;
}
module.exports=function pots(ctx,pickle) {
  const {bevel,rectangle,polygon}=ctx.use('core');
  const {strap}=ctx.use('hardware');
  // 5..11 by 5..11 is the rim/base. 5..11 by 10..16 is the outside wall.
  const rim=bevel(40,40,48,48,0,5,'a25c3c',23);
  const clay=rectangle(40,80,48,48,'84472e')+bevel(40,86,48,42,0,4,'aa6041',25)+
    polygon([[44,108],[52,114],[54,123],[44,125]],'935035')+
    rectangle(40,80,48,13,'6f3926')+strap(36,80,56,11,'bf714f',24);
  return {body:rim+clay+pickle,models:models()};
};
