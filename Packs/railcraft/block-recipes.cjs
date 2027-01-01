'use strict';
const tracks=require('./tracks.cjs');
const stock=require('./stock.cjs');
const machines=require('./machines.cjs');
const all=require('../../Backlog/wave6b.json').railcraft;
const keys=all.filter(key=>key.startsWith('block/'));
function alpha(name) {
  if(name==='steam_still')return 'translucent';
  if(name.includes('tank_gauge')||name.includes('strengthened_glass')||name.endsWith('anvil_top'))return 'cutout';
  if(name.startsWith('force_track_emitter'))return name.endsWith('_colored')?'cutout':'opaque';
  if(name.includes('_flag_'))return 'opaque';
  if(name.includes('track')||name==='rail_outfitted')return 'cutout';
  const cut=['frame_side','fluid_loader_side','fluid_unloader_side','signal_box_side_inventory'];
  return cut.includes(name)?'cutout':'opaque';
}
function paired(name) {
  const off=name.replace(/_(?:on|lit|powered|burned|switched)$/,'');
  if(off!==name)return {state:{other:'block/'+off,regions:[[0,0,16,16]],allowAlpha:true}};
  if(name.startsWith('force_track_emitter_')&&!name.includes('unpowered')) {
    const color=name.endsWith('_colored');
    const other=color?name.replace('_colored','_unpowered_colored'):name+'_unpowered';
    return {state:{other:'block/'+other,regions:[[0,0,16,16]],eachFrame:color,allowAlpha:true}};
  }
  return {};
}
function draw({use,sheet},name) {
  if(name==='blast_furnace')return sheet([['','_window','_window_lit'].map(suffix=>
    machines(use,'blast_furnace_bricks'+suffix,0))]);
  const cell=step=>stock(use,name,step)??tracks(use,name)??machines(use,name,step);
  const pulse=name==='firestone_ore'||name==='steam_still';
  const force=name==='force_track_emitter_facing_colored'||name==='force_track_emitter_side_colored';
  const router=name==='switch_track_actuator_router_side_long';
  if(!pulse&&!force&&!router)return cell(0);
  const count=pulse?20:force?3:2;
  const animation={frametime:pulse?2:force?8:16};
  if(pulse)animation.frames=Array.from({length:38},(_,i)=>i<20?i:38-i);
  const cells=Array.from({length:count},(_,i)=>[cell(i)]);
  return {...sheet(cells),mcmeta:{animation}};
}
module.exports=keys.map(key=>{
  const name=key.slice(6);
  return {key,composition:true,alpha:alpha(name),...paired(name),draw:context=>draw(context,name)};
});
