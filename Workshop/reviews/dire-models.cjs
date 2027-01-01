'use strict';
// Run with original assets or that tree overlaid with a finished archive.
const fs=require('node:fs'),path=require('node:path'),sharp=require('sharp');
const {resolve,raster}=require('./model-check.cjs');
const [assets,target,size='128']=process.argv.slice(2);
const root=path.join(assets,'justdirethings');
const read=f=>JSON.parse(fs.readFileSync(path.join(root,f+'.json'),'utf8'));
const cube=resolve(assets,'minecraft:block/cube');
const results=[];
const id='justdirethings:block/';
function pose(entry,step=0) {
  const info=read('models/block/'+entry.model.slice(id.length));
  const part={...entry,missing:'qa:missing',step};
  if(info.elements)return part;
  const {all,side,front,top,bottom}=info.textures;
  if(!['minecraft:block/orientable_with_bottom','minecraft:block/cube_all'].includes(info.parent)) {
    throw Error(info.parent);
  }
  const textures={north:all||front,south:all||side,east:all||side,west:all||side,up:all||top,down:all||bottom};
  return {...part,definition:{...cube,textures}};
}
const variants=name=>read('blockstates/'+name).variants;
for(const name of ['energytransmitter','experienceholder','itemcollector']) {
  for(const [j,v]of Object.values(variants(name)).entries())results.push(pose(v,j));
}
for(const kind of ['coal_t1','coal_t2','coal_t3','coal_t4','ferricore','blazegold','celestigem','eclipsealloy']) {
  results.push(pose({model:id+'raw_'+kind+'_ore'}));
}
for(const n of fs.readdirSync(path.join(root,'blockstates')).sort()) {
  const key=n.slice(0,-5);
  if(!/^(blockbreaker|blockswapper|blockplacer|sensor|clicker|dropper|fluidcollector|fluidplacer|generator)/.test(key)){
    continue;
  }
  const options=Object.entries(variants(key));
  const chosen=options.filter(([v])=>v.includes('facing=up')||v==='');
  for(const [,v]of chosen.length?chosen:[options[0]])results.push(pose(v,3));
}
for(const key of ['inventory_holder','playeraccessor','paradoxmachine'])results.push(pose({model:id+key}));
(async()=>{
  const side=Number(size),layers=[],missing=[];
  for(const [i,part]of results.entries()) {
    const input=await raster(assets,assets,[part],side);
    layers.push({input,left:i%8*side,top:Math.floor(i/8)*side});
    const pixels=await sharp(input).ensureAlpha().raw().toBuffer();
    let count=0;
    for(let j=0;j<pixels.length;j+=4)if(pixels[j]>146&&pixels[j+1]===0&&pixels[j]===pixels[j+2])count++;
    if(count)missing.push([i,count]);
  }
  const create={width:8*side,height:Math.ceil(results.length/8)*side,channels:4,background:'#37434b'};
  await sharp({create}).composite(layers).png().toFile(target);
  console.log(results.length,'poses. Magenta marker pixels by pose',JSON.stringify(missing));
})();
