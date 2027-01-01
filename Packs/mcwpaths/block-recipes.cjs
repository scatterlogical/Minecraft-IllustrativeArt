'use strict';
const inputs=require('./model-inputs.json');
const collection=require('../../Workshop/blocks/collection.cjs');
const colors={
  andesite:'84807a',blackstone:'413c4b',brick:'9b5039',cobbled_deepslate:'4d4956',cobblestone:'746b65',
  dark_prismarine:'32635d',deepslate:'54515d',diorite:'d8d4cf',granite:'ac7160',mossy_cobblestone:'77746a',
  mossy_stone:'807b73',mud_brick:'80604b',red_sandstone:'bd6037',sandstone:'e0c38f',stone:'827d79'
};
function draw(ctx,name) {
  const {group,move}=ctx.use('core');
  if(name.endsWith('_planks_path')) {
    const {species}=ctx.use('composition/openings');
    const color=species[name.slice(0,-12)];
    if(!color)throw Error('Missing board '+name);
    const timber=ctx.use('timber');
    return move(0,8,group('scale(1 0.375)',timber({color,seed:9,boards:1,depth:23,grain:2})))+
      move(0,72,group('scale(1 0.375)',timber({color,seed:16,boards:1,depth:23,grain:2})));
  }
  if(name==='gravel_path')return ctx.use('granular')({stones:39,segmented:true,depth:23,color:'968583'});
  if(name==='sand_path'||name==='red_sand_path') {
    return ctx.use('granular')({color:name==='sand_path'?'f3e2a5':'be6a3b',bands:4,depth:16});
  }
  if(name==='dirt_path')return ctx.use('soil')({color:'745139',count:12,depth:21});
  if(name==='podzol_path')return ctx.use('soil')({color:'403322',count:10,roots:3,depth:17});
  const material=Object.keys(colors).find(k=>name.startsWith(k+'_'));
  if(!material)throw Error('Missing material '+name);
  const family=name.slice(material.length+1);
  return ctx.use('composition/paving').course(family,colors[material],{
    moss:material.startsWith('mossy'),depth:['sandstone','diorite'].includes(material)?18:26
  });
}
module.exports=collection(inputs,face=>{
  for(const key of inputs.keys)face(key,inputs.masks[key]?'cutout':'opaque',ctx=>draw(ctx,key));
});
