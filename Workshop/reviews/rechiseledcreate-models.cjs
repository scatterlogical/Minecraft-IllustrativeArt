'use strict';
// Called by check_rechiseledcreate.py with the unconnected Fusion cell selected from each sheet.
const fs=require('node:fs');
const path=require('node:path');
const sharp=require('sharp');
const assert=require('node:assert/strict');
const {raster,resolve}=require('./model-check.cjs');
const [tree,evidence]=process.argv.slice(2);
const assets=path.join(tree,'assets');
const read=(kind,id)=>JSON.parse(fs.readFileSync(path.join(assets,'rechiseledcreate',kind,id+'.json'),'utf8'));

function geometry(id) {
  if(id==='minecraft:block/slab') {
    // Geometric proxy for the half slab. The mod supplies all three material bindings.
    const faces={};
    for(const n of ['east','west','north','south'])faces[n]={texture:'#side'};
    faces.up={texture:'#top'};
    faces.down={texture:'#bottom'};
    return {elements:[{from:[0,0,0],to:[16,8,16],faces}]};
  }
  if(id.startsWith('create:block/mechanical_saw/')) {
    return JSON.parse(fs.readFileSync(path.join(assets,'create/models',id.split(':')[1]+'.json'),'utf8'));
  }
  if(!id.startsWith('rechiseledcreate:'))return resolve(assets,id);
  const model=read('models',id.split(':')[1]);
  const parent=geometry(model.parent);
  return {elements:parent.elements,textures:{...parent.textures,...model.textures}};
}

const scenes=[];
function select(key,variant='') {
  const state=read('blockstates',key).variants[variant];
  assert(state&&(!state.uvlock||!state.x&&!state.y));
  scenes.push([{definition:geometry(state.model),x:state.x,y:state.y}]);
}

for(const style of ['bars','covered','diagonal','large','panes','rounded','slim','swirling','tiles']) {
  select('spruce_window_'+style+'_connecting','axis=y');
}
select('mangrove_window_tiles','axis=x');
select('crimson_window_bars_connecting','axis=z');
select('warped_window_large_connecting','axis=x');
for(const type of ['straight','inner_right','outer_right']) {
  const state=read('blockstates','andesite_cut_small_brick_stairs_connecting');
  const keys=Object.keys(state.variants).filter(s=>s.endsWith('half=top,shape='+type));
  select('andesite_cut_small_brick_stairs_connecting',keys.find(k=>!state.variants[k].y&&!state.variants[k].x));
}
select('granite_cut_small_brick_slab_connecting','type=bottom');
select('scoria_cut_small_brick_slab_connecting','type=double');
select('calcite_cut_polished_connecting');
for(const style of ['chiseled','tiles','polished_block','crushed'])select('rose_quartz_'+style+'_connecting');
for(const facing of ['north','up'])select('mechanical_chisel','axis_along_first=false,facing='+facing+',flipped=false');

async function inspect() {
  const side=218;
  for(let begin=0;begin<scenes.length;begin+=12) {
    const layers=[];
    for(const [index,scene] of scenes.slice(begin,begin+12).entries()) {
      for(const [column,resolution] of [16,128,64].entries()) {
        const input=await raster(assets,path.join(tree,String(resolution),'assets'),scene,side);
        layers.push({input,top:Math.floor(index/2)*side,left:(3*(index%2)+column)*side});
      }
    }
    const create={width:side*6,height:side*6,channels:4,background:'#3c4049'};
    await sharp({create}).composite(layers).png().toFile(path.join(evidence,'chisel-'+begin+'.png'));
  }
  console.log(scenes.length,'model comparisons');
}
inspect().catch(error=>{console.error(error);process.exitCode=1;});
