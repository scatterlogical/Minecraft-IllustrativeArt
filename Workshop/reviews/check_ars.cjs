'use strict';
// node check_ars.cjs extracted/assets built/assets proofs-dir [size]
const fs=require('node:fs');
const path=require('node:path');
const sharp=require('sharp');
const {raster}=require('./model-check.cjs');
const {geometry}=require('./geo-check.cjs');
const {model}=require('../../Packs/ars_nouveau/devices.cjs');
const inputs=require('../../Packs/ars_nouveau/model-inputs.json');
const {recipes}=require('../blocks/recipes.cjs');
const ns='ars_nouveau',id=ns+':block/';
async function run(root,assets,destination,side=192) {
  const stock=path.join(root,ns);
  const read=file=>JSON.parse(fs.readFileSync(path.join(stock,file+'.json')));
  const block=key=>read('models/block/'+key);
  const closed=recipes(ns).get('block/scry_crystal_closed');
  const correction=closed.art.models.scryers_crystal_closed;
  const states=read('blockstates/scryers_crystal').variants;
  for(const [test,variant] of Object.entries(states)) {
    const texture=test.includes('being_viewed=true')?'occupied':'closed';
    if(variant.model!==id+'scryers_crystal_'+texture)throw Error(test);
    const base=block(variant.model.slice(id.length));
    const active=texture==='occupied'?base:correction;
    if(active.textures[1]!==id+'scry_crystal_'+texture)throw Error('Incorrect image '+test);
  }
  const pairs=[];
  for(const key of Object.keys(inputs.masks)) {
    let layout=model(key);
    if(key.startsWith('archfruit/'))continue;
    if(key.startsWith('scry_crystal_'))layout=key.replace('scry_', 'scryers_');
    if(key.endsWith('_sbed'))layout=key;
    if(key==='polished_sourcestone_sconce')layout='polished_sconce';
    const geo='geo/'+layout+'.geo';
    if(layout!=='planarium_dimension'&&fs.existsSync(path.join(stock,geo+'.json'))) {
      pairs.push([key,geometry(read(geo),id+key)]);
    } else {
      const obj=block(layout);
      if(key==='scry_crystal_closed') {
        const parent=block(correction.parent.slice(id.length));
        pairs.push([key,{...parent,textures:correction.textures},obj]);
      } else pairs.push([key,obj]);
    }
  }
  for(const name of ['archwood_grate','gold_grate','sourcestone_grate','smooth_sourcestone_grate',
    'spell_prism','source_jar/source_jar50','source_jar/source_jar100','potion_jar/potion_jar100',
    'wixie_cauldron_full',...fs.readdirSync(path.join(stock,'models/block/archfruit')).filter(k=>k.endsWith('.json'))
      .map(k=>'archfruit/'+k.slice(0,-5))])pairs.push([name,block(name)]);
  const dim=read('geo/planarium_dimension.geo')['minecraft:geometry'][0];
  const visible={...dim,bones:dim.bones.filter(b=>b.name!=='VoxelShapes')};
  pairs.push(['planarium_dimension',geometry({'minecraft:geometry':[visible]},id+'planarium')]);
  const columns=4,n=Number(side),span=columns*4;
  fs.mkdirSync(destination,{recursive:true});
  for(let start=0;start<pairs.length;start+=span) {
    const overlay=[],selection=pairs.slice(start,start+span);
    for(const [i,[name,definition,old]] of selection.entries()) {
      for(const [j,dir] of [root,assets].entries()) {
        const input=await raster(root,dir,[{definition:j===0&&old?old:definition,model:name}],n);
        const info=await sharp(input).stats();
        if(!info.channels[3].max)throw Error('Empty projection '+name);
        overlay.push({input,left:((i%columns)*2+j)*n,top:Math.floor(i/columns)*n});
      }
    }
    const create={width:columns*2*n,height:n*Math.ceil(selection.length/columns),channels:3,background:'#76757d'};
    const file=path.join(destination,'ars-'+start/span);
    await sharp({create}).composite(overlay).png().toFile(file+'.png');
    fs.writeFileSync(file+'.txt',selection.map(([name])=>name).join('\n')+'\n');
  }
  console.log(pairs.length,'stock / current projections and',Object.keys(states).length,'state bindings');
}
if(require.main===module)run(...process.argv.slice(2));
