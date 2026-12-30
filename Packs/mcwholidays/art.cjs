// Seasonal enamel, gift wrap, cut paper and jack-o-lantern expressions.
module.exports=kit=>{
 const f=require('../../Workshop/fabric.cjs')(kit)
 const {fill,plate,round,path,at,repeat,rot,ring,gem,place,paint}=f
 const {b,q,d,j,l,s,h,e,a,w,v}=f.c
 const bell=path(b,3,'M11 94L31 72 39 30 62 15 85 28 96 72 117 93Z',5)+
  path(b,5,'M38 72L45 38 62 29 49 63Z')+round(b,64,99,.36)+plate(b,9,85,110,16)
 const gift=m=>plate(m,1,1,126,126)+plate(b,51,0,26,128)+plate(b,0,51,128,26)
 const tree=plate(h,56,77,16,47)+repeat(3,i=>at(0,-25*i,path(l,3,'M64 56L10 103H118Z',4)+gem(j,50,84,.64)))+
  gem(b,64,14,.86)
 const ghost=path(q,4,'M6 112L20 44 37 16 73 8 103 33 117 117 84 95 62 120 38 99Z',5)
 const bat=path(d,2,'M4 28L51 50 48 21 64 35 80 21 77 50 124 28 110 55 113 78 87 73 64 104 41 73 15 78 18 55Z',5)+
  gem(j,56,55,.52)+gem(j,72,55,.52)
 const candy=path(j,3,'M18 111V32L36 9H90L111 32V60H86V37L47 36V111Z',4)+
  repeat(3,i=>at(0,i*24,path(q,4,'M20 49L45 36V46L20 60Z')))
 const stocking=path(j,3,'M56 14H104V98L75 117H24L10 87 53 73Z',4)+plate(q,45,7,69,29)+gem(q,31,94,1.3)
 const hat=path(v,3,'M10 99L33 83 54 21 96 9 78 32 92 83 120 98Z',4)+plate(b,27,75,72,14)
 const face=name=>{
  const m=name.startsWith('lit')?a:d
  const angry=/evil|angry|haunting/.test(name)
  const gasp=/shocked|screaming|surprised|boo/.test(name)
  const eye=angry?path(m,3,'M16 26L56 44 48 57 31 53Z',3):round(m,37,44,gasp?.31:.22)
  return eye+f.mirror(128,eye)+(gasp?round(m,64,86,name.includes('screaming')?.53:.32):
   angry?path(m,3,'M18 98L39 72 79 66 109 94 76 83 47 94Z',4):
   name.includes('smile')?path(m,3,'M13 64L59 79 115 61 85 101 42 104Z',4):
   path(m,3,'M24 74L49 83H77L105 71 83 95 45 97Z',3))
 }
 return key=>{
  const name=key.split('/')[1],has=t=>name.includes(t)
  const colors={...f.dyes,golden:'fcb832',silver:'c2d8dd',dark_blue:'263d7c'}
  const m=f.match(colors,name)?f.color(colors,name):j
  const paper=body=>has('doormat')?f.cushion(h)+place(17,17,94,body):rot(has('_2')?12:has('_3')?-12:0,body)
  if(has('candy_cane'))return at(4,14,rot(23,candy),.94)
  if(has('candy'))return fill(m,3)+repeat(has('slim')?8:4,i=>rot(45,fill(q,4,0,i*(has('slim')?20:40)-15,128,9)))
  if(has('present'))return paper(gift(m)+(has('top')?rot(35,ring(b,42,64,.67)+ring(b,86,64,.67)):''))
  if(has('ribbon'))return fill(m,3)+repeat(4,i=>plate(m,i*32,0,32,128,2))
  if(has('christmas_lights'))return plate(l,0,11,128,8)+repeat(4,i=>plate(d,11+i*32,16,10,18)+
   gem(name==='christmas_lights'?[a,j,l,e][i]:m,16+i*32,45,1.17))
  if(has('garland'))return rot(has('vertical')?90:0,repeat(7,i=>at(3+i*20,has('_2')?62-i*3:43+i*3,
   round(l,0,0,.42)+gem(m,3,8,.72))))
  if(has('ornament'))return paper(plate(b,48,4,32,28)+round(m,64,70,1.19)+f.spark(q,43,51,.64))
  if(has('gravestone'))return f.ashlar(s,0,0,128,128)+(has('outlined')?f.frame(d):'')+
   (has('text')?repeat(4,i=>plate(d,22,31+i*16,78-i*3,7,2)):'')
  if(has('icicle'))return repeat(has('big')?1:3,i=>at(46*i,0,path(e,4,'M1 3H37L22 117Z',3)+
   path(e,2,'M22 102L26 10H34Z'),has('big')?1:1-i*.21))
  if(has('pumpkin'))return paper((has('carved')||has('lit')?fill(w,3):round(w,64,64,1.34))+face(name))
  if(has('ghost'))return paper(ghost+(has('blank')?'':face(name)))
  if(has('snowman'))return fill(q,4)+face(name)+path(w,3,'M53 59L91 70 52 73Z',3)
  if(has('bell'))return name.endsWith('top')?fill(b,3)+ring(b):name.endsWith('side')?fill(b,3)+plate(b,0,93,128,21):
   paper(has('bells')?place(0,4,78,bell)+place(48,44,80,bell):bell)
  if(has('spider'))return paper(f.four(rot(23,plate(d,2,53,124,9)))+round(d,64,64,.75)+gem(j,64,64,1))
  if(has('wreath'))return paper(ring(l,64,64,1.62)+f.spin(8,gem(j,64,16,.76)))
  if(has('tree'))return paper(tree)
  if(has('bat'))return paper(bat)
  if(has('star'))return paper(f.spin(5,path(b,3,'M48 61L64 6 80 61Z',3))+gem(q,64,64,1.63))
  if(has('hat'))return paper(has('witch')?hat:path(j,3,'M14 95L51 16 98 34 109 66 80 51 96 95Z',5)+
   plate(q,9,87,92,22)+round(q,108,67,.34))
  if(has('stocking')||has('sock'))return paper(stocking)
  if(has('reindeer'))return paper(path(h,3,'M37 70L8 21 28 34 33 5 54 66H74L95 5 100 34 120 21 91 70Z',5)+
   round(h,64,78,.92)+round(j,64,93,.33))
  if(has('cat'))return path(d,2,'M12 16L46 37H83L115 16 108 94 63 119 18 94Z',4)+gem(l,42,62,.97)+gem(l,86,62,.97)
  if(has('potion'))return f.flask(m)
  throw Error(key)
 }
}
