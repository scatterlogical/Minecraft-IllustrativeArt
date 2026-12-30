module.exports=f=>{
 const {ramp,at,rot,place,path,paint,repeat,round,plate,gem,spin}=f
 const {h,q,b,l,d,j,a}=f.c
 const colors={}
 for(const row of [
  'dc3738 apple tomato strawberry ketchup', 'a62846 radish cherry cherries raspberry sweet_berry berry punch',
  '48356a blackberry black_forest plum eggplant','5253ae blueberry grape grapes','ef9673 peach salmon',
  '95b83d avocado lime lettuce cabbage pea peas pear pears guacamole','e9be34 lemon pineapple mustard corn butter',
  'e77e2a carrot orange pumpkin cheddar chedar squash turmeric','ebcc87 wheat barley oats gouda ginger',
  'f0dfba garlic cauliflower salt rice milk mozzarella cream cheese mayonnaise mayo ranch swiss parmesan feta',
  'a45a3e rye bacon sausage cinnamon sweet_potato peanut peanuts pinto beef meatloaf roast pepperoni salami',
  'cc8755 chicken lamb pork wellington lasagna','bd6996 turnip onion thistle','47914e green_bean green_pepper',
  '6d9e38 asparagus cucumber broccoli celery zucchini','714832 chocolate peppercorn coffee','6ac0db water',
  '549a47 basil chive parsley oregano mint thyme dill bay_leaf sage cilantro rosemary lemongrass'
 ]){
  const [hex,...names]=row.split(' ')
  for(const name of names)colors[name]=hex
 }
 Object.assign(colors,{asparagus:'80a130',celery:'a5c65d',lettuce:'65b231',cucumber:'347038',lamb:'974b45',
  pork:'df937c',chicken:'e5b976',meatloaf:'a04733',sugar:'eeecd3',peanut_butter:'c89658',oil:'c6bd48',
  feta:'faf7de',swiss:'ebd074',parmesan:'dfc79c',ricotta:'e6d9c8',chevre:'f5e5bf',caravane:'d9b28a',
  oatmeal:'a97a50',snickerdoodle:'b96431',salami:'c14e4a',pepperoni:'a83723',pumpernickel:'683e3d',
  strawberry:'d93655',black_forest:'662932',blueberry_cheesecake:'5253ae',raspberry_cheesecake:'a62846',
  cheesecake:'f4e1bb',peanut:'c76c2a',oats:'e5c18d',punch:'da5952',
  apples:'cc3443',potato:'e5c18d',chips:'ffa643',graham:'ac592d',monte:'ae663a',reuben:'9c3a3c',
  rosemary:'578060',dill:'65a12b',parsley:'398135',chive:'9bbd40',sage:'92b382',thyme:'4a6d31',mint:'51b977',
  oregano:'868646',lemongrass:'c0c454',bay_leaf:'677046',cilantro:'4c9b54',garlic:'e7dbb7',salt:'e8f3ef'})
 const tone=(key,base=h)=>f.match(colors,key)?f.color(colors,key):base
 const seed=name=>[...name].reduce((n,c)=>(n*19+c.charCodeAt(0))%997,0)
 const leaf=(m,w=1)=>f.group('scale('+w+' 1)',paint(m,[
  [3,'M0 0L-17 -19 -21 -38 -12 -57 0 -67 17 -47 20 -27Z',3],
  [2,'M1 -4L0 -63 14 -46 16 -27Z'],[4,'M-16 -29L-8 -51 0 -60 -13 -48Z'],
  [1,'M0 -1L-2 -26 -12 -42 -2 -31 0 -56 2 -22 14 -37Z']
 ]))
 const sprig=(name,x=64,y=111,k=1)=>{
  const i=seed(name),thin=/chive|dill|grass|rosemary|asparagus|rice|barley|rye|oats|celery/.test(name)
  const n=thin?7:3+i%3
  const blade=leaf(ramp(['68ae40','3b9654','86aa3c','4c9c72','94c351'][i%5]),thin?.26:.68+i%4*.11)
  return at(x,y,repeat(n,t=>at(0,0,blade,.88+(t%2)*.24,100*t/(n-1)-50))+
   at(0,0,blade,1.28)+path(l,1,'M-5 -21L4 -24 5 8 -4 7Z'),k)
 }
 const produce=name=>{
  const m=tone(name,l)
  const top=sprig(name,64,44,.44)
  if(/grape|berry|cherr|peas|beans|peanuts/.test(name)){
   const n=/cherr|peas|beans|peanuts/.test(name)?3:6
   return top+repeat(n,i=>round(m,[32,88,61,44,86,65][i],[57,54,67,83,84,102][i],n===3?.61:.43))
  }
  if(/broccoli|cauliflower/.test(name))return plate(l,47,44,30,75,8)+
   repeat(5,i=>round(m,[33,88,61,40,78][i],[54,52,34,65,64][i],.57))
  if(/lettuce|cabbage/.test(name))return round(l,64,64,1.21)+spin(6,at(64,65,leaf(m),.8))+round(m,64,64,.64)
  if(/onion|radish|garlic|turnip/.test(name))return top+round(m,64,74,.91)+path(m,2,'M51 106L65 124 76 103Z')
  if(/eggplant|cucumber|zucchini|squash|green_bean|banana/.test(name))return rot(35,
   plate(m,42,17,44,102,18)+path(m,5,'M47 87L50 30 59 26Z')+at(44,11,leaf(l),.44,124))
  if(/asparagus|celery|barley|rye|oats|rice/.test(name))return rot(23,repeat(3,i=>
   at(39+i*24,110,plate(l,-4,-83,9,85,3)+repeat(5,t=>gem(m,t%2?5:-5,-55-t*10,.72)),.84,i*7-7)))
  if(/ginger|turmeric|sweet_potato|peanut/.test(name))return rot(42,plate(m,41,10,49,108,21)+
   plate(m,26,52,30,39,9)+gem(m,68,41,.61))
  if(/pear|avocado/.test(name))return paint(m,[
   [3,'M46 26L62 13 78 21 91 56 109 82 99 107 78 118H44L20 96 24 70Z',5],
   [4,'M33 85L55 27 69 21 50 76Z'],[2,'M27 94L69 102 101 77 96 105 77 115 45 115Z']
  ])+(name==='avocado'?round(h,65,80,.52):'')
  if(/pineapple|corn/.test(name))return top+plate(m,31,37,66,83,24)+
   repeat(12,i=>gem(b,44+i%3*20,53+16*Math.floor(i/3),.64))
  if(/thistle/.test(name))return sprig(name)+round(m,64,35,.6)
  if(/fresh_|herb|sapling/.test(name))return sprig(name)
  return round(m,64,73,1.06)+top+path(m,5,'M29 72L36 50 51 44Z')
 }
 const plant=name=>{
  const [raw,index]=name.split('_stage'),id=raw.replace(/_(fruit|crop|herb)$/,'')
  const fruit=raw.endsWith('_fruit')
  const last=fruit?2:/^(pea|eggplant|corn|tomato)$/.test(id)?12:3
  const t=index===undefined?1:Number(index)/last
  if(fruit&&index!==undefined)return place(49-43*t,5,30+86*t,produce(id))
  if(name.includes('sapling'))return path(h,3,'M55 128L62 41 73 128Z',4)+sprig(id,64,79,.8)+place(57,43,33,produce(id))
  const k=.28+.72*t,herb=raw.endsWith('_herb')
  const crop=sprig(id,64,119,1.1*k)
  return crop+(herb||t<.45?'':repeat(2,i=>place(16+43*i,84-51*t+i*27,22+t*38,produce(id))))
 }
 return {plant,produce,tone,seed,sprig}
}
