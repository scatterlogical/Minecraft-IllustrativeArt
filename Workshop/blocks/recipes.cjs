'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const root=path.resolve(__dirname,'../..');
const library=path.join(root,'BlockGenerators');
const hash=value=>createHash('sha256').update(value).digest('hex');
const digests=new Map();
function sourceHash(file) {
  if(!digests.has(file)) digests.set(file,hash(fs.readFileSync(file)));
  return digests.get(file);
}
const relative=file=>path.relative(root,file).split(path.sep).join('/');

function dependencies(files) {
  const seen=new Set();
  function visit(mod) {
    if(!mod||seen.has(mod.filename)) return;
    seen.add(mod.filename);
    for(const child of mod.children) visit(child);
  }
  for(const file of files) visit(require.cache[file]);
  return [...seen].filter(file=>file.startsWith(library+path.sep)).sort();
}

function draw(file,key,entry) {
  const {draw:render,composition,...checks}=entry;
  const inputs=new Set(),materials=new Set();
  function use(name) {
    if(!/^(?:[a-z0-9_-]+\/)*[a-z0-9_-]+$/.test(name)) throw Error('Invalid generator '+name);
    const source=require.resolve(path.join(library,name+'.cjs'));
    inputs.add(source);
    return require(source);
  }
  function material(name,options) {
    materials.add(name);
    return use('materials')(name,options);
  }
  function tile(name,options) {
    const spec=material(name,options);
    return use(spec.generator)(spec.options);
  }
  const sheet=require('./sheet.cjs');
  const result=render({tile,material,use,sheet},key);
  const art=typeof result==='string'?{body:result}:result;
  if(!art?.body||typeof art.body!=='string'||/NaN|undefined|Infinity|<script|<image/.test(art.body)) {
    throw Error('Invalid shared drawing '+key);
  }
  if(composition) {
    const {w=128,h=w,mcmeta={},fixedResolution=false}=art;
    const {animation,fusion}=mcmeta;
    if(animation) {
      checks.animation=animation;
      const side=Math.min(w,h);
      const fw=animation.width??(animation.height?w:side);
      const fh=animation.height??(animation.width?h:side);
      checks.frameCount=w/fw*(h/fh);
      if(fixedResolution) checks.fixedResolution=true;
    }
    if(fusion) {
      const layout=fusion.layout||'full';
      checks.layout=layout[0].toUpperCase()+layout.slice(1);
      checks.blankCells=art.blankCells||[];
    }
  }
  if(!inputs.size) throw Error('No shared component used for '+key);
  if(!['opaque','cutout','translucent','blank','sheet','mapped'].includes(checks.alpha)) {
    throw Error('Missing or invalid alpha contract for '+key);
  }
  const allowed=['alpha','state','repeat','distinct','animation','layout','maskLike','blankCells',
    'original','frameCount','borders','fixedResolution'];
  if(checks.animation&&(!Number.isInteger(checks.frameCount)||checks.frameCount<1)) {
    throw Error('Specify frameCount for '+key);
  }
  if(checks.alpha==='blank') art.blankCells=[0];
  if(checks.borders&&!checks.layout) throw Error('Border check needs layout '+key);
  if(checks.blankCells&&!checks.layout) throw Error('Blank cells need layout '+key);
  if(checks.layout&&art.mcmeta?.fusion) art.blankCells=checks.blankCells||[];
  for(const field of Object.keys(checks)) if(!allowed.includes(field)) throw Error(key+' unknown check '+field);
  if(checks.state||checks.distinct) use('extension/uv');
  if(checks.layout) use('extension/layouts');
  const sources=dependencies(composition?[...inputs]:[...inputs,file]);
  const digest=hash(JSON.stringify([art,checks,...sources.map(f=>[relative(f),sourceHash(f)])]));
  const trace={sources:sources.map(relative),materials:[...materials].sort(),checks,digest};
  return {art,trace,composition};
}

function recipes(ns,available,mode) {
  const file=path.join(root,'Packs',ns,'block-recipes.cjs');
  const records=new Map();
  if(!fs.existsSync(file)) return records;
  const connected=ns==='mekanism'||ns==='mekanismgenerators';
  const extra=path.join(root,'Packs',ns,'placed-textures.json');
  const bindings=fs.existsSync(extra)?require(extra):{};
  if(fs.existsSync(extra)&&(!bindings||typeof bindings!=='object'||Array.isArray(bindings)||
      !Object.keys(bindings).length))throw Error('Expected placed texture mapping for '+ns);
  for(const [key,source] of Object.entries(bindings)) {
    if(!/^[a-z0-9_-][a-z0-9_./-]*$/.test(key)||key.includes('..')||key.endsWith('/')||key.endsWith('.png')||
        typeof source!=='string'||!source.trim())throw Error('Invalid placed texture '+ns+':'+key);
  }
  const definitions=require(file);
  if(!Array.isArray(definitions)||!definitions.length) throw Error('Expected recipes for '+ns);
  for(const {key,...entry} of definitions) {
    const placed=ns==='powah'&&/^model\/tile\/[a-z0-9_./-]+$/.test(key);
    const overlay=ns==='refurbished_furniture'&&
      ['misc/electricity_nodes','misc/powerable_area','misc/unpowerable_area'].includes(key);
    const prop=ns==='merrymaking'&&(['item/apple','item/berry_string','item/mint_cocoa',
      'item/mug','item/potato_carrots'].includes(key)||
      /^item\/gift_bow(_cyan|_green|_magenta|_white|_yellow)?$/.test(key));
    const valid=placed||overlay||prop||Object.hasOwn(bindings,key)||
      /^blocks?\/[a-z0-9_./-]+$/.test(key)||(connected&&/^ctm\/[a-z0-9_./-]+$/.test(key));
    if(!valid||key.includes('..')||records.has(key)||
        (available&&!available.has(key))) throw Error('Stale or duplicate block recipe '+ns+':'+key);
    if(mode==='stream') {
      records.set(key,{composition:entry.composition,get art(){return draw(file,key,entry).art;}});
    } else {
      const record=draw(file,key,entry);
      if(mode==='plan') delete record.art;
      records.set(key,record);
    }
  }
  for(const key of Object.keys(bindings)) {
    if(!records.has(key))throw Error('Missing placed drawing '+ns+':'+key);
  }
  return records;
}

function legacy(ns,keys,drawings) {
  for(const [key,{art}] of recipes(ns,new Set(keys))) {
    if(drawings[key]?.skip) throw Error('Native block '+ns+':'+key);
    drawings[key]=art;
  }
}

if(require.main===module) {
  const output={};
  for(const ns of fs.readdirSync(path.join(root,'Packs'))) {
    const entries=recipes(ns,undefined,'plan');
    if(entries.size) output[ns]=Object.fromEntries([...entries].map(([key,value])=>[key,value.trace]));
  }
  process.stdout.write(JSON.stringify(output));
}
module.exports={recipes,legacy};
