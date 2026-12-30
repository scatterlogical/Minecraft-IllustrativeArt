const {at,rect,path,scale,cube,repeat,mix,ramp,bevel}=require('../surface.cjs')
const {ink,ivory,brass,rune,stroke,fade,pigment}=require('../uvart/materials.cjs')
const {eyes,pollen}=require('../uvart/fauna.cjs')
const palette=require('./palettes.cjs')
const timber={
 acacia:'c4643b',ancient:'c6bca9',azalea:'b68660',bamboo:'d2b657',birch:'ddc782',blossom:'c87c94',
 cherry:'edbabb',crimson:'923f5b',dark_oak:'613f35',jungle:'b47751',mangrove:'93403b',nether_brick:'582d43',
 oak:'b9874b',prismarine:'61b6a2',purpur:'bd85b4',spruce:'814f33',warped:'299383'
}
// The double chest's lid and bin are each one texel wider. The joined internal faces are transparent.
function chest(key){
 const [,material,version]=key.split('/')
 const trap=version.includes('trap'),lootr=version.includes('lootr'),open=version.includes('opened')
 const left=version.endsWith('left'),right=version.endsWith('right')
 const wide=left||right,wood=ramp('#'+timber[material]),metal=ramp(open?'#84b4c9':lootr?brass:'#675045')
 const glow=trap?'#f34235':open?'#cbc8d6':'#4cedb1'
 function face(i,w,h){
  const lining=i===1
  const small=h===5,n=small?1:3
  const planks=repeat(n,j=>at(0,j*h/n,
   bevel(lining?ramp(wood[0]):wood,w,h/n)+scale(w,h/n,path(wood[1],'M.15 .6L.64 .41 .85 .45 .53 .54Z')+
    path(wood[4],j%2?'M.36 .68L.73 .61 .46 .74Z':'M.23 .21L.58 .15 .35 .29Z'))))
  const edge=side=>side?at(w-1.4,0,bevel(metal,1.4,h)):bevel(metal,1.4,h)
  const horizontal=repeat(2,j=>at(0,j*(h-1.12),bevel(metal,w,1.12)))
  const joins=!wide||i===2||i===4
  const edgeAtStart=left===(i===5)
  const bands=(joins||edgeAtStart?edge(0):'')+(joins||!edgeAtStart?edge(1):'')+horizontal
  let ornaments=''
  if(trap&&small)ornaments+=rect(0,h-1,w,.75,glow)
  if(lootr){
   ornaments+=repeat(2,j=>at(1.1+j*(w-2.2),1.16,rune(glow,.89)))
   if(!small)ornaments+=at(w/2,h/2,rune(metal[0],3.5)+rune(glow,2.4)+rune(ivory,1))
  }
  return planks+bands+ornaments
 }
 const width=wide?15:14
 const latch=bevel(ramp(trap?'#c13f34':lootr?glow:brass),wide?4:6,5)+rect(1.5,2,1,2,ink)
 return rect(0,0,64,64,wood[0])+latch+cube(0,0,width,5,14,face)+cube(0,19,width,10,14,face)
}

function robit(key){
 const name=key.split('/').pop(),group=name.replace(/\d+$/,'')
 const frame=Number(name.slice(group.length)||1)-1
 const flags=palette(group),lit=group==='allay'?'#8beaff':'#65fa91'
 const hull=ramp(group==='allay'?'#56c9ec':'#cbc9cb')
 const visor=at(0,3.7,bevel(ramp('#252133'),6,3.4)+repeat(2,i=>at(.85+i*3.25,.66,
  path(lit,'M0 .3L.7 0 1.28 .3V1.38L.62 1.8 0 1.45Z')+rect(.3,.3,.44,.66,ivory))))
 const rotor=repeat(flags.length,i=>rect(15,6*i/flags.length,9,6/flags.length+.02,flags[(i+frame)%flags.length]))
 const plate=bevel(hull,7,14)+at(7,0,bevel(ramp('#3c3a43'),5,4))+at(0,16,bevel(hull,6,16))
 const treads=repeat(4,i=>at(26,1+1.46*i,bevel(ramp('#555166'),6,1.25)))
 return rect(0,0,32,32,hull[1])+plate+visor+rotor+at(19.5,3,rune(ink,2)+rune(lit,1))+
  treads+repeat(4,i=>rect(16+i*2,7,1,1,i===frame%4?lit:ivory))+at(12,23,rune(lit,1.1))
}

function apiary(ns,key,[base,trim],seed){
 const species=key.split('/').at(-2)
 const angry=key.includes('angry'),full=key.includes('nectar')
 const large=/bumble|patrick|green_carpenter|thicc/.test(species)
 const tiny=species==='sugarbag',slim=/reed|sweat/.test(species)
 const small=/blue_banded|digger|neon_cuckoo|resin/.test(species)
 const [size,length]=tiny?[3,4]:slim?[5,8]:small?[6,8]:[7,10]
 const accent=['#ffc947','#86e4f6','#a38fdc','#93e371','#e07749','#f48fbd'][seed%6]
 const p=ramp(mix(pigment(base),accent,.19)),q=ramp(mix(pigment(trim),ink,.38))
 const flags=ns==='quark'?palette(species):[q[1],p[4],q[2],p[3],q[1]]
 const stripe=(w,h)=>repeat(flags.length,i=>at(w*i/flags.length,0,
  bevel(ramp(flags[i]),w/flags.length+.02,h)))
 function body(i,w,h){
  if(i===3)return bevel(p,w,h)+eyes(w,h,angry,accent)+at(w/2,.9,rune(p[5],w/10))
  if(i===5)return bevel(q,w,h)+at(w*.5,h*.5,rune(accent,w*.36))
  if(i<2)return '<g transform="matrix(0 1 -1 0 '+w+' 0)">'+stripe(h,w)+'</g>'
  return stripe(w,h)+(full?at(w*.4,h*.6,scale(h/7,h/7,pollen(0,0))):'')
 }
 const wings=repeat(2,i=>at(5+i*11,tiny?8:length+size+1,scale(size/7,size/7,
  path('#b8e9f3','M0 0H8L9 4 6 6H1Z')+path('#6e9bbe','M0 1L4 3 7 1 5 4 6 6 3 4Z')+
  path(ivory,'M1 0H7L2 2Z'))))
 const main=large?cube(3,3,7,7,5,body)+cube(30,0,9,9,8,(i,w,h)=>stripe(w,h)):
  cube(0,0,size,size,length,body)
 const crystal=species==='default_crystal'?cube(50,54,3,2,4,(i,w,h)=>bevel(ramp(accent),w,h)):''
 return rect(0,0,64,64,q[2])+main+wings+crystal
}
module.exports={chest,robit,apiary}
