// A woodcut panorama on the 498 x 286 summit page.
const {ink,box,trace,on,scale,repeat,fill,ring,dot,path,blend,spark}=require('./enamel.cjs')
function peak(x,y,size){
  const silhouette='M0 128L30 82L45 75L70 27L83 21L100 0L132 48L148 60L162 90L205 128Z'
  const shaded='M100 0L132 48L148 60L162 90L205 128H91L88 105L105 72L96 48Z'
  const snow='M44 77L70 27L83 21L100 0L132 48L146 59L131 55L124 62L105 42L97 68L90 59L74 76L81 54Z'
  return on(x,y,scale(size,size,trace(silhouette,'#423751',2.6,'#8d6a85')+
    fill(shaded,'#474574')+fill('M100 0L83 52L59 78L68 57L45 75L70 27L83 21Z','#e68d85')+
    fill('M30 82L45 75L33 91L22 102ZM78 89L88 70L84 109L73 124L74 98L53 116Z','#ae7f92')+
    fill('M140 63L174 112L147 97L153 116L105 65L121 76L118 55Z','#686091')+
    fill(snow,'#ffd6b2')+fill('M100 0L132 48L146 59L131 55L124 62L105 42L97 68L102 32L97 38Z','#c1b6d6')+
    fill('M100 0L85 32L65 45L71 27L83 21Z','#fff7e0')+path('M40 101L51 82M49 103L59 89','#ebbcac',1.6)))
}
function fir(x,y,size,shade,lit){
  return on(x,y,scale(size,size,box(-1,8,2,28,shade)+repeat(3,i=>on(0,7*i,scale(1+i*.32,1,
    fill('M0 0L-6 16L-1 14L6 16Z',shade)+fill('M0 0L-6 16L-2 12Z',lit))))))
}
module.exports=function mountains(){
  let art=box(0,0,498,286,ink)
  art+=repeat(56,i=>box(5,5+i*3,488,3.2,i<34?blend('#292554','#aa567b',i/34):blend('#aa567b','#ffc785',(i-34)/22)))
  art+=repeat(27,i=>dot(12+i*47%472,9+i*67%82,.5+i%3*.3,'#ffdebc'))
  art+=on(191,23,scale(.4,.4,spark('#ffdd94')))+on(372,17,scale(.32,.32,spark('#cccefb')))
  art+=dot(306,122,34,'#ffb474')+dot(306,122,31,'#fff2b3')
  art+=repeat(8,i=>on(19+i*59,48+(i*53)%66,
    fill('M0 7L22 4L28 0L43 4L67 7Z',i%2?'#dd7b88':'#f59980')))
  art+=fill('M6 106L79 147L240 120L273 144L312 130L368 114L490 137V207H6Z','#a56580')
  art+=peak(137,83,.88)+peak(303,62,.93)+peak(25,23,1.44)
  art+=fill('M6 122L70 161L98 152L191 189L245 182L284 190L343 170L389 168L459 120L492 109V233H6Z','#30345d')
  art+=fill('M6 162L134 181L225 200L314 197L451 159L492 155V219H6Z','#21506a')
  art+=repeat(42,i=>fir(13+i*11.4,198-Math.abs(i-22)*1.56-(i*13%12),.4+(i%3)*.13,'#172e49','#327071'))
  art+=box(6,207,486,73,'#253e65')+box(6,209,486,1.5,'#e28281')
  art+=repeat(47,i=>box(10+i*73%424,212+i*23%64,6+(i*7)%55,1+i%2,'#37638b'))
  art+=repeat(24,i=>box(276+i*19%25,208+i*2.8,31+(22-i)*1.1,1.5,i%3?'#f49e78':'#ffcf88'))
  art+=fill('M6 190L163 219L114 232L148 235L255 279H6ZM492 184L381 213L423 221L352 235L492 252Z','#121f38')
  art+=repeat(11,i=>fir(29+i*13,269-(i*13%31)-i*2-(10-i)*7,1+(10-i)*.22,'#10162e','#246265'))
  art+=repeat(6,i=>fir(398+i*13,205-i*9,1+i*.22,'#141932','#29637d'))
  art+=ring(3,3,492,280,4,ink,6)+ring(6,6,486,274,3,'#cc913b',1.6)
  for(const x of [7,491])for(const y of [7,279])art+=on(x-6,y-6,scale(.5,.5,spark('#ffe597')))
  return art
}
