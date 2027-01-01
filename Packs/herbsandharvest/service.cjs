// Model slots shared with the inventory icons in Herbs and Harvest 1.21.1-24.
// Preserve the model dimensions, element transforms and UV rotations. Only the listed slots change.
'use strict';
const geometry=require('./service-uv.json');
const stock='herbsandharvest:item/';
const block='herbsandharvest:block/';
const baked='dessert/wrapper';

function shift(x,y,scale=1) {
  return uv=>uv.map((coordinate,i)=>coordinate*scale+(i%2?y:x));
}
const slots={
  cinnamon_roll:{map:'dessert/cinnamon_roll'},
  sweet_roll:{map:'dessert/cinnamon_roll',move:uv=>uv.map((c,i)=>i%2?c/2+3.5:c/4+1)},
  aged_cheddar:{map:'cheese/aged_cheddar',move:uv=>{
    // The whole wheel has a few inward faces aimed outside the atlas, hidden behind the core.
    if(uv[0]===28)return [11,10,5,14];
    if(uv[1]===12&&uv[3]===16)return [5,10,11,14];
    if(uv[0]===0&&uv[1]===0)return [5,9,11,13];
    return uv;
  }},
  grapes:{map:'tray/pepperoni',move:shift(-0.5,-0.75,0.25)},
  wellington:{map:'dinner/wellington',move:shift(2,-4)}
};
for(const [index,kind] of ['apple','blueberry','pumpkin','sweet_berry'].entries()) {
  slots[kind+'_muffin']={map:baked,move:shift(4*index-2,-1,0.5)};
}
for(const [index,kind] of ['black_forest','carrot','strawberry','yellow'].entries()) {
  slots[kind+'_cupcake']={map:baked,move:shift(4*index-2,9.5,0.5)};
}

const cookies=['oatmeal_raisin','peanut_butter','snickerdoodle','sugar','honey','sweet_berry'];
for(const [index,kind] of cookies.entries()) {
  const x=[0,22,76,98,0,76][index],y=index<4?35:57;
  slots[kind+'_cookie']={map:baked,move:shift(x/8+0.125,y/8+0.125,0.15625)};
}

const bindings={};
for(const [name,[parent,original,parts]] of Object.entries(geometry.models)) {
  const textures={...original},moves={};
  let owner;
  for(const [slot,path] of Object.entries(original)) {
    if(!path.startsWith(stock)||slot==='particle')continue;
    const binding=slots[path.slice(stock.length)];
    if(!binding)continue;
    textures[slot]=block+binding.map;
    if(binding.move)moves['#'+slot]=binding.move;
    owner=owner||binding.map;
  }
  if(!owner)throw Error('Missing placed artwork '+name);
  const elements=parts.map(index=>{
    const [from,to,rotation,shape]=geometry.parts[index];
    const faces={...geometry.faces[shape]};
    for(const [side,face] of Object.entries(faces)) {
      const reposition=moves[face.texture];
      if(reposition)faces[side]={...face,uv:reposition(face.uv)};
    }
    return {from,to,...(rotation?{rotation}:{}),faces};
  });
  bindings[owner]??={};
  bindings[owner][name]={...(parent?{parent}:{}),textures,elements};
}
module.exports=bindings;
