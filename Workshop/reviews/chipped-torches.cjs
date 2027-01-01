'use strict';
// Arguments: original JAR assets with vanilla model parents, the same tree overlaid with the ZIP, proof PNG.
// Pass only the first path and an output PNG to inspect the unmodified models.
const fs=require('node:fs'),path=require('node:path'),sharp=require('sharp'),assert=require('node:assert/strict');
const {resolve,bind,raster}=require('./model-check.cjs');
const [base,overlay,result]=process.argv.slice(2);
const root=result?overlay:base;
const read=(dir,name)=>JSON.parse(fs.readFileSync(path.join(dir,'chipped',name+'.json'),'utf8'));
const resources=new Map(),cells=[];
let faces=0,holes=0,count=0;
const states=fs.readdirSync(path.join(base,'chipped/blockstates')).filter(n=>n.endsWith('_torch.json')).sort();
assert.equal(states.length,28);
async function inspect(name) {
  const file='blockstates/'+name;
  const red=name.includes('_redstone_');
  const source=read(base,file).variants;
  const replacements=result&&red?read(root,file).multipart:null;
  for(const [properties,original] of Object.entries(source)) {
    const state=properties?Object.fromEntries(properties.split(',').map(part=>part.split('='))):{};
    const applies=replacements?replacements.filter(({when})=>
      Object.entries(when).every(([k,v])=>state[k]===v)).map(p=>p.apply):[original];
    assert.equal(applies.length,1);
    const item=applies[0],active=!!result&&state.lit==='true';
    assert.equal(original.y||0,item.y||0);
    assert.equal(original.model+(active?'_on':''),item.model);
    const drawing=resolve(root,item.model);
    const originalArt=read(base,'models/block/'+name).textures.torch;
    const actual=originalArt+(active?'_on':'');
    assert.equal(drawing.textures.torch,actual);
    const held=name.replace('_wall_torch','_torch');
    assert.equal(read(base,'models/item/'+held).textures.layer0,originalArt);
    for(const part of drawing.elements)for(const face of Object.values(part.faces)) {
      if(bind(drawing.textures,face.texture)!==actual)continue;
      if(!resources.has(actual)) {
        const file=path.join(root,'chipped/textures',actual.split(':')[1]+'.png');
        resources.set(actual,await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true}));
      }
      const {info,data}=resources.get(actual);
      const [l,t,r,b]=face.uv.map(k=>Math.round(k*info.width/16));
      let lost=false;
      for(let y=Math.min(t,b);y<Math.max(t,b);y++)for(let x=Math.min(l,r);x<Math.max(l,r);x++) {
        if(data[4*(x+y*info.width)+3]<128)lost=true;
      }
      if(lost)holes++;
      faces++;
    }
    const input=await raster(root,root,[item],128);
    cells.push({input,left:count%10*128,top:Math.floor(count/10)*128});
    count++;
  }
}
(async()=>{
  for(const state of states)await inspect(state.slice(0,-5));
  console.log({count,faces,holes,textures:resources.size});
  assert.equal(count,95);
  if(result) {
    assert.equal(holes,0);
    assert.equal(resources.size,19);
  }
  const create={width:1280,height:128*Math.ceil(count/10),channels:4,background:'#36414a'};
  await sharp({create}).composite(cells).png().toFile(result||overlay);
})();
