'use strict';
// node Workshop/reviews/twilight-parents.cjs EXTRACTED_ASSETS OUTPUT PROOFS
// Supply the vanilla reference under EXTRACTED_ASSETS/minecraft and the mod under EXTRACTED_ASSETS/twilightforest.
// Run the named models against both sets of art. Use only a temporary lookup tree for the reference textures.
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const sharp=require('sharp');
const {raster,resolve}=require('./model-check.cjs');
const [assets,folder,proof]=process.argv.slice(2).map(arg=>path.resolve(arg));
const read=file=>JSON.parse(fs.readFileSync(path.join(assets,'twilightforest',file+'.json'),'utf8'));
const cases=[];
const recipes=require('../blocks/recipes.cjs').recipes('twilightforest',undefined,'stream');
const prefix='twilightforest:block/';
const scene=(title,parts)=>cases.push({title,parts});

for(const mask of [0,63,21]) {
  const selected=read('blockstates/chiseled_canopy_bookshelf').multipart.filter(({when})=>{
    const test=when.AND?.[0]??when;
    if(test.facing!=='north')return false;
    return Object.entries(test).every(([key,value])=>key==='facing'||!!(mask&(1<<Number(key[5])))===(value==='true'));
  });
  if(selected.length!==7)throw Error('Slot count');
  // North has no rotation, so the UV lock is an identity.
  scene('shelf '+mask,selected.map(({apply})=>({model:apply.model})));
}
for(const directions of [[],['east','west'],['north','east'],['north','east','south','west']]) {
  const selected=read('blockstates/canopy_window_pane').multipart.filter(({when})=>!when||
    Object.entries(when).every(([key,value])=>directions.includes(key)===(value==='true')));
  if(selected.length!==5)throw Error('Pane count');
  scene('window '+directions.join(','),selected.map(({apply})=>apply));
}
for(const name of ['mushgloom','sorting','twilight_oak','transformation','rainbow_oak',
  'hollow_oak','mining','canopy']) {
  const key='potted_'+name+(name==='mushgloom'?'':'_sapling');
  scene(key,[{model:prefix+key}]);
}
for(const name of ['boss_spawner','sinister_spawner']) {
  const model=prefix+name;
  const stock=resolve(assets,model);
  if(stock.elements.some(e=>Object.values(e.faces).some(f=>f.texture==='#all')))throw Error('Recheck '+name);
  const override=recipes.get('block/'+name).art.models[name];
  if(override.parent!=='minecraft:block/cube_all'||override.render_type!=='minecraft:cutout'||
    override.textures.all!==model)throw Error('Spawner layer or material changed');
  const cube=resolve(assets,'minecraft:block/cube');
  const sides=Object.keys(cube.elements[0].faces);
  const textures=Object.fromEntries(sides.map(side=>[side,override.textures.all]));
  const definition={...cube,textures};
  cases.push({title:name,parts:[{model}],replacement:[{model,definition}]});
}
async function compare(root) {
  const trees=[assets];
  for(const size of [128,64]) {
    const base=path.join(root,String(size));
    fs.mkdirSync(base);
    fs.symlinkSync(path.join(assets,'minecraft'),path.join(base,'minecraft'),'dir');
    fs.symlinkSync(path.join(folder,'png',String(size),'assets/twilightforest'),path.join(base,'twilightforest'),'dir');
    trees.push(base);
  }
  const layers=[],side=188;
  for(const [i,{title,parts,replacement}]of cases.entries()) {
    for(const [j,tree]of trees.entries()) {
      const input=await raster(assets,tree,j&&replacement?replacement:parts,side);
      if((await sharp(input).stats()).channels[3].max===0)throw Error('Empty model '+title);
      layers.push({input,left:side*(3*(i%3)+j),top:side*Math.floor(i/3)});
    }
  }
  const create={width:9*side,height:Math.ceil(cases.length/3)*side,channels:4,background:'#354651'};
  fs.mkdirSync(proof,{recursive:true});
  await sharp({create}).composite(layers).png().toFile(path.join(proof,'parents.png'));
  console.log(cases.map(c=>c.title));
}
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'twilight-review-'));
compare(scratch).finally(()=>fs.rmSync(scratch,{recursive:true})).catch(e=>{console.error(e);process.exitCode=1;});
