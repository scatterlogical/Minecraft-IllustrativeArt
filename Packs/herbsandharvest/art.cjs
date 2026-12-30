module.exports=kit=>{
 const f=require('../../Workshop/joinery.cjs')(kit)
 const {plate,at,fill,round,repeat,place,path,paint,rot,ring,gem,board,boards,group}=f
 const {l,b,q,a,h,d,w,v,s,j,e}=f.c
 const {produce,sprig,tone,seed,plant}=require('./garden.cjs')(f)
 const crumb=(m,n=9)=>repeat(n,i=>gem(m,35+23*i%63,40+i*19%52,.41))
 const steak=m=>rot(-23,paint(m,[
  [3,'M12 53L36 31 84 22 113 43 116 78 88 103 59 92 22 100 11 81Z',5],
  [1,'M14 72L48 80 94 84 114 62 112 77 87 100 57 88 22 97Z'],
  [4,'M21 54L43 34 75 28 51 43Z']
 ])+repeat(4,i=>path(h,1,'M'+(26+19*i)+' 52l10 22 -7 -2Z')))
 const top=(m,name)=>{
  if(/salad|vegetable|garden|guacamole|stuffing|broccoli|caprese|ceasar/.test(name))return sprig(name,64,88,.8)+
   repeat(6,i=>round([j,l,q,b][(i+seed(name))%4],33+i*13,47+(i*23)%43,.28))
  if(/pasta|noodle|spaghetti/.test(name))return repeat(5,i=>ring(b,39+i*13,54+i%2*17,.52))+round(j,64,58,.39)
  if(/egg/.test(name)&&!name.includes('eggplant'))return round(q,64,64,1.1)+round(a,64,64,.52)
  if(/pear|eggplant|potato|carrot|bean|squash|tomato/.test(name))return produce(name)
  if(/lasagna/.test(name))return repeat(3,i=>plate(i===1?w:b,12,75-i*22,104,27,7))+crumb(j)
  return steak(m)
 }
 const soup=(m,pot,name)=>{
  const body=pot?d:h
  return (pot?plate(s,3,46,122,18,6):'')+paint(body,[
   [3,'M12 45H116L103 97 84 113H42L21 94Z',4],[2,'M20 65L46 92 90 89 112 58 101 95 82 109 43 110 24 92Z']
  ])+plate(body,8,28,112,43,18)+plate(m,15,33,98,29,14,true)+
   repeat(6,i=>gem([m,b,l,q][(i+seed(name))%4],28+14*i,43+i%2*9,.55))
 }
 const slice=m=>paint(m,[[3,'M9 62L76 17 118 37V91L9 113Z',4],[4,'M13 61L76 21 112 36Z'],
  [1,'M12 100L114 78V89L12 109Z']])+round(m,53,79,.21)+round(m,94,58,.23)
 const pastry=(m,name)=>{
  const cake=/cake|pudding/.test(name),cut=name.endsWith('slice')
  if(cut)return slice(cake?q:h)+path(m,3,'M8 62L76 15 120 36 114 53 10 77Z',3)+gem(m,75,39,.94)
  if(/muffin|cupcake/.test(name))return plate(h,30,57,68,60,13)+repeat(4,i=>plate(b,34+16*i,64,11,48))+
   round(m,64,47,.88)+round(name.includes('muffin')?b:q,67,22,.33)+gem(m,72,15,.63)
  return round(h,64,64,1.28)+round(m,64,64,1.07)+(cake?f.spin(8,round(q,64,23,.23))+gem(j,64,64,.87):
   name==='pizza'?f.spin(6,round(j,64,32,.28)):rot(42,repeat(3,i=>plate(b,39+i*22,26,8,76,3))+
    repeat(3,i=>plate(b,26,39+i*22,76,8,3))))
 }
 const plateMeal=(m,name)=>{
  const pan=/pan|unbaked/.test(name)
  const rim=pan?d:name.includes('holiday')?j:name.includes('delftware')?f.c.u:q
  return (pan?rot(45,plate(h,56,68,16,58)):'')+round(rim,64,64,pan?1:1.31)+
   round(pan?s:q,64,64,pan?.87:1.08)+(name.includes('dinner_plate')?'':place(23,21,82,top(m,name)))
 }
 const bread=(m,name)=>{
  if(name.includes('bagel'))return ring(b,64,64,1.54)+(name.includes('_')?ring(m,64,64,1.22):'')
  if(name.includes('loaf'))return rot(41,plate(m,27,11,74,106,27)+repeat(3,i=>plate(q,37,29+i*27,54,7)))
  if(/cookie|crackers|chips/.test(name))return round(b,64,64,1.15)+crumb(m,10)
  const single=/slice|toast/.test(name)
  return rot(-14,plate(h,19,26,90,82,14)+plate(b,24,28,80,73,10)+plate(m,15,43,98,47,8)+
   (single?'':plate(h,21,16,86,54,9)+plate(q,26,20,76,42,7)))
 }
 const draw=name=>{
  const m=tone(name,b),i=seed(name)
  if(/^(caravane|chevre|feta|ricotta)$/.test(name))return plate(m,10,38,108,67,23)+
   plate(m,10,17,108,59,24)+path(m,5,'M15 44L33 22H94L46 31Z')+round(m,42,87,.13)+round(m,88,80,.17)
  if(/^(lemon|peach|plum|orange)_fruit_sapling$/.test(name))return place(5,4,118,plant(name))+
   round(m,38,55,.35)+round(m,84,45,.28)
  if(name==='rice'||name==='oats')return repeat(7,n=>at(26+n*37%81,23+n*53%80,plate(m,-8,-14,16,29,7),1,n*42))
  if(name==='spiced_pears')return plate(h,10,58,108,53,22)+place(24,8,80,produce('pear'))+
   rot(34,plate(h,75,20,14,71))+crumb(b,4)
  if(name==='eggs_fried')return round(d,64,64,1.26)+plate(q,14,38,100,53,20)+round(a,42,65,.4)+round(a,85,65,.4)
  if(name==='ranch')return f.jar(m)+repeat(5,n=>gem(l,35+13*n,37+n%2*22,.31))
  if(name==='whipped_cream')return plate(h,12,56,104,53,17)+plate(q,8,48,112,27,13)+
   plate(q,22,31,84,21,10)+path(q,4,'M36 31L56 24 71 6 85 15 94 31Z',3)
  if(name==='chicken_dumplings')return soup(m,false,name)+repeat(3,n=>round(q,34+n*30,42-n%2*12,.39))
  if(name==='chicken_rice')return soup(q,false,name)+repeat(7,n=>gem(m,28+n*12,30+n%3*10,.52))
  if(name==='pea_soup_pot')return soup(l,true,name)+repeat(4,n=>round(l,28+n*23,39+n%2*12,.25))
  if(name==='wellington')return steak(m)+repeat(3,n=>rot(-24,plate(b,29+n*23,37,11,49)))
  if(name.includes('sapling'))return place(5,4,118,plant(name))
  if(name.startsWith('bagel')||name.startsWith('biscuits')||name==='salami_rye')return bread(m,name)
  if(/sliced_|chips|crackers/.test(name))return repeat(3,k=>at(k*22+12,34+k*13,rot(36,plate(m,0,0,53,35,11),26,17)))
  if(/sausage/.test(name))return rot(36,repeat(name.endsWith('s')?3:2,k=>
   plate(name.startsWith('cooked')?h:w,25+k*26,24,25,83,12)))
  if(name==='eggs')return repeat(3,i=>round(q,[38,83,64][i],[52,48,80][i],.62))
  if(name==='wellington'||name.includes('wellington_'))return plateMeal(m,name)
  if(name==='cinnamon_roll'||name==='sweet_roll')return round(b,64,64,1.25)+ring(name==='sweet_roll'?q:h)+gem(q,64,64,1)
  if(name==='cream_cheese'||name==='sour_cream')return soup(q,name==='cream_cheese',name)
  if(name==='pan'||name==='cook_pan')return rot(32,plate(h,58,62,12,61)+round(d,64,47,.97)+ring(s,64,47,.97))
  if(/seeds|kernels/.test(name))return repeat(7,t=>at(25+t*29%79,27+t*37%74,
   plate(t%2?m:q,-8,-14,16,28,8),.88,(i+t*41)%180))
  if(/chopped|minced|ground|salt/.test(name))return f.dust(m)+crumb(m,7)
  if(name.includes('bucket'))return f.bucket(s,q)
  if(/pitcher|^cup/.test(name))return ring(s,93,62,.73)+plate(e,14,16,79,100,12)+
   plate(name.includes('_')?m:e,19,35,69,75,9)+plate(e,9,12,90,22,7,true)+
   (name.includes('pitcher')?path(e,3,'M4 10L34 15 20 43Z',3):'')
  if(/_pot$|^pot$|cauldron|soup|chowder|chicken_rice|dumplings|stew|oatmeal$/.test(name))
   return soup(/empty|cook_pot/.test(name)?s:m,/pot$|cauldron/.test(name),name)
  if(/_plate_|dinner_plate|_pan$|^pan$|unbaked/.test(name))return plateMeal(m,name)
  if(/_jam$|mayo|oil|rennet|ranch|^mustard$|ketchup|peanut_butter$|sour_cream|whipped/.test(name))
   return name.endsWith('jam')?f.jar(m):f.flask(m)
  if(name==='guide_book')return f.book(l)
  if(name==='cake_stand_lid')return plate(e,14,38,100,63,25)+round(b,64,28,.32)+plate(s,6,94,116,13)
  if(/pie|cake|muffin|pudding|pizza/.test(name)&&name!=='pancakes')return pastry(m,name)
  if(/wedge|chevre|ricotta|caravane|feta|cream_cheese/.test(name))return slice(m)
  if(/^(raw|aged)_/.test(name))return round(name.startsWith('aged')?h:q,64,64,1.29)+round(m,64,64,1.09)+crumb(h)
  if(/butter$|cinnamon$/.test(name))return f.ingot(m)
  if(/bacon|sausage/.test(name))return rot(35,repeat(3,t=>plate(name.startsWith('cooked')?h:w,26+26*t,18,24,93,11)+
   plate(q,31+26*t,25,5,78,2)))
  if(/cutlet|steak|porkchop|mutton|salami|pepperoni|pot_roast|^wellington$/.test(name))return steak(m)
  if(/eggs|egg_fried|spaghetti|salad|medley|guacamole|mashed|stuffing/.test(name))return plateMeal(m,name)
  if(/loaf|slice|cookie|bagel|biscuit|toast|bread|reuben|grilled|crackers|chips|ham_|beef_|monte|jelly/.test(name))
   return bread(m,name)
  if(/roll|pancakes/.test(name))return repeat(3,k=>plate(h,12,81-k*26,104,28,13)+plate(b,13,76-k*26,102,17,8))+
   gem(q,66,30,1.11)
  if(/burrito|taco/.test(name))return rot(30,sprig(name,64,81,.74)+plate(b,32,44,64,74,16))
  return produce(name)
 }
 const item=name=>{
  const body=draw(name)
  if(name.startsWith('unbaked'))return body+repeat(3,i=>gem(q,43+18*i,48+i%2*15,.58))
  if(name.includes('cooked'))return body+repeat(3,i=>rot(17,plate(d,42+i*16,43,5,41,2)))
  if(name.endsWith('milk_bucket'))return body+gem(name.startsWith('goat')?s:name.startsWith('camel')?h:q,64,72,1)
  if(name.startsWith('chopped'))return body+place(60,8,59,sprig(name))
  if(name.startsWith('raw_')&&name.endsWith('_top'))return body+f.four(gem(q,64,18,.66))
  return body
 }
 const block=key=>{
  const name=key.split('/').pop(),m=tone(name,b)
  if(/stage|sapling|herb$/.test(name))return plant(name)
  if(name.includes('vine')||name.includes('thistle'))return sprig(name)+
   (/full|thistle/.test(name)?place(30,36,70,produce(name)):'')
  if(name.endsWith('label'))return plate(q,12,21,104,86,9)+place(34,29,60,f.dust(m))
  if(/chopped|minced|ground|salt_block|sugar_block/.test(name))return f.ashlar(m,0,0,128,128)+
   f.repeatGrid(4,4,i=>gem(m,7+i%4*4,8+i%3*5,.49))
  if(key.includes('/basket/'))return f.pave(h,'basket_weave_paving')
  if(key.includes('/cauldron/'))return fill(d,2)+f.frame(s)+ring(name.includes('hot')?a:d,64,64,1.4)
  if(/churn|cinnamon_|stripped_/.test(key))return rot(name.endsWith('top')?0:90,boards(h,6))+
   (key.includes('churn')?f.frame(s):'')
  if(key.includes('/jars/'))return name==='cork'?boards(h,5):name==='parchment'?fill(q,4):f.alpha(.3,fill(e,4))
  if(key.includes('juices'))return fill(m,3)+path(m,5,'M6 77L72 14 93 27Z')
  if(key.includes('/service/'))return fill(q,4)+
   ring(name.includes('holiday')?j:name.includes('delft')?f.c.u:q,64,64,1.7)
  if(key.includes('/cheese/'))return fill(m,3)+repeat(9,i=>round(m,17+43*(i%3),16+42*Math.floor(i/3),.16+i%4*.05))+
   (name.endsWith('top')?f.frame(q):'')
  if(/dessert|savory_pie|fd_textures/.test(key))return name.includes('side')?fill(h,3)+fill(m,3,0,0,128,43)+
   repeat(6,i=>plate(m,21*i,26,21,29+i%3*10,8)):fill(m,3)+f.repeatGrid(4,4,i=>gem(i%2?m:q,16,16,.75))
  if(key.includes('/soup/'))return fill(m,3)+repeat(18,i=>gem([m,l,q,b][(i+seed(name))%4],
   i*31%120+4,i*19%120+4,.78))
  if(name.includes('pizza'))return fill(b,2)+pastry(name.includes('pepperoni')?a:b,'pizza')
  if(/dinner|tray|noodles/.test(key))return fill(m,2)+top(m,name)
  throw Error(key)
 }
 return key=>key.startsWith('item/')?item(key.slice(5)):block(key)
}
