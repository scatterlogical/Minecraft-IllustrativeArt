// Create track surfaces use separate UV bands for sleeper sides, rail sides and rail heads.
// The mip plane spans both sleepers, including the open gap between them.
module.exports=kit=>{
 const f=require('./finishes.cjs')(kit)
 const {at,plate,board,rot,repeat,fill,pin,ring,gem,place}=f
 const {s,b,d,v,h,t}=f.c
 const woods={...f.timber,ash:'dcc193',aspen:'ecd5b4',blackwood:'3c2930',chestnut:'ae7242',douglas_fir:'b95732',
  hickory:'b88b50',kapok:'e3c69c',maple:'c58b4d',palm:'c88252',pine:'d6924e',rosewood:'90383c',sequoia:'883726',
  sycamore:'e6b57a',white_cedar:'d0bb99',willow:'94954b',bluebright:'56a7e9',frostbright:'bddaea',lunar:'7373af',
  starlit:'733775',baobab:'a8734e',blue_enchanted:'357aca',bulbis:'b64677',cika:'b65c3a',cypress:'b09269',
  ebony:'49333c',embur:'ca4034',ether:'70cac4',fir:'876242',green_enchanted:'40a47a',holly:'ae584c',
  imparius:'b87cd4',jacaranda:'b892ce',lament:'793d4d',mahogany:'8e4635',nightshade:'553575',
  rainbow_eucalyptus:'8a5749',redwood:'a33f26',skyris:'66c3d0',sythian:'924373',white_mangrove:'d8b890',
  witch_hazel:'ab732f',zelkova:'846f5b',blue:'449ddd',ghaf:'d4a25f',joshua:'bc7645',olive:'9b903e',
  olive_pink:'c8886e',palo_verde:'789d59',pink:'e799b5',sugi:'a46943',wisteria:'9d6aa4',edified:'5c354b',
  rose:'cb6871',rubber:'d2a471',smoked:'584144',spirit:'51a0b2',dead:'827266',hellbark:'52282f',
  magic:'5388b8',umbran:'453453',empyreal:'9c78ac',blackstone:'48414e',create_andesite:'8d9191',ender:'2b8678',
  monorail:'9aa2a2',phantom:'85c2cf',stripped_bamboo:'e6bd47',tieless:'514350',ancient:'875c46',azalea:'c98963',
  blossom:'e49fa6',canopy:'87633a',darkwood:'674142',minewood:'afa897',sortingwood:'bb8868',timewood:'88745c',
  transwood:'87b6bd',twilight_oak:'ae7748'}
 const rail=(metal,x,y,w,height)=>plate(metal,x,y,w,height,2)+fill(metal,5,x+2,y+2,w-4,2)
 const track=(wood,key)=>{
  const m=f.ramp(woods[wood]),portal=key.includes('portal'),metal=portal?v:s
  if(key.includes('crossing')){
   const bars=repeat(2,i=>rail(s,8,8+96*i,112,16)+pin(16,16+96*i,.68)+pin(112,16+96*i,.68))
   return f.four(board(m,24,24,80,17))+bars+rot(90,bars)+plate(d,40,40,48,48,4)+f.gear(b,64,64,.42)
  }
  if(key.includes('_mip_'))return repeat(portal?3:2,i=>at(0,12+32*i,
   board(m,0,0,88,16,i)+plate(m,88,0,17,16,2)+pin(62,8,.63)))
  const span=portal?96:64
  return fill(m,2)+repeat(3,i=>board(m,0,16*i,104,16,i))+rail(d,0,48,span,16)+
   rail(s,0,68,span,16)+rail(metal,0,92,span,16)+board(m,0,112,96,16,3)
 }
 const icon=(wood,key)=>{
  const m=f.ramp(woods[wood]),half=key.endsWith('wide')?43:key.endsWith('narrow')?20:32
  const partial=key.includes('incomplete'),iron=wood==='ender'?t:wood==='phantom'?f.c.e:s
  const ties=wood==='tieless'?'':repeat(3,i=>board(m,3,12+i*42,122,21,i))
  const shafts=repeat(wood==='monorail'?1:2,i=>{
   const x=wood==='monorail'?64:64+half*(2*i-1)
   return at(x,0,plate(iron,-8,1,16,126,3)+fill(iron,5,-5,6,3,116)+
    repeat(3,k=>pin(0,22+42*k,.79)))
  })
  const guide=plate(b,12,56,104,13,3)+gem(d,64,62,.77)
  return place(16,16,96,rot(23,ties+shafts+(partial?guide:'')))
 }
 const cargo=(name,wood)=>{
  const m=f.ramp(woods[wood])
  if(name.endsWith('sign'))return repeat(2,i=>repeat(3,k=>ring(d,28+i*72,12+k*13,.29)))+
   repeat(3,i=>board(m,6,36+i*22,116,22,i))+pin(15,67,.85)+pin(113,67,.85)
  return place(27,5,79,f.box(h))+f.path(m,3,'M6 58L109 64 122 48 110 97 75 115 25 100Z',5)+
   f.path(m,5,'M15 65L86 71 23 75Z')+rot(22,plate(m,26,67,76,13))
 }
 return key=>{
  const [type,group,wood]=key.split('/'),name=key.split('/').pop()
  if(type==='block')return track(wood,key)
  if(group.startsWith('track'))return icon(name.replace(/^track_(incomplete_)?/,'').replace(/_(wide|narrow)$/,''),key)
  if(name.endsWith('boat')||name.endsWith('sign'))return cargo(name,name.replace(/_(chest_boat|hanging_sign)$/,''))
  if(name==='buffer')return plate(d,22,11,84,36)+plate(s,49,46,30,65)+plate(f.c.j,13,92,102,22)
  if(name.endsWith('cart'))return ring(d,35,100,.53)+ring(d,93,100,.53)+
   (name==='steamcart'?place(23,6,82,f.vent(s)):name==='benchcart'?board(h,20,18,88,48):place(25,3,78,f.box(h)))+
   plate(s,9,56,110,43,9)+plate(d,5,50,118,12)
  throw Error(key)
 }
}
