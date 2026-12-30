// Fruit silhouettes are shared between inventory art, orchard growth stages and the open crate.
module.exports=f=>{
 const {path,paint,rot,at,group,round,repeat,plate,gem,ramp,spark,place,spin}=f
 const {l,h,q,b,m}=f.c
 const kinds={}
 function register(shape,hex,words){
  for(const word of words.split(' '))kinds[word]={shape,hex}
 }
 register('apple','cd3342','red_delicious_apple flowering_crabapple sweet_crabapple')
 register('apple','a9ce42','granny_smith_apple')
 register('apple','f1ce64','golden_delicious_apple beliy_naliv_apple')
 register('apple','9d284a','prairie_crabapple')
 register('pear','b4c645','pear cultivated_pear')
 register('pear','d69a4a','sand_pear')
 register('pear','78a732','avocado')
 register('pear','ae5481','fig sycamore_fig')
 register('berry','7e2341','black_cherry')
 register('berry','c42b43','wild_cherry sour_cherry cranberry haw hawthorn')
 register('berry','423568','asai_berry asai_palm sloe juniper_berry juniper elderberry blackthorn purple_blackthorn')
 register('berry','ff7799','sparkling_cherry sparkle_cherry')
 register('berry','e04f26','rowan firecracker')
 register('berry','899531','olive')
 register('berry','704432','allspice')
 register('citrus','ff9329','orange mandarin kumquat tangerine satsuma')
 register('citrus','efd044','citron lemon pomelo grapefruit')
 register('citrus','9bc72f','key_lime lime finger_lime')
 register('melon','e1a039','papaya mango persimmon')
 register('melon','e07b43','apricot nectarine')
 register('melon','da6673','peach planet_peach')
 register('melon','883e79','plum cherry_plum akebia')
 register('melon','ba243f','pomegranate')
 register('banana','edc432','banana')
 register('banana','9daf38','plantain')
 register('banana','bf4339','red_banana')
 register('banana','f3ce41','buddhas_hand')
 register('star','e6c127','star_fruit')
 register('star','a65634','star_anise')
 register('rough','a2bb4a','jackfruit breadfruit soursop osage_orange sugar_apple sweetsop')
 register('rough','c39942','cempedak baobab_fruit baobab')
 register('rough','b9552c','hala_fruit pandanus snake_fruit salak')
 register('nut','c58949','almond acorn beech beechnut ginkgo_nut ginkgo butternut')
 register('nut','a45b36','brazil_nut pecan walnut hazel hazelnut nutmeg chestnut sweet_chestnut copper_beech')
 register('nut','776b39','pistachio')
 register('nut','dcb47f','candlenut cashew')
 register('nut','794630','coconut copoazu')
 register('bean','8f3b2e','date date_palm coffee_bean coffea')
 register('stick','99482a','cinnamon clove dried_clove')
 register('stick','774329','carob')
 register('pear','df4e2e','cashew_fruit')
 register('sap','ab2632','socotra_dragon_sap')
 const leaf=path(l,3,'M62 32L76 11 109 7 99 25 84 34Z',4)+path(l,5,'M68 28L82 15 99 11Z')
 const stem=path(h,3,'M62 46L49 11 58 7 71 43Z',4)
 const shape=(name,kind,c)=>{
  const fruit=round(c,64,72,1.1)
  const shine=path(c,5,'M27 64L34 45 53 41 42 49Z')
  switch(kind){
   case 'apple':return paint(c,[
    [3,'M64 35L91 24 111 35 119 57 106 94 87 116 62 110 40 115 22 99 9 57 19 34 39 24Z',5],
    [1,'M16 72L44 97 74 95 103 76 115 50 103 94 86 112 62 105 40 112 25 95Z'],
    [4,'M17 50L29 34 42 29 65 40 85 32 73 47 47 42 22 72Z']
   ])+shine+stem+leaf
   case 'pear':return paint(c,[
    [3,'M49 28L66 20 81 30 89 54 107 79 102 102 81 117 44 117 19 97 22 73 39 52Z',5],
    [2,'M23 86L46 103 76 98 92 78 78 39 105 80 99 100 79 114 45 114 25 97Z'],
    [5,'M32 87L33 72 52 51 55 32 66 27 60 54Z']
   ])+leaf+stem
   case 'berry':{
    const count=name.endsWith('_single')?1:name.endsWith('_two')?2:3
    return repeat(count,i=>{
     const x=[64,34,94][i],y=[88,65,67][i]
     return path(l,3,'M59 19L'+(x-4)+' '+y+'h8L67 19Z',3)+round(c,x,y,count===1?.81:.61)+
      spark(q,x-11,y-10,.27)
    })+leaf
   }
   case 'banana':return repeat(name==='buddhas_hand'?4:2,i=>rot(name==='buddhas_hand'?i*9-13:i*16-12,paint(c,[
    [3,'M13 69L42 81 76 71 91 47 94 14 108 12 109 57 93 90 60 108 33 105 13 91Z',4],
    [1,'M15 86L42 98 74 92 105 51 91 87 60 105 35 102Z'],
    [5,'M24 78L52 84 78 73 63 85 43 88Z']
   ]),79,64))
   case 'citrus':return fruit+shine+leaf+repeat(7,i=>gem(c,60+i*17%37,73+i*23%21,.11))
   case 'rough':return fruit+repeat(14,i=>gem(c,37+i*17%58,43+i*31%57,.39))+leaf
   case 'melon':return fruit+stem+leaf+path(c,2,'M65 44L82 62 86 88 67 117 76 85 75 64Z')+shine
   case 'star':return spin(name==='star_anise'?8:5,path(c,3,'M64 63L43 28 64 8 85 28Z',4)+
    path(c,5,'M50 28L63 14 64 55Z'))+gem(h,64,64,.72)
   case 'stick':return rot(37,repeat(3,i=>plate(c,28+24*i,21+i*4,23,89,6)+gem(h,39+24*i,25+i*4,.48)))
   case 'nut':return rot(-24,paint(c,[
    [3,'M64 9L85 28 105 65 96 99 74 116 46 114 23 88 25 56Z',5],
    [1,'M76 29L101 65 94 96 73 113 47 110 32 94 61 99 82 76Z'],
    [4,'M31 77L32 56 61 18 42 54 45 88Z'],[2,'M62 23L68 66 57 99 60 68Z']
   ])+(name.includes('acorn')?plate(h,20,24,89,35,13):''))
   case 'bean':return rot(34,at(13,1,group('scale(.8 1)',fruit+shine+
    path(c,0,'M59 27L79 49 56 87 65 115 46 87 68 49Z'))))
   case 'sap':return f.drop(c)
   default:throw Error(name)
  }
 }
 return (name,stage=7)=>{
  const id=name.replace(/^(roasted|toasted)_/,'').replace(/_(single|two)$/,'')
  const spec=kinds[id]
  if(!spec)throw Error('Unknown fruit '+id)
  const roasted=/^(roasted|toasted)_/.test(name)
  const variant=[...id].reduce((n,c)=>n*17%101+c.charCodeAt(0),0)
  const c=ramp(spec.hex.replace(/../g,(hex,k)=>{
   const value=Math.min(255,parseInt(hex,16)*(roasted?.71:.88+(variant*(k+3)%29)/100))
   return Math.round(value).toString(16).padStart(2,'0')
  }))
  if(stage<2)return place(39,29,50,leaf+stem)+(stage?place(38,33,57,spin(5,gem(m,64,33,1.33))+gem(b,64,64,1)):'')
  const tone=stage<5?l:stage<7?c.map((hex,i)=>hex.replace(/../g,(v,k)=>
   Math.round((parseInt(v,16)+parseInt(l[i].slice(k,k+2),16))/2).toString(16).padStart(2,'0'))):c
  const art=shape(id===name?name:name.replace(/^(roasted|toasted)_/,''),spec.shape,tone)
  if(stage===7)return art
  const size=stage*13+25
  return place(64-size/2,13,size,art)
 }
}
