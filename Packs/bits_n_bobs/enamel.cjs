'use strict';
const {dyes,tools}=require('./kit.cjs');
const openings=require('../create/openings.cjs');
const masks=require('../create/openings.json');

// SpriteShiftEntry swaps the complete Create sprite, including unused islands and CT slots.
const fittings={
  fluid_tank:['boiler_gauge','fluid_tank_connected','fluid_tank_top_connected','fluid_tank_inner_connected',
    'fluid_tank_window','fluid_tank_window_single'],
  pipes:['glass_fluid_pipe','pipes','pipes_connected'],pump:['pump'],smart_pipe:['smart_pipe_1','smart_pipe_2'],
  steam_engine:['engine'],valve:['fluid_valve','valve_closed','valve_open']
};

function enamel(ctx,key,dye) {
  const t=tools(ctx),color=t.dyes[dye];
  const hydraulic=ctx.use('legacy/hydraulics');
  if(key.startsWith('fluid_tank_')) {
    if(key.endsWith('_connected'))return hydraulic.tank(ctx,t,key.slice(0,-10),true,color);
    return hydraulic.window(t,'fluid_tank',key.endsWith('_single'),color);
  }
  const compact=key.startsWith('valve_')||key.startsWith('smart_pipe_')||key==='glass_fluid_pipe';
  let body=hydraulic.fitting(t,key,color);
  if(Object.hasOwn(masks,key))body=openings(key,body);
  return {w:compact?128:256,body};
}
module.exports=add=>{
  for(const [group,keys]of Object.entries(fittings))for(const key of keys)for(const dye of dyes) {
    add('dyed_'+group+'/'+key+'_'+dye,ctx=>enamel(ctx,key,dye),key==='fluid_tank_connected'?'opaque':'cutout');
  }
};
