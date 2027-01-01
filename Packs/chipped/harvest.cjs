// Tapered ribs, distinct cut faces, cap markings and carved expressions.
module.exports=f=>{
 const {at,rot,plate,ramp,path,spin,fill,repeat,gem,match,ring,alpha,frame}=f
 const {b,h,l,q,d,a,r,t,s}=f.c
 const hues={autumnkin:'c4542b',dewkin:'51b895',goldkin:'f1b124',rosekin:'de647e',end:'935294',
  kabotchkin:'57704c',nether:'a12f27',lumpkin:'bf8b51',pimpkin:'bc668d',
  bright:'91ce4e',dark:'246448',golden:'efab1b',ripe:'79ab38',rustic:'9e9945',sticky:'8eb725',
  sunny:'d1cf41',swampy:'4f7253',sweet:'71d687',tropics:'239b78'}
 const fibres={antique:'aa7132',bundled:'c59539',detailed:'d1a742',fertile:'b3aa3a',jungle:'979a2d',
  pale:'ebd995',rich:'efb639',swampy:'818339',bamboo:'9ab239',blue:'316791',brown:'886046',
  compact:'344728',crimson:'962442',leafy:'476a33',mossy:'6f912e',netherwart:'9c2530',
  rough_crimson:'753140',shroomy:'bb8256',sugarcane:'94bb54',wart:'7c2826'}
 const minerals={fine:'e3c074',giant:'d6a539',lush:'a8a13e',old:'ad8731',smooth:'e9bb4e',soft:'ffe08a',
  coarse:'d1aa75',desert:'edc37b',overgrown:'bfab69',pearl:'f4deb6',tar:'564039',wet_red:'ae502e',wet:'b19264',
  dirty:'766357',dusty:'ab9489',orange:'b16a46',rought:'797279',sandy:'b1947d',sifted:'9b9693',
  crunchy:'668538',spongy:'759341',sprinkled:'5d9234'}
 const eyes=['M18 28L52 43 20 55Z','M19 29H49V55H19Z','M14 46L32 26 53 45 32 62Z',
  'M13 54L31 31 54 56 32 47Z','M14 29L51 24 46 45 18 52Z','M24 36H43V47H24Z']
 const mouths=['M15 69L42 83 55 72 72 85 83 73 112 67 92 104H32Z',
  'M27 76L49 66H79L101 76 91 106H37Z','M14 64Q64 112 114 64Q66 145 14 64Z',
  'M23 75L45 87 64 70 82 87 105 75 83 102 64 87 44 102Z','M30 101L56 75H81L103 96 69 89Z',
  'M39 77Q68 92 97 66L87 89 53 96Z','M33 73L51 78 72 79 96 73 85 85 61 89 40 84Z']
 const faces={slight_smile:[5,6],bad_time:[1,0],boo:[2,1],creepy:[0,2],devious:[0,5],end:[4,1],horrified:[1,1],
  kitty_faced:[3,3],nether:[4,0],overjoyed:[3,2],owo:[2,3],silly:[3,5],smiling:[5,2],spooky:[2,4],
  squished_cute:[5,3],suspicious:[4,4],tiny_smug:[5,5],traditional:[0,0],upside_down:[0,0],wide_eyed:[2,2]}
 const ribs=(m,count)=>fill(m,1)+repeat(count,i=>at(i*128/count,0,
  plate(m,0,-5,128/count,138,5)+path(m,4,'M3 5L6 38 4 90Z')))
 const leaf=m=>path(m,3,'M-16 1L-6 -11 12 -9 19 0 6 12 -9 9Z',2)+path(m,4,'M-14 1L-5 -9 11 -8Z')
 return (kind,name)=>{
  const has=x=>name.includes(x),top=has('_top'),end=top||has('_bottom')
  const choice=(table,def)=>ramp(table[match(table,name)]||def)
  const flecks=(m,count,size,shade)=>repeat(count,i=>at(6+(i*47+i*i*3)%118,6+(i*71+i*i*7)%117,
   path(m,shade??(i%2?2:4),'M-6 1L0 -4 7 -1 4 3 -4 5Z'),size*(.7+i%3*.22),i*51))
  if(kind==='carved_pumpkin'||kind==='jack_o_lantern'){
   const [x,y]=faces[name.replace('_'+kind,'')]
   const cut=m=>path(m,3,eyes[x])+f.mirror(128,path(m,3,eyes[x]))+path(m,3,mouths[y])
   const lit=kind==='jack_o_lantern'
   return ribs(ramp('de741d'),6)+rot(has('upside')?180:0,at(0,4,cut(d))+cut(lit?q:d)+
    (has('kitty')?path(d,0,'M3 58L36 67 4 64Z M124 58L92 67 124 64Z'):''))
  }
  if(kind==='pumpkin'||kind==='melon'){
   const m=choice(hues,'ed7521'),melon=kind==='melon'
   const ribsCount=melon?9:6
   const skin=end?fill(m,3)+spin(ribsCount,path(m,2,'M51 -34L64 58 70 -34Z')+
    path(m,4,'M72 -29L68 30 82 -29Z'))+gem(top?h:m,64,64,top?1:.48):ribs(m,ribsCount)
   return skin+(has('dirty')?flecks(h,36,1.5):has('overgrown')?repeat(9,i=>at(i*15,i*31%26,leaf(l),.95,i*67)):'')
  }
  if(has('hay')||has('kelp')){
   const m=choice(fibres,'73833a'),count=has('compact')?12:8
   const cut=fill(m,2)+repeat(36,i=>at(10+i%6*21,10+Math.floor(i/6)*21,gem(m,0,0,.8)+gem(h,0,0,.28)))
   const strap=plate(h,0,16,128,11,2)+plate(h,0,101,128,11,2)
   return end?cut+(has('bundled')?rot(90,strap):''):ribs(m,count)+flecks(m,28,.65)+strap
  }
  if(has('mushroom')){
   if(kind==='mushroom_stem'){
    const m=choice({broken:'bca888',grimy:'a49271',old:'978378',poisonous:'adbd85',
     smooth:'ead7b9',warm:'dbac86'},'dbcaac')
    if(has('blooming'))return fill(m,3)+flecks(m,18,1,2)+flecks(r,7,1.15,3)
    return ribs(m,6)+flecks(m,has('smooth')?4:29,1)
   }
   const red=kind==='red_mushroom_block'
   const m=ramp(red?has('dark')?'922037':has('light')?'ed614b':'cf332d':
    has('dark')?'75433a':has('light')?'c99971':'a8704e')
   const spots=red||has('white')?ramp('fae7dc'):m
   const field=fill(m,3)+alpha(.55,flecks(m,21,.96,2))
   if(has('smooth'))return field
   if(has('scaled'))return field+repeat(3,i=>at(0,40*i,
    path(m,2,'M0 4L25 0 64 26 102 0 128 5V15L99 11 64 39 27 12 0 14Z')))
   const dot=(x,y,k)=>at(x,y,path(m,1,'M-12 2L-6 -9 5 -10 12 2 7 12 -9 11Z')+
    path(spots,spots===m?2:3,'M-12 0L-5 -10 6 -11 12 0 4 9 -8 8Z')+
    path(spots,spots===m?3:5,'M-11 0L-5 -10 6 -11 0 -4Z'),k)
   if(has('freckled'))return field+repeat(16,i=>dot(11+i%4*31+i*7%14,9+Math.floor(i/4)*31+i*11%13,.4+i%3*.19))
   if(has('spotted'))return field+dot(30,28,.87)+dot(90,59,.95)+dot(55,105,.74)
   if(has('dotted'))return field+dot(21,95,.84)+dot(104,98,.94)+dot(64,27,1.57)
   return field+dot(38,38,1.25)+dot(92,84,2)+(has('sprinkled')?dot(28,102,.65)+dot(92,27,.51):'')
  }
  if(kind==='moss_block'){
   const m=choice({old:'77703a',smooth:'819646',blobby:'608137',crunchy:'648136',spongy:'678d44'},'718f39')
   const face=fill(m,3)+flecks(m,has('smooth')?12:has('blobby')?44:26,has('crunchy')?.9:1.55)
   if(has('spongy'))return face+flecks(m,15,1.1,1)
   if(has('sprinkled'))return face+flecks(m,37,.42,5)
   if(!/^(blue|red|yellow|lime)_/.test(name))return face
   const bloom=choice({blue:'6fc2e1',red:'d34346',lime:'bed84b',yellow:'f8c840'})
   return face+repeat(5,i=>at(15+i*43%103,16+i*69%98,
    at(-64,-64,spin(5,path(bloom,4,'M57 64L55 54 62 46 71 49 69 55 64 64Z',2))+gem(h,64,64,.42)),.56))
  }
  if(has('leaves')||kind==='vine'){
   const tree=['oak','birch','dark_oak','spruce','acacia','jungle']
    .indexOf(name.split('cherry_')[1]?.split('_leaves')[0])
   const m=choice({nether:'ad3155',warped:'289081',poisonous:'93bc35',ivy:'317438',lush:'619631',
    long:'49752e',thicc:'527d41',leafy:'74a647',thin:'649957'},'64863c')
   if(kind==='vine')return repeat(has('thin')?2:has('thicc')?5:3,i=>at(16+i*(has('thicc')?24:41),0,
    path(m,1,'M-3 0L5 0 0 45 8 86 3 128H-2L2 86 -6 45Z')+
    repeat(has('long')?7:5,j=>at(j%2?9:-6,8+j*(has('long')?18:25),leaf(m),has('thin')?.52:.86,j%2?40:-40))))
   return f.foliage({color:m[3],density:4,size:.92,seed:123+tree*19})+
    repeat(6+tree,i=>gem(b,12+i*37%104,9+i*63%109,.55))
  }
  if(kind==='bone_block'){
   const m=has('dark')?s:has('basalt')?d:q
   const body=top?fill(m,3)+ring(m,64,64,1.42)+ring(m,64,64,.85)+gem(h,64,64,.54):ribs(m,5)
   const belt=plate(h,0,52,128,17,4)
   if(has('roped'))return body+(has('double')?at(0,-30,belt)+at(0,34,belt):belt)
   if(has('reinforced')||has('gilded'))return body+frame(has('gilded')?b:s)
   if(has('tiled'))return body+plate(m,0,60,128,8,2)+plate(m,60,0,8,128,2)
   if(has('weaved'))return body+rot(45,belt)+rot(-45,belt)
   if(has('inscribed'))return body+spin(4,gem(h,64,28,.57))
   return body+flecks(m,has('fractured')?21:has('cracked')?8:has('dark')?5:40,1.33)
  }
  const wart=has('wart'),soul=has('soul')
  const m=wart?(has('warped')?t:r):soul?h:choice(minerals,has('moss')?'548542':'a27c48')
  const style=name.split('_')[0]
  const n=['crumbled','dried','erratic','eyed','patched','porous','rough','scabbed','scaled','seared',
   'semi','speckled','spongy','fine','glowing','graveled','happy','hardened','lauching','meming','reanimated',
   'scared','sifted','smoothed','trampled','old','smooth'].indexOf(style)+1
  const holes=has('sponge')||has('porous')||has('spongy')
  const grain=fill(m,3)+flecks(m,17+n*2,has('fine')?.46:1+n%4*.34)+
   (holes?flecks(m,has('giant')?8:21,has('giant')?2.6:1.3,1):'')
  if(soul)return grain+repeat(4,i=>at(i%2*64,Math.floor(i/2)*64,
   gem(has('glowing')?t:d,19,22,.42+n%3*.11)+gem(has('glowing')?t:d,43,22,.42+n%3*.11)+
   (has('scared')?gem(d,32,44,.86):has('meming')?plate(d,16,40,32,7,2):
    rot(has('happy')||has('lauch')?180:0,path(d,1,'M11 51L27 36H41L54 51 32 45Z'),32,43))))
  return grain+(has('eyed')?gem(b,64,64,2)+gem(d,64,64,.9):'')
 }
}
