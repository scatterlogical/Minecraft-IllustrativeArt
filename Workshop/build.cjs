const fs=require('node:fs')
const path=require('node:path')
const kit=require('./fittings.cjs')(require('./base.cjs'))
const out=path.resolve(process.argv[2])
const entries=JSON.parse(fs.readFileSync(path.join(out,'selection.json'),'utf8'))
const rows=[],overrides=[]
const folderOverride=path.join(out,'fusion-overrides')
fs.mkdirSync(folderOverride,{recursive:true})
for(const {ns,name,keys} of entries){
  const folder=path.join(__dirname,'..','Packs',ns)
  const moduleFile=path.join(folder,'art.cjs')
  const render=fs.existsSync(moduleFile)?require(moduleFile)(kit):()=>null
  const additional=new Map()
  const families=['guiart','uvart','details','alignment','accents','direct','skins','panels']
  for(const family of families){
    const source=path.join(folder,family+'.json')
    if(!fs.existsSync(source))continue
    const paint=require('./'+(family==='panels'?'guiart':family)+'/index.cjs')
    for(const [key,recipe] of Object.entries(require(source))){
      if(additional.has(key))throw Error('Repeated recipe '+ns+':'+key)
      additional.set(key,()=>paint(kit,ns,key,recipe))
    }
  }
  const mapping=path.join(__dirname,'..','Packs',ns,'controls.json')
  const controls=fs.existsSync(mapping)?require(mapping):{}
  const surfaceFile=path.join(__dirname,'..','Packs',ns,'surfaces.cjs')
  const index=path.join(__dirname,'..','Packs',ns,'surfaces.json')
  const surfaces=fs.existsSync(index)?require(index):{}
  const surface=fs.existsSync(index)?require(surfaceFile):null
  const rulesFile=path.join(__dirname,'..','Packs',ns,'behaviour.json')
  const rules=fs.existsSync(rulesFile)?require(rulesFile):{}
  const available=new Set(keys)
  for(const key of Object.keys(rules)){
    if(!available.has(key))throw Error('Stale texture behaviour '+ns+':'+key)
    if(rules[key]==='sheet'&&!rules[key.slice(0,-4)])throw Error('Orphan CTM sheet '+key)
    if(['SOLID','CUTOUT'].includes(rules[key])&&rules[key+'_ctm']!=='sheet')throw Error('Missing sheet '+key)
  }
  const effects=path.join(__dirname,'..','Packs',ns,'particles.json')
  const particles=fs.existsSync(effects)?require(effects):{}
  for(const key of Object.keys(particles)){
    if(!key.startsWith('particle/')||!available.has(key))throw Error('Unexpected particle '+ns+':'+key)
  }
  for(const key of Object.keys(surfaces)){
    if(!/^(entity|entities|models?\/armor|armor)\//.test(key)||!available.has(key)){
      throw Error('Unexpected UV sheet '+ns+':'+key)
    }
  }
  for(const key of Object.keys(controls)){
    if(!key.startsWith('gui/sprites/')||!available.has(key))throw Error('Unexpected GUI control '+ns+':'+key)
  }
  for(const key of additional.keys()){
    if(!available.has(key)||[controls,surfaces,particles].some(group=>Object.hasOwn(group,key))){
      throw Error('Invalid additional recipe '+ns+':'+key)
    }
  }
  const playbackFile=path.join(folder,'playback.json')
  const playback=fs.existsSync(playbackFile)?require(playbackFile):{}
  for(const key of Object.keys(playback)){
    if(!available.has(key))throw Error('Stale animation '+ns+':'+key)
  }
  const shared=require('./blocks/recipes.cjs').recipes(ns,available,'stream')
  for(const key of shared.keys()){
    if(shared.get(key).composition)continue
    if(additional.has(key)||rules[key]||Object.hasOwn(playback,key)){
      throw Error('Remove competing block recipe or metadata '+ns+':'+key)
    }
  }
  for(const key of keys){
    if(!/^[a-z0-9_./-]+$/.test(key)||key.includes('..')||key.startsWith('/'))throw Error(key)
    const composed=shared.get(key)?.composition
    const rule=composed?null:rules[key]
    const base=shared.has(key)?shared.get(key).art:additional.has(key)?additional.get(key)():
      Object.hasOwn(particles,key)?require('./particles.cjs')(key,particles[key]):
      Object.hasOwn(controls,key)?require('./actions.cjs')(controls[key]):
      Object.hasOwn(surfaces,key)?surface(key,surfaces[key]):render(key,rule)
    const art=rule&&typeof rule!=='string'?
      require('./behaviour.cjs')(key,rule,base,surface,surfaces[key]):base
    if(rule&&!art?.mcmeta&&!art?.companion)throw Error('Unapplied texture behaviour '+key)
    if(!art)throw Error('Missing '+ns+':'+key)
    if(!composed&&Object.hasOwn(playback,key)){
      if(!art.mcmeta?.animation)throw Error('Expected animation '+ns+':'+key)
      art.mcmeta={...art.mcmeta,animation:playback[key]}
    }
    const {body,w=128,h=w,mcmeta}=typeof art==='string'?{body:art}:art
    if(!body||/NaN|undefined|Infinity|<script|<image/.test(body))throw Error(ns+' '+key)
    if(w%2||h%2||w<=0||h<=0)throw Error('Invalid size '+ns+' '+key)
    if(shared.has(key)&&art.fusion){
      const {body,w,h,mcmeta,blankCells}=art.fusion
      if(!body||/NaN|undefined|Infinity|<script|<image/.test(body)||
          mcmeta?.fusion?.type!=='fusion:connecting')throw Error('Invalid Fusion override '+key)
      const target=path.join(folderOverride,'svg/assets',ns,'textures',key+'.svg')
      fs.mkdirSync(path.dirname(target),{recursive:true})
      fs.writeFileSync(target,kit.svg(body,w,h))
      overrides.push({ns,name,key,width:w,height:h,mcmeta,blankCells})
    }
    const file=path.join(out,'svg/assets',ns,'textures',key+'.svg')
    const svg=kit.svg(body,w,h).replace('<svg ','<svg xmlns:xlink="http://www.w3.org/1999/xlink" ')
    fs.mkdirSync(path.dirname(file),{recursive:true})
    fs.writeFileSync(file,svg)
    rows.push({ns,name,key,width:w,height:h,mcmeta,companion:art.companion,
     fixedResolution:art.fixedResolution,blankCells:art.blankCells,models:art.models,
     sharedItemModel:art.sharedItemModel,blockstates:art.blockstates})
  }
}
fs.writeFileSync(path.join(out,'catalog.json'),JSON.stringify(rows,null,2)+'\n')
fs.writeFileSync(path.join(folderOverride,'catalog.json'),JSON.stringify(overrides))
console.log('Generated',rows.length,'SVGs')
