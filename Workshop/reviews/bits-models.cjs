'use strict';
// node Workshop/reviews/bits-models.cjs EXTRACTED_ASSETS OUTPUT PROOFS [first] [last]
// Include both pinned mods and the vanilla timber and piston materials in each of the three review trees.
// Cuboid projections using binary cutout. Use the separate OBJ check for the gigantic cog.
const path=require('node:path');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const sharp=require('sharp');
const {raster,resolve}=require('./model-check.cjs');
const [assets,folder,proof]=process.argv.slice(2,5).map(a=>path.resolve(a));
const ns='bits_n_bobs',prefix=ns+':block/';
const read=key=>JSON.parse(fs.readFileSync(path.join(assets,ns,key+'.json'),'utf8'));
const state=key=>read('blockstates/'+key);
const part=(key,options={})=>({model:prefix+key,...options});
const scenes=[];
const scene=(...objects)=>scenes.push(objects);
const dyes='red yellow blue white cyan lime brown gray light_gray orange pink black light_blue magenta purple green'
  .split(' ');
const groups={
  dyed_fluid_tank:['boiler_gauge','fluid_tank_window','fluid_tank_window_single'],
  dyed_valve:['fluid_valve','valve_open','valve_closed'],dyed_pump:['pump'],
  dyed_pipes:['pipes','glass_fluid_pipe'],dyed_steam_engine:['engine'],dyed_smart_pipe:['smart_pipe_1','smart_pipe_2']
};
function colorModel(key,color,location) {
  const model='create:block/'+key;
  const definition=resolve(assets,model);
  for(const [slot,id]of Object.entries(definition.textures)) {
    for(const [group,names]of Object.entries(groups)) {
      if(names.includes(id.split('/')[1]))definition.textures[slot]=prefix+group+'/'+id.split('/')[1]+'_'+color;
    }
  }
  if(location) {
    const [x,y,z,width,height]=location;
    const col=(i,w)=>w===1?0:i===0?1:i===w-1?3:2;
    const row=(i,h)=>h===1?3:i===0?0:i===h-1?2:1;
    for(const element of definition.elements) {
      for(const [side,face]of Object.entries(element.faces)) {
        const name=definition.textures[face.texture.slice(1)];
        if(!/^create:block\/fluid_tank(_inner|_top)?$/.test(name))continue;
        let cell=[col(x,width),row(z,width)];
        if(side==='north'||side==='south')cell=[col(side==='north'?width-1-x:x,width),row(height-1-y,height)];
        if(side==='west'||side==='east')cell=[col(side==='west'?z:width-1-z,width),row(height-1-y,height)];
        face.texture=prefix+'dyed_fluid_tank/'+name.split('/')[1]+'_connected_'+color;
        face.uv=face.uv.map((v,i)=>v/4+4*cell[i%2]);
      }
    }
  }
  return {model,definition};
}
function tank(color,width,height,window) {
  const parts=[];
  for(let y=0;y<height;y++)for(let x=0;x<width;x++)for(let z=0;z<width;z++) {
    const level=height===1?'single':y===0?'bottom':y===height-1?'top':'middle';
    const corner=width===1?'':'_'+(z?'s':'n')+(x?'e':'w');
    const key='fluid_tank/block_'+level+(window?'_window'+corner:'');
    const part=colorModel(key,color,[x,y,z,width,height]);
    parts.push({...part,offset:[16*x,16*y,16*z]});
  }
  scene(...parts);
}
function chair(color,corner,left,right,flat=false) {
  const values={corner,inverted_corner:false,left_arm:left,right_arm:right,back_flat:flat,
    forced_back_flat:false,facing:'north'};
  const rows=state(color+'_chair').multipart.filter(({when})=>
    Object.entries(when).every(([k,v])=>String(values[k])===v));
  assert(rows.length>=2,'Incomplete chair');
  return rows.map(row=>row.apply);
}
function shifted(key,id,suffix,options={}) {
  const model=prefix+key,definition=resolve(assets,model);
  definition.textures[id]=prefix+suffix;
  return {model,definition,...options};
}
function throttle(power) {
  const model=prefix+'throttle_lever/handle';
  const definition=resolve(assets,model);
  for(const box of definition.elements) {
    const rotation={axis:'x',origin:[8,2,8],angle:-45+power*90/15};
    box.rotation=[box.rotation,rotation].filter(Boolean);
  }
  scene(part('throttle_lever/block'),{model,definition});
}
for(const [i,color]of dyes.entries())scene(...chair(color,i%4===1,i%4<2,i%4===0,i%4===2));
for(const cage of [false,true])for(const power of [6,7]) {
  scene(state('lightbulb').variants['cage='+cage+',facing=up,forced_on=false,power='+power]);
}
for(const power of [6,7])scene(state('brass_lamp').variants['facing=down,forced_on=false,power='+power]);
for(const on of [false,true])for(const long of [false,true]) {
  const light=on?'on':'off',color=long?'red':'cyan';
  const stem='headlamp/headlight'+(long?'_long':'')+(on?'_on':'');
  scene(shifted(stem,'2','headlight/headlight_'+light+'_'+color,{x:90}));
}
scene(part('large_nixie_tube/large_nixie_tube'));
scene(part('nixie_board/nixie_board_single'));
scene(...['left','middle','right'].flatMap((x,i)=>['top','bottom'].map((y,j)=>
  part('nixie_board/nixie_board_'+x+'_'+y,{offset:[-16*i,-16*j,0]}))));
