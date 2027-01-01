'use strict';
const steel='514e58',pale='d4cb98',gold='ba8f4f';

// The bars are mounted on vanilla panes. The override also uses columns 7..9 on the end caps.
function bars(k,c) {
  const link=k.trim(2,2,7,2,c)+k.trim(0,7,4,2,c);
  return link+k.spin(180,8,8,link)+[2,7,12].map((x,i)=>
    k.tube(x,0,2,16,c,26)+k.bolt(x+1,3+5*i,0.53,k.shade(c,13))).join('');
}

function hatch(k,half) {
  const trap=half==='trapdoor',h=trap?16:32;
  const y=half==='bottom'?-16:0;
  const holes=trap?[3,10]:[4,11,18,25];
  let body=k.r(0,0,16,h,steel);
  for(const x of [0,6,13])body+=k.tube(x,0,x===6?4:3,h,steel,26);
  for(const v of [0,...holes.map(t=>t+3)]) {
    const height=v===0?holes[0]:v===h-holes[0]?holes[0]:4;
    body+=k.trim(0,v,16,height,steel);
    for(const x of [1.45,8,14.55])body+=k.bolt(x,v+height/2,0.56,'777784');
  }
  if(!trap)body+=k.blank(0.32,14.29,2.31,3.41,'312a23')+k.bolt(1.48,16,0.93,gold);
  return k.hole(k.move(0,y,body),...holes.filter(v=>v+y>=0&&v+y<16).flatMap(v=>[[3,v+y,3,3],[10,v+y,3,3]]));
}

function ladder(k) {
  // PureBDcraft's 3D ladder reads the rightmost two columns for both uprights,
  // including the endcaps of all three steps. Its clamps use the small island below the first rung.
  const spine=k.tube(0,0,2,16,steel,29)+k.tube(14,0,2,16,steel,29);
  const steps=[2,7.25,12.5].map((y,i)=>k.trim(0,y,14,2,'615d69',0.39+0.13*i)+
    k.bolt(1.09,y+1,0.44,'8a8895')+k.bolt(12.89,y+1,0.44,'8a8895')).join('');
  return spine+k.trim(4,4,5,1,steel)+steps+k.trim(4,5,5,1,'97846a');
}

function chassis(k,c) {
  const {tube,trim,spin,repeat,bolt,shade}=k;
  return repeat(4,i=>spin(90*i,8,8,tube(0,0,2,16,c,26)+trim(1,6,8,4,c)+
    spin(-45,4,4,trim(0,2.81,8,2.38,shade(c,-8)))))+
    k.socket(8,8,2.63,c,shade(c,-28))+k.corners(shade(c,18));
}

function soulChain(k) {
  // Chain uses two perpendicular three-unit slices, with staggered cross links.
  const link=(x,y)=>k.r(x,y+1,3,1,'ac8654')+k.trim(x,y+1,3,1,'99693f')+
    k.tube(x,y,0.82,3.28,'c8ae80',29)+k.tube(x+2.18,y,0.82,3.28,'936f4b',26);
  return k.repeat(4,i=>link(0,4*i)+link(3,i*4+2))+link(3,-2);
}

module.exports=({add,cut})=>{
  const metals={conductive_alloy:'b15f63',copper_alloy:'b67528',dark_steel:steel,energetic_alloy:'e79136',
    pulsating_alloy:'328c48',redstone_alloy:'b83134',soularium:'74594d',vibrant_alloy:'b7ce47'};
  for(const [name,c] of Object.entries(metals))add(name+'_block',k=>{
    const flat=name.endsWith('_steel')||name==='soularium';
    const base=k.metal(c,{rim:flat?13:9,studs:flat?2:1,recess:flat,depth:flat?16:22,shine:flat?0.045:0.12});
    return base+(name==='copper_alloy'?k.repeat(2,i=>k.trim(0,4+i*6,16,1.53,c)):'');
  });
  const frames=[...Array(16).fill(0),1,2,3,4,5,5,4,3,2,1];
  add('end_steel_block',(k,i)=>{
    const glaze=k.metal(k.shade(pale,-2*i),{studs:0,rim:15,recess:false,shine:0.13});
    const points=[[4,9],[9,4],[11.7,10]];
    const body=glaze+k.corners('d8cea0')+
      points.map(([x,y],n)=>k.star(x,y,0.2+Math.max(0,4-Math.abs(i-1-2*n))*0.31,'fffbe1',4,0.1)).join('');
    return k.compose({body,opacity:i===3?242/255:1});
  },'translucent',16,[6,{frametime:2,frames}]);
  add('reinforced_obsidian_block',k=>k.tile('rock',{aggregate:true,color:'231c34',count:12,depth:18,gap:0.11})+
    bars(k,'373540'));
  add('glazed_nether_brick',k=>k.tile('masonry',{rows:4,columns:2,color:'74313e',mortar:'351829',
    corner:5,joint:4,edge:5,depth:24,variation:14}));
  add('industrial_insulation',k=>k.fill('203036')+k.tile('mesh',{pitch:5,weave:'diamond',color:'33434b',wire:7,depth:23,
    border:false}));
  add('enderface',k=>{
    const slab=k.tile('rock',{color:'35513c',depth:9,stretch:1.4,count:12});
    return k.hole(slab,[1,1,14,14])+k.r(1,1,14,14,'38473a',60/255)+
      k.compose({body:k.hole(k.crop(slab,[1,1,14,14]),[2,2,12,12]),opacity:68/195});
  },'translucent');
  for(const [kind,c] of [['dark_steel',steel],['soularium','7b6251']]) {
    add(kind+'_pressure_plate',k=>k.metal(c,{rim:7,studs:0,depth:14})+
      k.repeat(3,i=>k.trim(0,2.49+i*4.7,16,1.57,c)));
  }
  for(const [kind,c] of [['dark_steel',steel],['end_steel',pale]])cut(kind+'_bars',k=>bars(k,c));
  for(const part of ['top','bottom'])cut('dark_steel_door_'+part,k=>hatch(k,part));
  cut('dark_steel_trapdoor',k=>hatch(k,'trapdoor'));
  cut('dark_steel_ladder',ladder);
  cut('soul_chain',soulChain);
  for(const [id,c] of Object.entries({empty:'929596',end_steel_machine:pale,enhanced_machine:'444753',
    ensouled:'655750',ensouled_machine:'397270',soulless_machine:'465461',void:'514c50'})) {
    cut(id+'_chassis',k=>chassis(k,c));
  }
  cut('enhanced_extension_bars',k=>k.blank(6,1,4,5,'384147')+k.tube(7,7,2,5,'34454b',19));
  add('tintable',k=>k.fill('ffffff'));
};
