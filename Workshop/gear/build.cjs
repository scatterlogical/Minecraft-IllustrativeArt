// Generate every vector before starting either PNG export.
const fs=require('node:fs')
const path=require('node:path')
const manifest=JSON.parse(fs.readFileSync('pack.json','utf8'))
const namespace=manifest.namespace
const kit=require('./base.cjs')
const {paint:p,group,place,steel,wood,teal,linen,brass,mould,svg,cavity,neutral,inked}=kit
const tools=Object.assign({},...['tools','pair','ranged','wearable'].map(name=>require('./'+name+'.cjs')(kit)))
const parts=require('./parts.cjs')(kit)
const metals=require('./metals.cjs')(kit,parts)
const supplies={...metals,...require('./organic.cjs')(kit,parts),...require('./kits.cjs')(kit,parts,tools),
  ...require('./supplies.cjs')(kit,parts,tools,metals)}
const assembly={
  axe:'axe_head',pickaxe:'pickaxe_head',shovel:'shovel_head',hammer:'hammer_head',excavator:'excavator_head',
  mattock:'mattock_head',paxel:'paxel_head',hoe:'hoe_head',mace:'mace_core',prospector_hammer:'prospector_hammer_head',
  sickle:'sickle_blade',knife:'knife_blade',dagger:'dagger_blade',sword:'sword_blade',katana:'katana_blade',
  machete:'machete_blade',spear:'spear_tip',trident:'trident_prongs',saw:'saw_blade',shears:'shear_blades',
  arrow:'arrow_heads',bow:'bow_limbs',crossbow:'crossbow_limbs',slingshot:'slingshot_limbs',
  fishing_rod:'fishing_reel_and_hook',helmet:'helmet_plates',chestplate:'chestplate_plates',leggings:'leggings_plates',
  boots:'boot_plates',elytra:'elytra_wings',shield:'shield_plate',ring:'ring_shank',necklace:'necklace_chain',
  bracelet:'bracelet_band',tip:'tip',rod:'tool_rod'
}
const patterns={...parts.patterns}
const casts={}
const guides={}
const background=m=>p(m,[
  [2,'M9 16L99 7 115 19 120 105 108 118 20 121 7 110 12 88 7 82Z',4],
  [3,'M15 22L96 11 109 21 112 101 102 110 20 112Z'],
  [4,'M11 18L96 9 107 18 95 14 17 25 14 68Z M104 104L110 81 112 101 105 109 39 112Z'],
  [1,'M12 105L21 114 104 111 117 102 109 115 22 119Z M16 44L17 78 30 73 20 72Z']
])
supplies.template=background(wood)+p(linen,[
  [3,'M17 26L96 17 106 24 109 96 98 106 24 108Z'],
  [2,'M23 51L88 41 26 55Z M26 93L90 88 46 95Z M70 72L106 64 105 68Z'],
  [4,'M21 31L72 22 27 36 23 69Z']
])
supplies.template_board=background(wood)+p(wood,[
  [4,'M16 37L87 24 74 30Z M28 84L102 73 45 86Z'],[1,'M18 55L107 44 33 57Z M63 101L105 92 100 98Z']
])
const page='162232 19364e 23516a 2a6983 4d98ad 92cccf'.split(' ')
const chalk='152337 23627a 6cc2cf a5dfe3 d9f6e6 fffcef'.split(' ')
supplies.blueprint=background(page)+p(page,[
  [5,'M21 39L20 27 38 25 25 30Z M89 22L104 20 105 35 100 25Z M28 87L29 99 44 98 25 104Z '+
    'M88 99L103 97 102 86 108 99Z']
])
supplies.casting_base=mould
for(const [name,item] of Object.entries(tools)) {
  patterns[name]=item.part
  guides['equipment/'+name]=item.preview
  guides['parts/'+assembly[name]]=item.part
  for(const [pose,art] of Object.entries(item.variants||{})) guides['poses/'+name+'-'+pose]=art
  const l=item.layers
  if(l['broken/main_generic_hc'] && !item.variants?.broken) {
    guides['poses/'+name+'-broken']=[l.rod_generic_hc,l.grip_wool,l['broken/main_generic_hc'],
      l['broken/binding_generic']||l.binding_generic,l['broken/_highlight']].join('')
  }
}
for(const [name,shape] of Object.entries(patterns)){
  const glyph=place(25,24,78,inked(shape,chalk))
  supplies['blueprint_'+name]=glyph
  guides['blueprints/'+name]=supplies.blueprint+glyph
  guides['templates/'+name]=supplies.template+glyph
  if(assembly[name]){
    const stamp=place(12,10,104,shape)
    casts[assembly[name]+'_cast']=mould+group('translate(0 3)',inked(stamp,brass.map(()=>'ffdc79')))+inked(stamp,cavity)
  }
}
guides['poses/blueprint-book']=supplies.blueprint_book_cover+supplies.blueprint_book_pages+supplies.blueprint_book_deco
const inventory=fs.readFileSync('items.txt','utf8').trim().split(/\r?\n/)
const helpers=['blank','dummy_icon_main','part/dummy_icon_main','todo','error','temp_model_overlay']
const omit=[...helpers,'trident/model','shield_base']
const keys=[]
const dimensions={}
const alignment=namespace==='silentgear'?require('../../Packs/silentgear/alignment.json'):{}
const aligned=new Set()
const shared=require('../blocks/recipes.cjs').recipes(namespace)
function save(name,body,w=128,h=w,mcmeta) {
  if(name.startsWith('studies/') && namespace!=='silentgear')return
  if(name.startsWith('assets/') && !name.startsWith('assets/'+namespace+'/'))return
  if(dimensions[name])throw new Error('Duplicate '+name)
  const key=name.slice(('assets/'+namespace+'/textures/').length)
  if(name.startsWith('assets/')&&alignment[key]){
    const paint=require('../alignment/index.cjs')
    const tools=require('../fittings.cjs')(require('../base.cjs'))
    const replacement=paint(tools,namespace,key,alignment[key])
    body=replacement.body
    w=replacement.w
    h=replacement.h
    aligned.add(key)
  }
  if(name.startsWith('assets/')&&shared.has(key)){
    const replacement=shared.get(key).art
    body=replacement.body
    w=replacement.w??128
    h=replacement.h??w
    mcmeta=replacement.mcmeta
    shared.delete(key)
  }
  const scale=name.includes('/textures/gui/')?4:
    /textures\/(models|entity)\/|item\/(trident\/model|shield_base)$/.test(name)?8:1
  dimensions[name]={width:w*scale,height:h*scale,mcmeta}
  if(!body) throw new Error('No drawing for '+name)
  const dest=path.join('svg',name+'.svg')
  fs.mkdirSync(path.dirname(dest),{recursive:true})
  const document=svg(body,w,h)
  fs.writeFileSync(dest,aligned.has(key)||key.startsWith('block/')?
    document.replace('<svg ','<svg xmlns:xlink="http://www.w3.org/1999/xlink" '):
    document)
  keys.push(name)
}
for(const key of inventory){
  const [ns,item]=key.split('/textures/item/')
  if(omit.includes(item))continue
  const [id,...rest]=item.split('/')
  const layer=rest.join('/')
  let drawing
  if(ns==='sgearmetalworks' && id==='silentgear') drawing=casts[layer]
  else if(id==='part'){
    const body=parts.extras[layer]
    drawing=layer==='coating_jar'?body:neutral(body)
  }else if(layer && tools[id]){
    const art=tools[id].layers[layer]
    drawing=/^(broken\/)?(arrow(_\d)?|charged_.*|sight|line|rod_iron|turtle)$/.test(layer)?art:neutral(art)
  }else drawing=supplies[item]
  save('assets/'+key,drawing)
}
for(const [name,body] of Object.entries(guides))save('studies/'+name,body)
for(const key of [...shared.keys()])save('assets/'+namespace+'/textures/'+key)
for(const moduleName of ['armour','entity','interface']){
  const additional=require('./'+moduleName+'.cjs')(kit)
  for(const [key,{body,w,h,mcmeta}] of Object.entries(additional)){
    save(key.startsWith('studies/')?key:'assets/'+key,body,w,h,mcmeta)
  }
}
if(shared.size)throw Error('Stale gear recipe '+[...shared.keys()])
if(aligned.size!==Object.keys(alignment).length)throw Error('Stale UV repair')
const rest=fs.readFileSync('more.txt','utf8').trim().split(/\r?\n/)
const expected=[...inventory.filter(x=>!helpers.includes(x.split('/item/')[1])),
  ...rest.filter(x=>!(/\/frames\/|\/todo$|\/armor\/empty$|\/color_palettes\//.test(x)))]
for(const key of expected)if(!dimensions['assets/'+key])throw new Error('Missing '+key)
if(keys.filter(x=>x.startsWith('assets/')).length!==expected.length)throw new Error('Inventory mismatch')
fs.writeFileSync('dimensions.json',JSON.stringify(dimensions,null,2)+'\n')
fs.writeFileSync('drawings.txt',keys.join('\n')+'\n')
fs.writeFileSync('assembly.json',JSON.stringify(assembly,null,2)+'\n')
console.log('Generated',keys.length,'SVGs')
