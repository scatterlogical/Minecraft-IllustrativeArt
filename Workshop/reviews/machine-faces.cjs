'use strict';
// Compare native overlay bindings against a staged set of MI casing sprites.
const fs=require('node:fs'),sharp=require('sharp'),assert=require('node:assert/strict');
const ns='extended_industrialization',root=process.argv[2]+'/assets/'+ns;
const mi='Packs/modern_industrialization/svg/assets/modern_industrialization/textures/block/';
const models=root+'/models/block/',owners=new Map();
const casing={lv:'basic_machine_hull',mv:'advanced_machine_hull',hv:'turbo_machine_hull',
  bronze:'bronze_machine_casing',steel:'steel_machine_casing',ev:'highly_advanced_machine_hull',
  bricked_bronze:'casings/bricked_bronze',bricked_steel:'casings/bricked_steel'};
let count=0;
for(const file of fs.readdirSync(models).sort()) {
  const data=JSON.parse(fs.readFileSync(models+file));
  const faces=data.default_overlays||data.overlays;
  if(!faces)continue;
  count++;
  const tier=data.casing.replace('modern_industrialization:','');
  for(const [name,key] of Object.entries(faces))if(key.startsWith(ns+':')) {
    const local=key.split(':block/')[1];
    if(!owners.has(local)||tier==='lv')owners.set(local,casing[tier]||tier);
    if(name.endsWith('_active'))assert(faces[name.slice(0,-7)]);
  }
}
async function inspect(size) {
  const path='out/'+ns+'/png/'+size+'/assets/'+ns+'/textures/block/';
  const files=fs.readdirSync(path,{recursive:true}).filter(f=>f.endsWith('.png')).sort();
  const layers=[],motion=[];
  function append(buffer,items,cols) {
    items.push({input:buffer,left:items.length%cols*size,top:Math.floor(items.length/cols)*size});
  }
  for(const file of files) {
    const key=file.slice(0,-4),input=path+file;
    const {width,height}=await sharp(input).metadata();
    assert.equal(width,size);
    if(key.startsWith('machines/'))assert(owners.has(key),key);
    let base=owners.get(key);
    if(base?.startsWith(ns+':'))base=path+base.split(':').pop()+'.png';
    else if(base)base=mi+base+'.svg';
    if(key.endsWith('_active'))assert(!fs.readFileSync(input).equals(fs.readFileSync(path+key.slice(0,-7)+'.png')));
    for(let top=0;top<height;top+=width) {
      const clip=await sharp(input).extract({left:0,top,width,height:width}).png().toBuffer();
      const image=base?await sharp(base).resize(size,size).composite([{input:clip}]).png().toBuffer():clip;
      if(!top)append(image,layers,10);
      if(height>width)append(image,motion,9);
    }
  }
  for(const [group,items,cols] of [['faces',layers,10],['motion',motion,9]]) {
    const create={width:cols*size,height:Math.ceil(items.length/cols)*size,channels:4,background:'#434750'};
    await sharp({create}).composite(items).png().toFile(process.argv[3]+group+size+'.png');
  }
  console.log(size,count,owners.size,files.length,motion.length);
}
inspect(128).then(()=>inspect(64));
