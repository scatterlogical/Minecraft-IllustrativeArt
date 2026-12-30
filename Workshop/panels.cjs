// Build an inventory door from paired panels. The same lattice fits the matching hatches.
module.exports=kit=>{
 const f=require('./joinery.cjs')(kit)
 const {board,boards,rot,plate,pin,gem,ring,repeat,fill,at,frame,path,place}=f
 const {d,b,q,s,e,j,l,v,t,m}=f.c
 const blossom=(x,y)=>at(x,y,f.spin(5,gem(m,64,41,1.25))+gem(b,64,64,1),.44)
 const panel=(wood,style,upper,hatch=false)=>{
  const strip=plate(wood,56,1,16,126,3)
  const cross=strip+rot(90,strip)
  const slats=n=>repeat(n,i=>board(wood,8,12+i*104/n,112,104/n,i))
  const grid=n=>repeat(n,i=>plate(wood,60,0,8,128,2)+plate(wood,0,128*(1+i)/(n+1)-4,128,8,2))
  const light=f.alpha(.4,fill(e,4))+path(e,5,'M16 53L66 12H81Z M62 111L110 57 103 74Z')
  const plank=rot(90,boards(wood,5))
  const brace=rot(upper?45:-45,plate(wood,56,-20,16,168))
  const inlay=repeat(2,i=>plate(wood,14+50*i,17,49,94,5,true)+plate(wood,20+i*50,23,37,82))
  const art=()=>{
   switch(style){
    case 'bamboo':return rot(90,slats(8))+plate(d,0,88,128,11)
    case 'bark_glass':case 'stem_glass':return light+f.four(board(wood,0,0,128,22))+cross
    case 'barn':return plank+brace
    case 'barn_glass':return upper?light+cross:plank+brace
    case 'barred':case 'jail':return repeat(3,i=>plate(wood,26+i*32,0,12,128,3))
    case 'barrel':return plank+repeat(2,i=>plate(d,0,17+i*77,128,17)+pin(22,25+i*77,.95))
    case 'beach':return slats(6)
    case 'blossom':return light+brace+blossom(22,12)+blossom(53,54)
    case 'classic':return upper?light+grid(2):plank+inlay
    case 'cottage':return upper?light+grid(1)+rot(45,cross):plank+rot(90,strip)
    case 'four_panel':return plank+inlay
    case 'glass':case 'sliding_glass':return light
    case 'store':return light+plate(d,0,upper?98:16,128,10)
    case 'japanese':return fill(q,4)+grid(3)
    case 'japanese2':return fill(q,3)+grid(2)+blossom(34,31)
    case 'modern':return plank+repeat(3,i=>plate(s,28,18+i*35,92,17))
    case 'mystic':return plank+ring(v,64,64,1.48)+gem(t,64,64,2.1)
    case 'nether':return plank+rot(45,cross)+gem(j,64,64,2.34)
    case 'paper':return fill(q,4)+cross
    case 'stable':return upper?strip+rot(90,strip):plank+brace+rot(90,brace)
    case 'stable_head':return upper?plate(wood,0,84,128,18):plank+brace
    case 'swamp':return plank+rot(23,strip)+gem(l,64,64,1.5)
    case 'waffle':return grid(3)+rot(90,grid(3))
    case 'whispering':return (upper?'':plank)+rot(45,cross)+ring(wood)+gem(t,64,64,1.37)
    case 'tropical':return upper?repeat(5,i=>plate(wood,0,18+i*21,128,11)):slats(4)
    case 'metal_windowed':return upper?light+grid(1):f.vent(s)
    case 'metal_hospital':return fill(q,4)+(upper?plate(j,54,24,20,80)+plate(j,24,54,80,20):'')
    case 'metal_warning':return fill(b,3)+repeat(4,i=>at(0,i*32,
     path(d,3,'M0 32L32 0H64L32 32Z M64 32L96 0H128L96 32Z')))
    case 'metal_reinforced':return f.vent(s)+rot(45,cross)
    case 'metal':return hatch?grid(2):f.vent(s)
    case 'metal_full':return plate(s,0,0,128,128)
    default:throw Error(style)
   }
  }
  return art()+frame(wood)+(hatch?plate(d,51,0,26,12):upper?'':plate(d,103,8,19,32)+pin(112,20,1.14))
 }
 return key=>{
  const name=key.split('/').pop()
  const print=name.startsWith('print_')
  const wood=Object.keys(f.timber).find(k=>name.startsWith(k+'_'))
  const material=wood?f.ramp(f.timber[wood]):print?f.c.u:s
  const style=(wood?name.slice(wood.length+1):name).replace(/^print_/,'').replace(/_(trap)?door.*$/,'')
  const draw=upper=>panel(material,style==='doornew_lower'||style==='doornew_upper'?'classic':style,upper,
   key.includes('trapdoor')||print)
  if(print)return f.paper(e)+place(29,28,68,draw(true))
  if(key.startsWith('block/'))return draw(!key.endsWith('lower'))
  return at(34,4,draw(true)+at(0,128,draw(false)),.47)
 }
}
