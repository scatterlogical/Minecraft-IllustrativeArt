'use strict';

// Cloud seed, dew and vapour share the same refractive medium. Fuel and hootch are clearer.
// Entries describe the liquid, rim light, depth and the range of opacity in the two flow states.
const cloudy=[[168,226],[165,211]],clear=[[132,177],[129,165]];
const liquids={
  cloud_seed:['248b8e','5ab6b8',15,cloudy],
  cloud_seed_concentrated:['37595e','b8ba64',17,[[121,190],[113,211]]],
  dew_of_the_void:['198e3b','5bc65d',13,cloudy],
  vapor_of_levity:['467572','76ac9f',12,cloudy],
  liquid_darkness:['1e1914','4c3e3a',11,cloudy],
  liquid_sunshine:['cfc056','fff9a2',18,cloudy],
  nutrient_distillation:['586416','a7aa3a',14,cloudy],
  fire_water:['96511c','f2ae48',16,clear],
  hootch:['f1eeec','ffffff',17,clear],
  rocket_fuel:['787848','b2b884',14,clear],
  xp_juice:['85ed19','ceff34',23],
  ender:['0d6354','2ea479',25],
  glowstone:['dfa818','ffec40',30]
};

function liquid(k,name,phase,flow) {
  const [color,glow,depth,range]=liquids[name];
  const glitter=name==='liquid_sunshine'||name==='cloud_seed_concentrated';
  const foam=['glowstone','xp_juice','nutrient_distillation','fire_water'].includes(name);
  const layer=k.tile('fluid',{color,glow,depth,bubbles:foam?7:0,bands:flow?5:4,bend:flow?0.89:0.69,phase,flow});
  if(!range)return layer;
  const [low,high]=range[Number(flow)];
  // The fluid strips repeat on both axes, even as the rising glints cross a cell boundary.
  const spark=k.repeat(glitter?13:8,i=>{
    const t=phase*k.tau+i;
    const x=(73*i+25+4*Math.sin(t))%128,y=(41*i+156+9*Math.cos(t)+(flow?phase*128:0))%128;
    const drift=0.81+0.37*Math.cos(t);
    const light=flow?k.p([[-2,-11],[3,5],[1,12],[-4,-4]],glow):
      k.p([[1,-3],[-6,3],[-3,5],[7,-3]],glow);
    return k.wrap(x,y,k.scale(drift,drift,light),18);
  });
  const alpha=low+(high-low)*(glitter&&flow?0.37:name==='cloud_seed_concentrated'?0.68:0.14);
  return k.compose({body:layer,opacity:alpha/255},{body:k.scale(0.125,0.125,spark),opacity:(high-alpha)/(255-alpha)});
}

function vortex(k,phase) {
  let body=k.tile('fluid',{color:'49168e',glow:'9445dc',depth:18,bands:3,phase,bubbles:0});
  const arm=k.p([[5.03,8.6],[4,5.72],[5,4],[9.3,2.49],[12.41,3.27],[9.77,3.34],[5.73,5.16],[5.19,6.41]],
    '7e23ce')+k.p([[4,5.72],[5,4],[9.3,2.49],[5.58,4.54],[4.34,6.28]],'a050f5');
  body=k.compose({body,opacity:155/255});
  return body+k.compose({body:k.repeat(3,i=>k.spin(120*i-360*phase,8,8,arm)),opacity:0.76});
}

module.exports=({add,ping})=>{
  for(const name of Object.keys(liquids)) {
    const solid=liquids[name].length===3;
    const slower=solid||liquids[name][3]===clear||name==='nutrient_distillation';
    const alpha=solid?'opaque':'translucent';
    const still=name==='ender'||name==='glowstone'?ping(20):[32,{frametime:name==='xp_juice'?3:2}];
    add(name+'_still',(k,i,phase)=>liquid(k,name,phase,false),alpha,16,still);
    if(name==='ender')continue;
    add(name+'_flowing',(k,i,phase)=>liquid(k,name,phase,true),alpha,name==='xp_juice'?16:32,
      [name==='glowstone'?16:32,slower?{frametime:3}:{}]);
  }
  add('vacuum_portal',(k,i,phase)=>vortex(k,phase),'translucent',16,[32,{}]);
};
