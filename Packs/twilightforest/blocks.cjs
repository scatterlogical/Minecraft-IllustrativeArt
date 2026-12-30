module.exports=f=>{
 const {d,s,h,b,j,v,k,q,l,a,t,e,w,m,u}=f.c
 const {ring,plate,frame,repeat,place,gem,rot,round,ashlar,fill,path,small,rune,board,slab,pave}=f
 const devices={antibuilder:'no',antibuilt:'shield',builder:'earth',firejet:'fire',ghasttrap:'death',ghasttraplid:'eye',
  lock:'link',reactor:'bolt',reappearing:'portal',smoker:'mist',vanish:'wind'}
 const directions={up:-90,left:180,right:0,down:90}
 return (key,c)=>{
  const name=key.split('/').pop(),has=x=>name.includes(x),n=Number(name.at(-1))||0
  const stone=has('moss')?l:has('weather')||has('worn')?h:has('castle')?q:has('under')?w:has('naga')?k:s
  if(has('berry'))return f.canopy(has('ore')?h:l)+(has('ripe')?
   repeat(6,i=>round(c,19+i*18,35+(i*37)%71,.32)):'')
  if(has('towerdev')){
   const id=name.split('_')[1],light=has('timeout')?a:has('_on')?t:has('_off')?s:j
   return f.boards(n===1?h:k)+frame(d)+small(f.medallion(n===1?b:s,rune(light,devices[id])),92)
  }
  if(key.includes('pedestal/')){
   if(has('glow'))return f.four(gem(t,64,20,.85))
   return slab(d)+small(rune(has('latent')?s:b,has('hydra')?'fire':has('lich')?'death':has('naga')?'eye':
    has('snow')?'frost':has('ghast')?'mist':'star'),92)
  }
  if(has('bookshelf')){
   if(has('side')||has('top'))return f.boards(h,has('side')?4:6)
   return fill(d,2)+(has('empty')?'':repeat(14,i=>{
    const x=i%7*17+5,y=54+61*Math.floor(i/7),height=31+(i*7+n*13)%21
    return plate([k,j,l,t,b][(i+n)%5],x,y-height,16,height,3)+plate(b,x+3,y-9,10,3,1)
   }))+repeat(3,i=>board(h,0,i*59,128,10,i))
  }
  if(has('planks'))return repeat(4,i=>board(c,0,i*32,128,32,i+n))
  if(key.includes('wood/door/'))return has('side')?f.boards(c,3):f.draw(has('upper')?'block/door_top':
   'block/door_bottom',c,c)
  if(has('trapdoor'))return f.draw(key,c,c)
  if(has('log_core'))return rot(90,f.boards(c,7))+ring(d)+gem(has('_on')?b:c,64,64,1.44)
  if(has('_log')){
   const wood=f.draw(key,c,c)
   return has('stripped')?wood+f.alpha(.35,fill(c,3)):wood
  }
  if(has('castleblock_magic'))return f.spin(n+3,f.line(v,'M64 64L37 34 51 13',5))
  if(has('castle_door'))return f.boards(k)+frame(q)+f.small(f.eye(has('active')?t:s))
  if(has('roof'))return pave(v,'running_bond')
  if(has('pillar')||has('twisted')){
   if(has('end'))return ashlar(stone,0,0,128,128)+frame(d)+ring(stone)
   const shaft=repeat(4,i=>plate(stone,i*32,0,32,128,3))
   return rot(has('_h')?90:0,shaft+(has('encased')?frame(b):has('bold')?frame(d):'')+
    (has('twisted')?path(d,2,'M0 3L128 84V100L0 19Z'):has('alt')?plate(d,0,58,128,12):''))
  }
  if(has('naga')||has('spiral')){
   const dir=directions[Object.keys(directions).find(has)]??0
   const mark=has('tip')||has('etched')?f.arrowAt(d,dir):has('spiral')?
    rot(dir,f.line(d,'M10 105H108V18H32V79H79V47H54',8)):has('long')?plate(d,45,0,35,128):''
   return ashlar(stone,0,0,128,128)+mark+(has('tip')?frame(d):'')
  }
  if(has('terrorcotta')){
   const index='abcd'.indexOf(name.at(-1))
   return fill(w,3)+rot(90*Math.max(index,0),f.line(b,has('lines')?'M32 0V128M96 0V128':
    has('arcs')?'M0 64Q64 0 128 64':'M0 64Q64 64 64 0M64 128Q64 64 128 64',9))
  }
  if(has('towerwood'))return f.boards(has('moss')?l:h,has('alt')?6:4)+(has('infested')?f.eye(d):
   has('encased')?frame(d):has('cracked')?path(d,1,'M34 0L71 58 51 75 91 128 44 75 62 57Z'):'')
  if(/brick|mazestone|tiles|deadrock/.test(name)){
   const base=has('brick')?pave(stone,has('large')||has('thick')?'square_paving':'running_bond'):
    has('tile')||has('cut')?pave(stone,'square_paving'):has('mosaic')?pave(stone,'basket_weave_paving'):
     ashlar(stone,0,0,128,128)
   return base+(has('cracked')?path(d,1,'M24 0L65 45 47 71 88 128 35 72 56 46Z'):has('border')?frame(d):
    has('decorative')?f.star(d):'')
  }
  if(has('force'))return f.glass(c)+f.alpha(.51,f.four(plate(c,0,0,128,6)))
  if(has('jar'))return has('side')?f.glass(e):has('cork')?f.boards(h):f.glass(e)+frame(s)
  if(has('spawner'))return frame(d)+f.four(plate(d,29,0,10,128))+small(has('boss')?f.skull(j):f.eye(v))
  if(has('glass')||has('window'))return f.glass(t)+frame(has('window')?h:v)
  if(has('cloud'))return fill(has('rain')?s:q,3)+f.alpha(.36,f.rune(has('snow')?e:q,has('wispy')?'wind':'mist'))
  if(has('rope'))return repeat(5,i=>plate(h,53,i*26,22,24))+(has('knot')?ring(h):'')
  if(has('slider'))return rot(has('_v')||has('_90')?90:0,slab(s)+(has('top')?ring(d):f.arrowAt(d)))
  if(has('trollsteinn'))return ashlar(d,0,0,128,128)+(has('light')?f.four(gem(t,43,22,.52)):'')
  if(has('carpet')||has('fur'))return f.cushion(has('fur')?q:j)
  if(has('pattern'))return f.four(f.leaf(c,64,64,0))
  if(has('ironwood_frame'))return frame(c)
  if(has('block'))return has('slime')?fill(t,3)+f.glass(t):has('liveroot')?f.boards(h):slab(c)
  if(has('root'))return rot(90,f.boards(h,6))
  if(has('soil_glow'))return f.four(gem(l,44,28,.73))
  if(has('soil'))return pave(h,'flagstone')
  if(has('ladder'))return plate(s,11,0,12,128)+plate(s,105,0,12,128)+repeat(4,i=>plate(s,12,i*32+8,104,13))
  if(has('wrought'))return repeat(4,i=>plate(d,i*32+9,0,14,128))+plate(d,0,52,128,13)
  if(has('cinder'))return has('top')?slab(d):f.boards(d,has('side')?6:4)
  if(has('candelabra'))return repeat(3,i=>place(2+40*i,10+20*(i%2),43,f.candle(q)))+plate(b,17,68,94,14)+
   plate(b,57,80,14,48)
  if(has('lily'))return f.bud(q)
  if(has('rose')||has('sapling'))return f.sprig(l,has('rose')?j:m)
  if(has('clover')||has('moss'))return f.canopy(l)
  if(has('mushgloom'))return f.bud(v)
  if(has('fiddlehead'))return f.sprig(l)
  throw Error(key)
 }
}
