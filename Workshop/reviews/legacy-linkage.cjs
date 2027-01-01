'use strict';
// Verify already rendered PNGs or check them as a last step of legacy-raster.cjs.
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const sharp=require('sharp');
const {createHash}=require('node:crypto');
const digest=data=>createHash('sha256').update(data).digest('hex');
const substitutions=[['_active',''],['_on','_off'],['_on',''],['_powered','_unpowered'],
  ['_powered',''],['_powered','_on']];
async function check(ns,output,records){
  const rasters={};
  let pairs=0,strips=0;
  for(const [key,entry] of Object.entries(records)){
    rasters[key]=[entry[128],entry[64]];
    for(const [suffix,replacement] of substitutions){
      if(!key.endsWith(suffix))continue;
      const other=records[key.slice(0,-suffix.length)+replacement];
      if(!other)continue;
      for(const size of [128,64])assert.notEqual(entry[size][2],other[size][2],key+' state repeated at '+size);
      pairs++;
    }
    for(const size of [128,64]){
      const filename=path.join(output,'png',String(size),'assets',ns,'textures',key+'.png');
      const png=fs.readFileSync(filename);
      const [width,height,expected]=entry[size];
      assert.equal(digest(png),expected,'Stale raster '+filename);
      const strip=height>width&&height%width===0&&ns!=='rechiseled';
      const plant=ns==='oritech'&&/^block\/(wither_crop_block_stage\d|uranium_crystal)$/.test(key);
      if(!strip&&!plant)continue;
      const data=await sharp(png).ensureAlpha().raw().toBuffer();
      if(strip){
        const bytes=width*width*4;
        const frames=new Set();
        for(let i=0;i<data.length;i+=bytes)frames.add(digest(data.subarray(i,i+bytes)));
        assert(frames.size>1,'No visible change between frames in '+filename);
        if(size===128)strips++;
      }
      if(plant){
        const ground=data.subarray(-width*4);
        const rooted=ground.some((v,i)=>i%4===3&&v>=128);
        assert(rooted,'Floating '+filename);
      }
    }
  }
  console.log(ns,Object.keys(records).length,pairs,strips,digest(JSON.stringify(rasters)));
}
module.exports=check;
if(require.main===module)(async()=>{
  const [directory,...names]=process.argv.slice(2);
  assert(directory&&names.length);
  const approved=require('../../Backlog/existing.json');
  for(const ns of names){
    assert(approved.includes(ns));
    const records=JSON.parse(fs.readFileSync(path.join(directory,ns+'-render.json')));
    await check(ns,directory,records);
  }
})();
