module.exports=f=>{
 const {ramp,match,rock,dyes,color,fill,plate,path,repeat,gem,ring,glass,flask,rod,rot,group,at,place,frame,
  spin,four,pin,alpha,fire,slab,boards,handle,gear,book,box,hook,eye,bolt,vent,arrow,repeatGrid,pave}=f
 const {h,b,d,r,s,m,t,g,l,a,o,q,k,v,y}=f.c
 const metals={diamond_block:'49dedc',emerald_block:'30bc78',iron_block:'c2c4c9',gold_block:'f6c53a',
  netherite_block:'584750',waxed_copper_block:'c47950',waxed_exposed_copper:'a77762',waxed_weathered_copper:'749681',
  waxed_oxidized_copper:'53aa94'}
 return (material,style,id,item,name)=>{
  const has=word=>name.includes(word)
  const pick=match(dyes,name)?color(dyes,name):null
  const ribs=(tone,count)=>repeat(count,i=>plate(tone,128*i/count,0,128/count,128,4))
  if(material==='chisel')return rot(42,handle(h)+rod(s,50,4,28,62)+plate(b,43,59,42,12))
  if(material==='needles')return rot(45,rod(s,39,5,8,115)+rod(s,78,5,8,115)+ring(r,64,64,.98))
  if(material==='watering_can')return ring(t,92,68,.76)+rot(-41,rod(t,28,11,16,68),36,66)+plate(t,28,41,64,68,6)
  if(material==='saw')return rot(38,plate(s,44,7,44,88,4)+repeat(8,i=>gem(s,43,13+i*10,.33))+plate(h,36,90,60,29))
  if(material==='alchemy_book')return book(v)
  if(material==='multimeter')return f.filter(s,bolt(b))
  if(material==='pointed_dripstone'){
   const stone=color({...rock,packed_ice:'7ca8dd',...(!item?{smooth_basalt:'65626c'}:{}),
    basalt:'585565',endstone:'d2cb92',netherrack:'853f42'},
    name.split('_pointed_dripstone')[0])
   const w=has('base')?59:has('middle')?41:has('frustum')?34:20
   const top=has('merge')?15:has('tip')||item?2:w*.73
   const spike=path(stone,3,'M'+(64-w)+' 128L'+(64-top)+' 0H'+(64+top)+'L'+(64+w)+' 128Z',3)+
    path(stone,1,'M65 0L'+(64+w-2)+' 128H58Z')+path(stone,4,'M62 20L'+(68-w)+' 117 57 95Z')
   return has('down')?rot(180,spike):spike
  }
  if(material==='lantern'||material==='soul_lantern'){
   const tone=pick||(has('soul')?g:a)
   if(item)return ring(s,64,22,.49)+plate(tone,24,29,80,80,12)+plate(d,15,25,98,13,4)+
    plate(d,19,98,90,14,4)+place(35,38,58,fire(tone))
   return fill(tone,3)+frame(has('wood')?h:s)+repeat(3,i=>plate(tone,25+i*31,10,10,108,3))
  }
  if(has('torch'))return rod(h,52,43,24,85)+place(31,0,66,fire(has('redstone')?r:a))
  if(has('leaves')||has('vine')||has('moss_block')){
   const leaf=has('dead')?h:has('frosted')?g:pick||l
   const tree=material.endsWith('_leaves')
   const foliage=tree?f.foliage({color:leaf[3],density:4,size:.93,seed:name.length*13,
    form:material.startsWith('spruce')?'spear':material.startsWith('birch')?'broad':'oak'}):
    repeat(33,i=>at((i*47)%128,(i*31)%128,
    path(leaf,3,'M-19 0L-4 -14 19 -7 8 11 -9 13Z',2)+path(leaf,4,'M-15 0L-4 -12 13 -7 0 -5Z'),1,i*37))
   return (tree||has('vine')?'':fill(leaf,1))+foliage+(has('apple')||has('cherry')||has('flower')?
    repeat(7,i=>gem(has('golden')?b:has('apple')?r:has('cherry')?m:q,8+i*21%119,7+i*43%112,.48)):'')
  }
  if(metals[material]){
   const mat=ramp(metals[material])
   if(has('sheet'))return fill(mat,3)+frame(mat)
   if(has('shuttered'))return vent(mat)
   if(has('layered')||has('stacked')){
    const count=has('stacked')?3:6
    const rails=rot(90,ribs(mat,count))
    return rails+alpha(.48,path(mat,5,'M0 87L87 0H113L0 113Z M53 128L128 53V60L60 128Z'))
   }
   if(has('panels'))return pave(mat,'square_paving')
   if(has('pressed'))return slab(mat)+plate(mat,14,14,100,100,8,true)
   if(has('reinforced'))return slab(mat)+four(plate(mat,34,6,60,17,5))
   if(has('embossed'))return slab(mat)+gem(mat,64,64,2.3)
   if(has('engraved'))return slab(mat)+ring(mat,64,64,1.27)
   return slab(mat)+(has('ancient')?four(gem(mat,64,28,.77)):has('chipped')?path(mat,1,'M0 33L43 61 0 45Z'):'')
  }
  if(has('ladder'))return rod(h,10,0,12,128)+rod(h,106,0,12,128)+repeat(4,i=>plate(h,6,6+i*32,116,12))
  if(has('iron_bars'))return repeat(4,i=>plate(s,10+i*32,0,12,128,2))+plate(s,0,59,128,10,2)
  if(has('cobweb'))return spin(8,plate(y,61,0,6,64,1))+ring(y,64,64,1.32)+ring(y,64,64,.66)
  if(/lamp|light|glowstone|sea_lantern/.test(material)){
   const tones={sea_lantern:'8ed6cd',ochre_froglight:'f4cb79',verdant_froglight:'95e99e',
    pearlescent_froglight:'ebbbed',shroomlight:'f19454',glowstone:'ecad4f'}
   const tone=tones[material]?ramp(tones[material]):a
   const face=has('hived')?pave(tone,'honeycomb_paving'):fill(tone,4)+frame(h)
   if(has('smooth'))return fill(tone,4)+frame(tone)
   if(has('ornate'))return face+spin(6,gem(tone,64,29,.88))
   if(has('reinforced'))return face+frame(s)
   if(has('thick'))return face+ring(tone,64,64,1.48)
   return face+(has('fancy')?spin(8,gem(tone,64,30,.74)):has('edged')?frame(tone):
    has('inlay')?ring(tone,64,64,1.41):four(plate(tone,52,0,24,44,4)))
  }
  if(material==='pumpkin'||material==='jack_o_lantern'||material==='carved_pumpkin'||material==='melon'){
   const tone=material==='melon'?l:has('dew')?t:has('autumn')?r:pick||o
   if(has('top')||has('bottom'))return fill(tone,3)+spin(8,gem(tone,64,23,1.03))+gem(h,64,64,1)
   const face=ribs(tone,6)
   if(material==='pumpkin'||material==='melon')return face
   return face+path(material==='jack_o_lantern'?a:d,3,'M13 18L52 46 19 55Z M115 18L77 46 109 55Z '+
    'M13 69L38 81 45 70 65 85 84 69 94 81 115 67 96 106 32 106Z',4)
  }
  if(has('mushroom'))return fill(pick||q,3)+repeatGrid(3,3,i=>gem(q,20,21,.53))
  if(has('bone'))return ribs(q,5)
  if(has('hay')||has('kelp'))return ribs(has('hay')?b:l,9)+plate(h,0,17,128,11)+plate(h,0,100,128,11)
  if(!item)throw Error('Missing Chipped detail '+name)
  const tone=has('soul')?h:has('wart')?has('warped')?t:r:has('sponge')?b:has('gravel')?s:pick||q
  return fill(tone,3)+repeat(45,i=>at(i*37%128,i*69%128,path(tone,i%2?2:4,'M0 0L3 -6 12 0 6 7Z'),.77,i*29))
 }
}
