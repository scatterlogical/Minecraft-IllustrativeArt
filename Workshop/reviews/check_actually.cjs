'use strict';
// Run against extracted assets from Actually Additions and the output of Workshop/produce.py.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const path=require('node:path');
const sharp=require('sharp');
const {raster,sprite}=require('./model-check.cjs');
const ns='actuallyadditions';
const types=['coffee_machine','fermenting_barrel','canola_press','diamatine_crystal_cluster',
  'laser_relay','laser_relay_advanced','laser_relay_extreme','laser_relay_item',
  'laser_relay_item_advanced','laser_relay_fluids','phantom_booster','feeder',
  'farmer','crusher','coal_generator','oil_generator','vertical_digger','powered_furnace'];
const views=types.map(name=>({name}));
views.push({name:'coffee_machine',y:90},{name:'feeder',y:180});
const source=require('../../Packs/actuallyadditions/model-inputs.json');
const marker='qa:missing';
async function check(root,output,resolution,preview) {
  const assets=path.join(output,'png',resolution,'assets');
  const block=path.join(assets,ns,'textures/block');
  for(const [key,timing]of Object.entries(source.motion)) {
    const metadata={animation:timing.animation};
    const first=await sprite(path.join(block,key+'.png'),metadata);
    const second=await sprite(path.join(block,key+'.png'),metadata,1);
    assert(!first.data.equals(second.data),'First two steps identical '+key);
  }
  const lamps=source.keys.filter(k=>k.startsWith('lamp_')&&k.endsWith('_on'));
  assert.equal(lamps.length,16);
  for(const lamp of lamps) {
    const light=async name=>sharp(path.join(block,name+'.png')).greyscale().raw().toBuffer();
    const sum=b=>b.reduce((total,n)=>total+n,0);
    assert(sum(await light(lamp))>sum(await light(lamp.slice(0,-3))),lamp+' did not light');
  }
  for(const crop of ['canola','rice','coffee','flax']) {
    let occupied=0;
    for(let stage=1;stage<=4;stage++) {
      const file=path.join(block,crop+'_stage_'+stage+'.png');
      const mask=await sharp(file).extractChannel(3).raw().toBuffer();
      const pixels=mask.filter(x=>x>=128).length;
      assert(pixels>occupied,'Lost crop growth '+file);
      occupied=pixels;
    }
  }
  const layers=[],relays=new Set();
  const size=224;
  for(const [i,{name,y=0}] of views.entries()) {
    const model=ns+':block/'+name;
    const input=await raster(root,assets,[{model,y,missing:marker}],size);
    const data=await sharp(input).ensureAlpha().raw().toBuffer();
    for(let p=0;p<data.length;p+=4) {
      assert(!(data[p]>70&&data[p+1]===0&&data[p]===data[p+2]),'Unbound face visible on '+name);
    }
    if(name.startsWith('laser_relay'))relays.add(input.toString('base64'));
    layers.push({input,left:i%4*size,top:Math.floor(i/4)*size});
  }
  assert.equal(relays.size,6,'Undifferentiated laser relay tiers');
  const create={width:size*4,height:size*5,channels:4,background:'#283338'};
  if(preview)await sharp({create}).composite(layers).png().toFile(preview+'-'+resolution+'.png');
  console.log(resolution,'passed',views.length,'views,',relays.size,'relays,',lamps.length,'lamps, 4 crops');
}
async function main() {
  const [root,output,preview]=process.argv.slice(2);
  for(const size of ['128','64'])await check(root,output,size,preview);
}
main().catch(err=>{console.error(err);process.exitCode=1;});
