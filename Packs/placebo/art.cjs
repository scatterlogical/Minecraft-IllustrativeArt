// Wing.createLayer uses both faces of a zero-depth box in the upper half of a 32x32 page.
const {at,scale,group,path,repeat,ramp,sheet}=require('../../Workshop/surface.cjs')
const wings={
 angel:['fff0bd','plume',7],armored:['91bde6','plate',5],bat:['946fbe','web',4],blaze:['ff8623','fire',5],
 bone:['e2cfaa','rib',5],branch:['7dbd60','twig',4],cloud:['a8deff','round',6],demon:['df375a','web',3],
 fairy:['ff90de','glass',4],fly:['88d2cd','glass',2],lacewing:['b4ed90','glass',5],mechanical:['d28c55','plate',4],
 monarch:['ff9621','glass',3],pixie:['77fff7','glass',6],space:['6555ca','star',5],spooky:['91ffae','fire',4],
 white_dragon:['e9f5ff','web',5]
}
module.exports=()=>key=>{
 const [colour,type,n]=wings[key.slice(6)],m=ramp('#'+colour),ink=m[0]
 const stroke=(d,c,w=3)=>'<path d="'+d+'" fill="'+c+'" stroke="'+ink+'" stroke-linejoin="round" stroke-width="'+w+'"/>'
 const styles={
  plume:'M0 0Q38 -25 100 0Q50 20 0 0Z',plate:'M0 0L25 -12 98 -6 84 7 24 10Z',
  round:'M0 0C110 -51 130 36 65 14Q35 17 0 0Z',glass:'M0 0C121 -69 135 46 0 0Z',
  fire:'M0 0Q40 -22 64 -11L56 -6 104 -3 77 9 42 8 54 3Z',
  rib:'M0 0Q37 -12 52 -6L90 -4 103 3 51 0 39 5 19 2Z',
  twig:'M0 0L48 -7 58 -16 55 -7 99 -1 59 -1 71 10 47 0Z',
  star:'M0 0L60 -14 100 0 53 11Z',web:'M0 0Q65 1 95 34Q63 5 100 -1Q52 -15 0 0Z'
 }
 const petals=repeat(n,i=>{
  const t=1-i/(n-1),angle=-32+85*t,len=1-.42*t
  const primary=type==='web'&&i===0?'rib':type
  let v=stroke(styles[primary],m[i%2?3:4])+path(m[1],'M6 0L48 -4 86 0 43 1Z')
  if(type==='glass'||type==='star'){
   v+=path(m[5],'M26 -6Q52 -21 76 -15L54 -13Z M67 3L71 -2 76 3 71 7Z')
  }
  if(type==='plate')v+=path('#ffda83','M26 -7L33 -2 27 4 21 -2Z M66 -5H91L84 1Z')
  if(type==='twig')v+=stroke('M57 -14Q75 -39 88 -23Q72 -10 57 -14Z',m[3])
  return group('rotate('+angle+') scale('+len+' '+(type==='web'?3/(n-1):1)+')',v)
 })
 const boss=stroke('M0 -6L12 -12 24 0 11 12 0 8Z',m[2])+path(m[5],'M4 -3L12 -7 17 0 9 5Z')
 const face=at(2,62,petals+boss)
 return sheet(face+at(256,0,scale(-1,1,face)),256,256)
}