for(const [i,color]of dyes.entries()) {
  const names=['mechanical_pump/item','fluid_pipe/item','smart_fluid_pipe/item','steam_engine/item',
    'fluid_valve/block_horizontal_open','fluid_valve/block_horizontal_closed','fluid_pipe/window','steam_engine/gauge'];
  const key=names[i%8];
  const parts=[colorModel(key,color)];
  if(key==='steam_engine/gauge') {
    parts.push(colorModel('steam_engine/gauge_dial',color));
    for(const part of parts)part.y=180;
  }
  scene(...parts);
}
for(const [i,color]of dyes.entries())tank(color,i%2+1,i%4===3?3:i%2+1,i%4!==2);
for(const axis of ['x','z']) {
  const base=state('chain_pulley').variants['axis='+axis];
  scene(base,part('chain_pulley/chain_coil',{y:base.y}));
}
scene(part('chain_pulley/item'));
scene(shifted('chain_pulley/chain_rope','all','chain',{offset:[0,16,0]}),
  shifted('chain_pulley/chain_pulley_magnet','2','chain'));
scene(part('cogwheel_chain_carriage/block'));
scene(part('flywheel_bearing/item'));
for(const power of [0,8,15])throttle(power);
for(const name of ['girder_item','cable_girder_item','weathered_girder_item'])scene(part('girder_strut/'+name));
for(const name of ['block_cross','block_pole','block_x','item'])scene(part('weathered_metal_girder/'+name));
scene(part('weathered_metal_girder_encased_shaft/block'));
for(const name of ['cog','pipe','shaft'])scene(part('bracket/'+name+'/ground_weathered_metal'));
for(const key of ['industrial_iron','weathered_iron']) {
  scene(part(key+'_encased_large_cogwheel'),{model:'create:block/large_cogwheel_shaftless'});
  scene(part(key+'_encased_cogwheel'),{model:'create:block/cogwheel_shaftless'});
}
for(const suffix of ['','_cutout','_pipe_cutout']) {
  scene(part('industrial_grating/panel'+suffix),part('industrial_grating/panel_side'+suffix));
}
const truss='industrial_truss/industrial_truss';
scene(part(truss));
scene(part(truss),part(truss,{offset:[16,0,0],y:90}),part(truss,{offset:[32,0,0]}));
scene(part(truss),part(truss+'_pipe'));
for(const suffix of ['','_alternate','_inner','_outer_alternate'])scene(part('veridium_tile_stairs'+suffix));
scene(part('brass_lamp/brass_lamp',{x:90}));
scene(part('brass_lamp/brass_lamp_on',{x:90}));
for(const color of ['red','black','green']) {
  scene(colorModel('mechanical_pump/block',color),colorModel('mechanical_pump/cog',color));
}
async function render() {
  fs.mkdirSync(proof,{recursive:true});
  const sets=[assets,...[128,64].map(n=>path.join(folder,'png',String(n),'assets'))];
  const side=204;
  const end=Math.min(Number(process.argv[6]||scenes.length),scenes.length);
  let count=0;
  for(let start=Number(process.argv[5]||0);start<end;start+=12) {
    const layers=[];
    const batch=scenes.slice(start,Math.min(start+12,end));
    for(const [i,objects]of batch.entries()) {
      for(const [j,tree]of sets.entries()) {
        const input=await raster(assets,tree,objects,side);
        layers.push({input,left:(3*(i%2)+j)*side,top:Math.floor(i/2)*side});
      }
      count++;
    }
    const create={width:6*side,height:side*Math.ceil(batch.length/2),channels:4,background:'#303740'};
    await sharp({create}).composite(layers).png().toFile(path.join(proof,'views-'+start+'.png'));
  }
  console.log(count,'of',scenes.length,'three-way comparisons');
}
render().catch(error=>{console.error(error);process.exitCode=1;});
