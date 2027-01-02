// Optional sample board. Render the seven featured packs first.
const fs=require('node:fs')
const {execFileSync}=require('node:child_process')
const {svg,group}=require('../Packs/moderndynamics/base.cjs')
process.chdir(__dirname)
const folders={
  "moderndynamics": "Packs/moderndynamics",
  "sophisticatedstorage": "Packs/sophisticatedstorage",
  "createthrusters": "Packs/createthrusters",
  "create_enchantment_industry": "Packs/create_enchantment_industry",
  "oritech": "Packs/oritech",
  "modern_industrialization": "Packs/modern_industrialization",
  "rechiseled": "Packs/rechiseled"
}
const records=new Map()
for(const [ns,folder] of Object.entries(folders)){
 for(const row of require('../'+folder+'/catalog.json'))records.set(ns+'/'+row.key,row)
}
const bg='#f2eee5',ink='#222433',rust='#963d28',rule='#cfc8b8',apricot='#efb276'
const storage='sophisticatedstorage',rc='rechiseled',gear='modern_industrialization',cei='create_enchantment_industry'
const dyn='moderndynamics',ct='createthrusters',ori='oritech'
const text=(x,y,s,n=16,c=ink,anchor='start',l=0,serif=false)=>
 '<text font-family="'+(serif?'DejaVu Serif':'DejaVu Sans')+'" font-size="'+n+'" fill="'+c+
 '" font-weight="bold" letter-spacing="'+l+'" text-anchor="'+anchor+'" x="'+x+'" y="'+y+'">'+s+'</text>'
const rect=(x,y,w,h,c,o=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" opacity="'+o+'"/>'
let defs='',ci=0
const source={}
const layouts={pieced:[5,1],vertical:[1,4],horizontal:[4,1],full:[8,6],simple:[4,4]}
function tile(ns,k,x=0,y=0,s=128){
 const key=ns+'/'+k,row=records.get(key)
 if(!row)throw Error(key)
 const [cols,layoutRows]=layouts[row.mcmeta?.fusion?.layout]||[1,row.height/row.width]
 const rows=cols===8&&row.height===row.width?8:layoutRows
 if(!source[key]){
  const data=fs.readFileSync('../'+folders[ns]+'/png/128/assets/'+ns+'/textures/'+k+'.png')
    .toString('base64')
  const id='a'+Object.keys(source).length
  defs+='<image id="'+id+'" width="'+cols+'" height="'+rows+'" xlink:href="data:image/png;base64,'+data+'"/>'
  source[key]=id
 }
 const id='crop'+ci++
 defs+='<clipPath id="'+id+'">'+rect(0,0,s,s,'white')+'</clipPath>'
 return group('translate('+x+' '+y+')','<g clip-path="url(#'+id+')"><use transform="scale('+s+
  ')" xlink:href="#'+source[key]+'"/></g>')
}
function cube(cx,y,size,ns,front,side=front,top=side){
 const plane=(t,k,filter,opacity)=>group('matrix('+t+')',
   [k].flat().map(n=>tile(ns,'block/'+n)).join('')+rect(0,0,128,128,filter,opacity))
 return group('translate('+cx+' '+y+') scale('+size/128+')',
   '<path d="M-128 181L0 125 128 181 152 196 16 257 -120 196Z" fill="#403648" opacity=".12"/>'+
   plane('1 .45 -1 .45 0 0',top,'#ffffff',.055)+plane('1 .45 0 1 -128 57.5',front,ink,.035)+
   plane('1 -.45 0 1 0 115',side,'#17102c',.28))
}
let body=rect(0,0,1440,932,bg)
body+=text(46,48,'ILLUSTRATIVE ART    /    03',15,rust,'start',2.6)+
 text(43,112,'Seven workshops',61,ink,'start',-2.5,true)+
 text(1394,58,'MINECRAFT JAVA    /    1.21.1',15,rust,'end',2)+
 text(1394,103,'3,124 textures    /    128x and 64x',23,ink,'end',-.4)+rect(46,143,1348,1,rule)
body+=text(46,179,'RECHISELED',15,rust,'start',2.2)+text(820,179,'STORAGE, BOOKS AND ORES',15,rust,'start',2.2)
const cubes=[
 ['Copper gears',rc,'copper_block_gears'],['Prismarine',rc,'dark_prismarine_woven'],
 ['Amethyst',rc,'amethyst_block_cut'],['Bone carving',rc,'bone_block_skull'],
 ['Oak barrel',storage,['limited_oak_barrel_3_top','gold_barrel_top'],['oak_barrel_side','gold_barrel_side']],
 ['Brass bookshelf',cei,'brass_bookshelf_side_1','brass_bookshelf_side_2','brass_bookshelf_top'],
 ['Uranium ore',ori,'deepslate_uranium_ore']
]
for(const [i,[label,...args]] of cubes.entries()){
 const x=133+195.5*i
 body+=cube(x,205,79,...args)+text(x,402,label,16,ink,'middle',-.2)
}
body+=rect(46,435,1348,1,rule)+rect(0,690,1440,242,ink)
const groups=[
 ['MODERN DYNAMICS',dyn,['extractor','filter','attractor','wrench']],
 ['SOPHISTICATED STORAGE',storage,['advanced_magnet_upgrade','advanced_alchemy_upgrade','storage_tool',
   'auto_smelting_upgrade']],
 ['CREATE THRUSTERS',ct,['complete_computation_mechanism','physics_staff','entity_launcher','upgrade_propulsion_4']],
 ['ORITECH',ori,['chainsaw','exo_helmet','jetpack','overcharged_crystal']],
 ['MODERN INDUSTRIALIZATION',gear,['diesel_mining_drill','advanced_motor','copper_wire','quantum_circuit']],
 ['CREATE ENCHANTMENT INDUSTRY',cei,['blazes_enchanting_handbook','experience_bucket','experience_cake',
   'apotheotic_affix_template']]
]
for(const [i,[label,ns,items]] of groups.entries()){
 const x=46+i%3*462,y=i<3?486:745
 body+=text(x,y,label,15,i<3?rust:apricot,'start',1.6)
 for(const [j,k] of items.entries())body+=tile(ns,'item/'+k,x+106*j,y+37,100)
}
const output=svg('<defs>'+defs+'</defs>'+body,1440,932)
  .replace('<svg ','<svg xmlns:xlink="http://www.w3.org/1999/xlink" ')
fs.writeFileSync('overview.svg',output)
execFileSync('inkscape',['overview.svg','--export-filename=Illustrated-Overview.png'])
