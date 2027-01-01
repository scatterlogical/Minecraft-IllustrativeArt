'use strict';
// Pass extracted stock assets with the vanilla reference, extracted pack assets and an output PNG.
// Create a disposable snapshot so both models and sprites follow the same resource priority.
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const sharp=require('sharp');
const {raster}=require('./model-check.cjs');
const names=['ancient_vase','crystallized_amber','potted_blooming_stem','potted_echo_sapling',
  'blooming_stem_inventory','stripped_blooming_stem_inventory','glowing_flowers','gloomy_cactus',
  'ice_lily','ice_lily_flowerless','blooming_stem_vertical','otherside_portal_ns'];
async function proof(stock,pack,output) {
  const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'deeperdarker-'));
  try {
    fs.cpSync(path.join(stock,'deeperdarker'),path.join(scratch,'deeperdarker'),{recursive:true});
    fs.cpSync(path.join(pack,'deeperdarker'),path.join(scratch,'deeperdarker'),{recursive:true});
    for(const key of ['models/block/flower_pot_cross.json','models/block/honey_block.json',
      'textures/block/flower_pot.png','textures/block/dirt.png','textures/block/honey_block_side.png']) {
      const target=path.join(scratch,'minecraft',key);
      fs.mkdirSync(path.dirname(target),{recursive:true});
      fs.copyFileSync(path.join(stock,'minecraft',key),target);
    }
    const side=224,layers=[];
    for(const [i,name] of names.entries()) {
      for(const [j,source] of [stock,scratch].entries()) {
        const input=await raster(source,source,'deeperdarker:block/'+name,side);
        layers.push({input,left:(2*(i%3)+j)*side,top:Math.floor(i/3)*side});
      }
    }
    await sharp({create:{width:side*6,height:side*4,channels:4,background:'#293338'}})
      .composite(layers).png().toFile(output);
  } finally {
    fs.rmSync(scratch,{recursive:true,force:true});
  }
}
if(require.main===module)proof(...process.argv.slice(2));
