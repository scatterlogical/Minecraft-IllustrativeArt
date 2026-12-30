// Repeatable borders, display strips and texture panels.
const {ink,box,trace,palette,shine,dim,on,scale,rot,repeat,fill,alpha,ring,dot,path,full,stone,well,
  strip,frame,stud,spark}=require('./enamel.cjs')
const {button}=require('./signs.cjs')
const colors='red orange gold lime green teal blue navy violet purple pink red'.split(' ')
const rune=(c,r)=>rot(r,trace('M12 1L17 8L13 22L7 11Z',ink,1,c)+fill('M12 2L13 19L8 11Z',shine(c,.66)))
function board(w,h,c,key){
  const beam=key.includes('hanging_sign')||key.includes('hanging/')||key.includes('sign')
  let b=box(0,0,24,4,dim(c,.2))+box(0,0,24,.73,shine(c))
  for(const x of [3.5,19])b+=box(x,2,1.55,9,ink)+box(x+.15,2,.52,8,'#989caa')
  b+=box(0,9,24,15,dim(c,.4))+box(.15,9.15,23.7,14.6,c)
  b+=repeat(5,j=>path('M.3 '+(10+j*2.8)+'q4 -1 10 0t13.4 0',j%2?dim(c,.13):shine(c,.12),.44))
  b+=repeat(2,j=>dot(1+j*22,10,.62,ink)+dot(1+j*22,10,.33,shine(c,.6)))
  if(!beam)b+=path('M2 18Q9 16 14 18T22 18',shine(c,.12),.4)
  return full(w,h,b)
}
function moteField(w,h,c,n,dots=false){
  return repeat(n,i=>{
    const s=Math.max(.15,Math.min(w,h)*(1+i%4)*.006)
    const x=(w-2*s)*((i*53+21)%137)/137
    const y=(h-2*s)*((i*i*17+23*i+4)%139)/139
    return dots?dot(x+s,y+s,s,c):on(x,y,full(2*s,2*s,spark(shine(c))))
  })
}
function night(w,h,c,opaque){
  const b=opaque?box(0,0,w,h,dim(c,.85)):''
  return b+alpha(.11,full(w,h,repeat(5,i=>on(i,-i*.5,scale(.86,.87,
    fill('M0 18Q6 14 8 9Q10 3 18 4Q11 10 12 14Q10 20 0 18Z',c))))))+
    moteField(w,h,shine(c,.65),47)
}
function paper(w,h,c,n){
  const b=stone(w,h,shine(c,.63))
  if(n==='paper')return b
  if(n==='ledger')return b+repeat(Math.max(1,Math.floor(h/16)-1),j=>{
    const y=(j+1)*16
    return ring(5,y-5,5,5,.9,dim(c,.4),.56)+box(13,y,w-18,.43,dim(c,.44))
  })
  return b+box(w*.491,2,w*.018,h-4,dim(c,.15))+box(w*.51,2,w*.006,h-4,shine(c,.93))
}
function trim(w,h,c){
  const n=h/64
  return repeat(n,j=>{
    const q=.5+.5*Math.sin(j*2*Math.PI/n)
    const z=shine(c,q*.48)
    let p=box(12,4,w-24,2,z)+box(12,54,w-24,2,z)
    for(const x of [10,w-14]){
      p+=box(x,6,3,49,dim(z,.25))
      for(const y of [2,47])p+=on(x-4,y,full(12,12,stud(z)))
      p+=on(x-3,19,full(10,22,rune(z,0)))
    }
    return on(0,64*j,p+on(w*.5-15,1,full(30,9,rune(z,90))))
  })
}
function banner(w,h,c){
  return repeat(Math.floor(h/18),i=>{
    const phase=(i%15)/15
    let art=box(0,0,w,18,dim(c,.5))+box(0,1,w,16,c)
    art+=repeat(4,j=>on(-40+phase*36+j*58,0,fill('M0 17L38 1H49L11 17Z',shine(c,.25))))
    art+=on(72,0,full(18,18,rot(i*6,button('gear','light'))))
    return on(0,18*i,art)
  })
}
module.exports=function pattern(name,c,w,h,key,state){
  const local=b=>full(w,h,b)
  const base=state?c:palette('paper')
  if(name==='signboard')return board(w,h,c,key)
  if(name==='banner')return banner(w,h,c)
  if(name==='trim')return trim(w,h,c)
  if(name==='leaves')return repeat(48,i=>on(i%16*100,Math.floor(i/16)*100,
    on(20,10,full(60,77,rot((i*23)%360,rune(palette(colors[Math.floor(i/6)]),0))))))
  if(name==='cycle'){
    const n=key.includes('knob')?17:16
    return repeat(n,i=>{
      const a=(i+1)/n
      if(w<h)return on(0,i*18,full(18,18,rot(i*22.5,path('M5 1H19M5 23H19',shine(c,.85),1.9))))
      const b=key.includes('knob')?ring(12-10*a,12-10*a,20*a,20*a,10*a,base,1.7):
        box(20,24-23*a,2,23*a,base)
      return on(17*i,0,full(17,17,b))
    })
  }
  if(name==='boss'){
    if(key.includes('overlay'))return on(0,h*.05,full(Math.min(w,188),h*.5,
      path('M.3 12H23.7',shine(c),1.2)+repeat(5,i=>on(i*5.8,0,scale(.03,1,rune(c,0))))))
    const width=Math.min(182,w)
    return strip(width,5,dim(c,.76))+on(0,5,strip(width,5,c))
  }
  if(name==='chain'){
    const j=Number(key.match(/(\d)$/)?.[1]||0)
    return local(repeat(4,i=>rot(90*i,repeat(6-j,t=>{
      const v=t*1.8
      return ring(.85+v,.85+v,2,2,1,state==='off'||key.includes('inactive')?'#847993':c,.72)
    }))))
  }
  if(name==='beads'){
    const r=Math.min(w,h)/2
    return repeat(Math.round(h/w),i=>on(0,i*w,full(w,w,stud(i%2?dim(c,.33):c))))||
      dot(w/2,h/2,r,c)
  }
  if(name==='crest'){
    const tone=state||'gold'
    return box(0,h*.48,w,h*.04,dim(c))+
      on(w*.35,0,full(w*.3,h,button(key.includes('fiery')?'fire':key.includes('magnet')?'magnet':'gem',tone)))+
      repeat(2,i=>on(w*.8*i,h*.25,full(w*.2,h*.5,button('spark',tone))))
  }
  if(['paper','ledger','book'].includes(name))return paper(w,h,base,name)
  if(name==='leafpage')return local(trace('M1 2Q8 0 23 2Q18 12 23 22Q9 24 1 22Q4 13 1 2Z',
    '#8f7051',.3,'#f9eccd'))
  if(name==='stars'||name==='motes'||name==='fleck')return moteField(w,h,base,name==='fleck'?77:45,name==='fleck')
  if(['nebula','sky','mist'].includes(name))return night(w,h,state?c:palette('purple'),name!=='mist')
  if(name==='filigree'){
    const crimson='#391725'
    if(key.endsWith('layer_2'))return moteField(w,h,crimson,52,true)
    const dark=key.endsWith('base')
    const stem='M12 22C21 21 22 12 17 11C12 11 13 16 17 15Q13 20 12 17L12 22Z'
    const spiral=fill(stem,dark?'#241523':crimson)+dot(17,13,.61,'#703144')+dot(14,19,.44,'#703144')
    return (dark?box(0,0,w,h,'#110d19'):'')+local(repeat(4,i=>rot(90*i,spiral+
      on(1,2,scale(.42,.42,spiral))+on(10,13,scale(.47,.47,spiral)))))
  }
  if(name==='vines')return local(repeat(4,i=>rot(90*i,path('M2 1Q9 6 12 1M2 1Q2 10 4 10',c,.7)+
    fill('M4 5L8 4L6 7Z M7 1L10 1L9 4Z',shine(c)))))
  if(name==='wave')return local(fill('M1 13Q4 7 8 11Q11 5 15 10Q23 8 23 14Q19 17 1 13Z','#f8f5ef'))
  if(name==='woodedge'||name==='planks'||name==='wood'||name==='barrel'){
    const timber=name==='woodedge'?'#754127':'#986240'
    const n=Math.max(1,Math.round(w/18))
    return repeat(n,i=>on(i*w/n,0,strip(w/n,h,i%2?timber:dim(timber,.13))))
  }
  if(name==='panorama')return box(0,0,w,h,shine(c))+local(fill('M0 20L4 6L8 13L13 2L18 19L22 8L24 15V24H0Z',dim(c)))
  if(name==='note')return local(trace('M.4 .4H23.6V18L18 23.6H.4Z',dim(c),.78,c)+
    fill('M18 23V18H23Z',shine(c))+path('M1 2H22',shine(c),.53))
  if(name==='film'){
    const film=state==='sheet'?alpha(.74,box(1,3,w-2,h-6,'#c9c2ad')):''
    return film+frame(w,h,'#887974')+repeat(8,j=>box(j*w/8+1,2,3,4,ink)+box(j*w/8+1,h-6,3,4,ink))
  }
  if(name==='cylinder')return local(repeat(6,i=>rot(60*i,on(8,1,scale(.31,.25,stud('#4e535d'))))))
  if(name==='turn'){
    const flip=key.includes('_left')
    const curve=key.endsWith('_d')?'M2 19Q10 -10 22 19':key.endsWith('_c')?'M2 16Q11 4 22 16':'M2 12H22'
    return local(rot(flip?180:0,path(curve,ink,1.7)+path('M17 8L22 13L17 18',ink,1.7)))
  }
  if(name==='brace')return local(path(key.endsWith('left')?'M22 1H3L14 12L3 23H22':'M2 1H21L10 12L21 23H2',ink,1.8))
  if(name==='hatch')return repeat(7,i=>box(0,i*h/7,w,h/7.1,i%2?dim(base,.4):base))
  if(name==='mesh')return local(repeat(4,j=>repeat(4,i=>on(6*i,6*j,path('M0 3L1 0H5L6 3L5 6H1Z',base,.32)))))
  if(name==='checker')return repeat(8,j=>repeat(8,i=>box(i*w/8,j*h/8,w/8,h/8,(i+j)%2?base:dim(base,.45))))
  if(name==='ticks'&&Number(state)){
    const count=Number(state)
    return w>h?repeat(2,j=>repeat(count-1,i=>box(w*(i+1)/count-.8,j*h/2,1.6,h/2,j?'#534154':ink))):
      repeat(count,i=>box(0,(i+1)*h/(count+1),i===1?w:w*.5,.9,'#98282d'))
  }
  if(name==='tank'||name==='ticks'||name==='glass'){
    const left=repeat(7,i=>box(0,h*(i+.45)/7,w*.36,Math.min(.8,h*.035),base))
    if(name==='ticks')return left
    return frame(w,h,base)+left+alpha(.28,local(fill('M2 13L22 3V7L2 17ZM2 19L22 9V10L2 20Z','#dfefff')))
  }
  if(name==='dial'){
    if(state==='vertical')return well(w,h,'#b4a99e')
    return local(path('M4 2A10 10 0 0 1 4 22M4 2V22',base,1.1)+
      repeat(5,i=>rot(i*30-60,path('M18 12H21',ink,.76))))
  }
  if(name==='thermometer')return local(box(8,2,8,18,ink,3)+box(10,4,4,16,state?base:'#e14432',1)+dot(12,19,5,c))
  if(name==='meter')return box(0,0,w,h,dim(c))+repeat(20,i=>box(w*.06,h*i/20,w*.88,h*.042,c))
  if(name==='dual')return well(w/2,h,ink)+on(w/2,0,pattern('meter',c,w/2,h,key,state))
  if(name==='gauge'||name==='spectrum'){
    const stops=name==='spectrum'?colors:['red','orange','gold','green','teal','blue']
    return repeat(stops.length,i=>w<h?box(0,h*i/stops.length,w,h/stops.length,palette(stops[i])):
      box(w*i/stops.length,0,w/stops.length,h,palette(stops[i])))
  }
  throw Error('Unknown decoration '+name)
}
