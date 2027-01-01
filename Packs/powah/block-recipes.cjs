'use strict';
const devices=require('./devices.cjs');
const models=require('./models.cjs');
const keys=require('../../Backlog/wave8e.json').powah.filter(k=>/^(block|model\/tile)\//.test(k));
const tiers={starter:'9d9da7',basic:'537d90',hardened:'b99665',blazing:'ed9233',niotic:'14bbdd',
  spirited:'59bf31',nitro:'ca2732',creative:'a32fcb'};

function animation(name) {
  if(name==='furnator_lit')return {interpolate:true,frametime:7};
  if(name.startsWith('ender_cell_')&&name!=='ender_cell_core') {
    return {interpolate:true,frametime:25,frames:[0,1,2,3]};
  }
  if(name==='nitro_crystal_block') {
    // Preserve the original irregular flicker and the long quiet intervals.
    const frames=Array(400).fill(0);
    for(const i of [20,22,43,45,47,97,100,119,121,173,175,199,201,259,285,287,318,359,361,363])frames[i]=1;
    for(const i of [76,154,236,336])frames[i]=2;
    return {interpolate:true,frametime:3,frames};
  }
}
function draw({use,sheet},key) {
  const name=key.split('/').at(-1);
  const accent=tiers[name.split('_').find(word=>tiers[word])];
  if(key.startsWith('model/tile/'))return models(use,name,accent||'595962');
  const timeline=animation(name);
  const paint=frame=>devices(use,name,accent,frame);
  if(!timeline)return paint(0);
  const count=timeline.frames?Math.max(...timeline.frames)+1:3;
  return {...sheet(Array.from({length:count},(_,i)=>[paint(i)])),mcmeta:{animation:timeline}};
}
function paired(key) {
  if(key==='block/furnator_lit') {
    return {state:{other:'block/furnator_unlit',regions:[[3,7,13,15]],eachFrame:true}};
  }
  if(key==='block/magmator_face_lit') {
    return {state:{other:'block/magmator_face_unlit',regions:[[4,3,12,8]]}};
  }
  if(key.startsWith('model/tile/energy_cable_')&&!key.endsWith('_all')) {
    const prefix=key.slice(0,key.lastIndexOf('_')+1);
    return {state:{other:prefix+'all',regions:[[0,0,16,16]]},distinct:[prefix+(key.endsWith('_in')?'out':'in')]};
  }
  return {};
}
function alpha(key) {
  if(key.startsWith('model/tile/'))return key.endsWith('/energy_charge')?'opaque':'cutout';
  const name=key.slice(6);
  if(name==='energizing_orb_glass')return 'translucent';
  if(/^(player_transmitter(_wall)?|ender_gate|energy_cell_core|energy_hopper_side|magmator_top)$/.test(name)||
    /^(energizing_|energy_cable_|magmator_face_|thermo_generator_(heater$|\w+_core$))/.test(name)||
    name.endsWith('_ov'))return 'cutout';
  return 'opaque';
}
module.exports=keys.map(key=>({key,composition:true,alpha:alpha(key),...paired(key),draw}));
