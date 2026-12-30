// Small painted illustrations use the same outlines as the surrounding enamel.
const {ink,box,trace,palette,shine,dim,on,scale,rot,repeat,fill,alpha,ring,dot,path,full,
  stone,well,strip,frame,stud,pin,spark}=require('./enamel.cjs')
const {button,icon}=require('./signs.cjs')
const mark=(d,c,t=.7)=>trace(d,ink,t,c)
function dragon(c){
  return mark('M1 13L4 9L8 10L16 2L15 8L22 5L17 11L22 13L23 17L19 14L15 16L17 20L13 17L9 15L6 20L7 14L4 13Z',c)+
    fill('M2 12L4 10L8 11L15 4L13 10L19 7L14 12L9 12Z',shine(c,.54))+
    fill('M9 13L16 12L18 10L15 14L13 16Z',dim(c))+dot(4.7,11.6,.72,ink)+dot(4.5,11.4,.31,'#fff0a9')
}
function familiar(kind){
  const species={
    beaver:['brown','tail'],beholder:['purple','pupil'],blacksmith:['teal','hammer'],chimera:['orange','tail'],
    cthulhu:['teal','tentacles'],deer:['sand','antlers'],devil:['red','wings'],dragon:['green','dragon'],
    fairy:['pink','wings'],greedy:['lime','coins'],guardian:['teal','shield'],headless_ratman:['brown','sword'],
    mummy:['paper','bandage'],shub_niggurath:['purple','tentacles'],iesnium_golem:['blue','shield'],
    otherworld_bird:['purple','bird'],parrot:['red','bird']
  }
  const [shade,detail]=species[kind]||['paper','antlers'],c=palette(shade)
  if(detail==='dragon')return dragon(c)
  const wing=mark('M9 10L2 4L1 14L5 12L8 18Z',dim(c,.26))
  const mirrored=on(24,0,scale(-1,1,wing))
  const tail=mark('M10 19Q1 24 1 15Q2 11 7 17Z',dim(c))
  const ears=mark('M6 10L3 4L10 7L14 7L20 3L18 10Z',c)
  const face=mark('M5 8L9 5H15L19 8L18 14L13 16H9L5 13Z',c)+
    fill('M6 9L9 6H14L11 8L6 12Z',shine(c))+fill('M10 15L16 11L18 10L17 14L13 15Z',dim(c,.28))
  const eyes=dot(9,10,1.4,ink)+dot(15,10,1.4,ink)+dot(8.6,9.6,.55,'white')+dot(14.6,9.6,.55,'white')
  const body=mark('M7 13L16 12L20 19L17 22L13 20L9 22L6 19Z',dim(c,.16))+
    fill('M9 16L16 16L13 20H10Z',shine(c,.38))
  let base=(detail==='tail'?tail:detail==='wings'||detail==='bird'?wing+mirrored:'')+body
  if(kind!=='headless_ratman')base+=ears+face+(detail==='pupil'?pinEye(c):eyes)
  if(detail==='bird')base+=mark('M9 12L15 12L12 16Z','#f9ae26')
  if(detail==='antlers')base+=path('M8 6L4 3V1M4 3L1 2M16 6L20 3V1M20 3L23 2',ink,1.13)
  if(detail==='tentacles')base+=repeat(4,i=>on(8+i*2.1,13,path('M0 0Q3 3 0 6',shine(c,.22),1.25)))
  if(detail==='bandage')base+=path('M6 8L17 7M7 12L17 13M9 16L17 19','#fff4d6',1.2)
  if(detail==='coins')base+=on(13,12,scale(.45,.45,pin('#f7bd39')))
  if(['shield','hammer','sword'].includes(detail))base+=on(11,11,scale(.5,.5,button(detail,'gold')))
  return base
}
function pinEye(c){
  return dot(12,10,4,ink)+dot(12,10,3.5,'#fff6d8')+dot(12,10,2.2,c)+dot(12.7,9.5,1.4,ink)
}
function beast(kind,c){
  if([0,1,2,3,21,22].includes(kind))return dragon(kind%2?'#b69e80':'#78543a')
  if([8,9,14,20].includes(kind))return familiar(['guardian','shub_niggurath','blacksmith','mummy'][
    [8,9,14,20].indexOf(kind)])
  if([6,7,13,15].includes(kind))return familiar(kind===7?'parrot':'otherworld_bird')
  if([10,11,12,18,19].includes(kind))return trace('M2 5C17 0 1 22 17 19Q23 17 20 10',ink,4)+
    trace('M2 5C17 0 1 22 17 19Q23 17 20 10','#b99c77',2.4)+dot(2,5,1.5,c)
  if(kind===5)return mark('M4 12Q9 0 19 6Q23 11 16 19Q5 20 4 12Z','#e5d6bb')
  if(kind===4)return mark('M2 16L12 4L22 16L16 20H6Z','#936440')+dot(12,13,3,ink)
  return familiar(kind===17?'deer':'beaver')
}
function chart(key){
  const text='#b98a55'
  const config=key.includes('arcanist')?['111113','112113','112112','111111']:
    key.includes('battlemage')?['111112','112113','112113','111112']:['112123','113113','113113','112113']
  const armor=['hat','chest','leg','feet']
  const circle=(x,y,value)=>ring(x-9,y-9,18,18,9,text,3)+
    (value===2?dot(x,y,5,text):value===3?path('M'+(x-7)+' '+(y-7)+'l14 14m0 -14l-14 14',text,3):'')
  const roman=(x,y,n)=>repeat(n,i=>box(x+i*11,y,5,19,text))
  let art=ring(20,37,376,288,3,text,3)+ring(20,346,376,34,3,text,3)
  for(const x of [119,183,274])art+=box(x,37,3,288,text)
  for(const y of [74,136,198,261])art+=box(20,y,376,3,text)
  for(const [j,row] of config.entries()){
    art+=on(43,82+j*62,full(52,46,button(armor[j],'purple')))
    for(const [n,count] of [1,2,3].entries()){
      const col=[151,218,306][n]
      for(let q=0;q<count;q++)art+=circle(col+q*26,106+j*62,Number(row[[0,1,3][n]+q]))
    }
  }
  for(let j=0;j<3;j++){
    const x=58+124*j
    art+=roman([148,218,320][j],47,j+1)+circle(x,363,j+1)+roman(x+36,354,j+1)
    art+=box(x+18,358,11,3,text)+box(x+18,365,11,3,text)
  }
  art+=on(56,43,full(25,25,button('shield','sand')))
  return art
}
function weather(name){
  const sun=dot(12,12,6.6,'#ffbe27')+dot(10,10,4.3,'#fff08c')+
    repeat(10,i=>rot(i*36,fill('M10 4L12 0L14 4Z','#ffca39')))
  if(name==='sun')return sun
  if(name==='rain'||name==='storm'){
    const drops=repeat(4,i=>on(i*5,0,path('M5 14L3 19','#41c0f9',1.8)))
    return on(0,-3,button('cloud','light'))+drops+(name==='storm'?on(7,8,scale(.66,.66,button('energy'))):'')
  }
  const moon=name.includes('moon')||name==='midnight'
  const x=name.endsWith('rise')||name==='dawn'?3:20
  return (moon?dot(x,10,3,'#dce9f7'):on(x-12,1,sun))+box(0,13,24,11,moon?'#28304a':'#548263')
}
module.exports=function illustration(name,c,w,h,key,state){
  const local=body=>full(w,h,body)
  const creature=state||'beaver'
  switch(name){
    case 'thread':return chart(key)
    case 'familiar':return local(familiar(creature))
    case 'creature':return local(beast(Number(state),c))
    case 'dragon':return local(dragon(c))
    case 'bat':return local(familiar('devil'))
    case 'knight':return local(familiar('guardian'))
    case 'sprite':return local(familiar('fairy'))
    case 'egg':return local(mark('M12 2C25 10 21 22 12 22C3 22 0 10 12 2Z',c)+dot(9,10,2,shine(c)))
    case 'bee':return local(dot(6,7,5,'#b9edf0')+dot(17,7,5,'#b9edf0')+box(3,8,18,11,ink,4)+
      box(4,9,16,9,'#f6ae39',3)+box(9,9,2,9,ink)+box(14,9,2,9,ink)+dot(6,12,1,ink))
    case 'sketch':return stone(w,h,'#f2e5c7')+alpha(.2,local(button('house','brown')))
    case 'pie':case 'cheese':{
      const crust=name==='pie'?'#bd492b':state==='green'?'#92c432':'#d98e25'
      const center=name==='pie'?'#ad2352':state==='green'?'#83cf47':'#edbb38'
      return local(mark('M2 9L16 3L22 11L20 18L4 21Z',crust)+fill('M3 11L20 13L19 17L5 20Z',center)+
        fill('M3 9L16 4L21 11Z',shine(crust,.68))+dot(8,14,1.7,dim(center,.2))+dot(15,15,1,dim(center,.2))+
        path('M9 8L14 6','#fff4bd',1.2))
    }
    case 'coins':return local(repeat(3,i=>on(i*4,-i*3,on(0,11,scale(.6,.45,pin(c))))))
    case 'food':return local(rot(-38,box(10,12,4,10,'#fbe9bd')+box(6,2,12,13,dim(c),4)+
      box(7,3,10,11,state==='dark'?ink:'#d16632',4)+dot(10,7,2,shine(c))))
    case 'bulb':return local(mark('M6 14Q-2 2 12 1Q26 2 18 14L15 18V22H9V18Z',state==='broken'?'#827983':c)+
      dot(10,7,4,shine(c))+path('M9 19H15M9 21H15',ink,1.1)+(state==='broken'?path('M5 9L14 7L11 13L20 10',ink):''))
    case 'crystal':return local(alpha(state==='clear'?.32:.82,rot(17,ring(5,1,14,22,7,ink,1.2)+
      ring(6,2,12,20,6,'#b6deef',3)+path('M8 13L13 7','#fffde8',1.5)))+
      (state==='broken'?path('M8 7L13 9L9 12L14 16',ink):''))
    case 'sigil':return local(ring(2,2,20,20,10,c,.8)+path('M12 1L18 20L2 8H22L6 20Z',c,1.4))
    case 'padlock':{
      const color=key.includes('inactive')?'#777280':'#f5ba48'
      const open=Number(key.at(-1))||0
      return local(path('M6 13V7A6 6 0 0 1 18 7V'+(12-open),dim(color),4)+
        path('M6 13V7A6 6 0 0 1 18 7V'+(12-open),shine(color),2)+on(2,9,stone(20,14,color))+
        dot(12,15,2,ink)+box(11,15,2,4,ink))
    }
    case 'nether':case 'endstone':case 'soil':{
      const earth=name==='nether'?'#722e38':name==='endstone'?'#ede4a8':'#7b4d3a'
      return local(mark('M1 5L12 2L23 5L22 18L12 22L2 18Z',earth)+
        fill('M1 5L12 2L23 5L12 9Z',name==='soil'?'#659452':shine(earth))+
        fill('M12 9L22 6L21 17L12 21Z',dim(earth)))
    }
    case 'toolbelt':return on(55,54,full(146,146,ring(3,3,18,18,9,'#4d77b1',6)+
      repeat(6,i=>rot(i*60,on(10,1,scale(.17,.17,button(i?'sword':'plus',i?'paper':'gold')))))))
    case 'pane':return local(ring(1,1,22,22,1,'#75b8c6',1.7)+
      path('M4 10L10 4M6 13L8 11M14 20L20 14','#f8fff7',1.3))
    case 'ingot':return local(mark('M2 13L7 7L18 4L22 10V15L7 20L2 17Z','#95a2b8',1.1)+
      fill('M3 13L7 7L18 4L15 9L7 15Z','#fffde6')+fill('M7 15L15 9L21 10L8 17Z','#d0e2e9'))
    case 'pan':case 'pot':{
      const top=name==='pot'?4:8
      return local(ring(1,top+2,22,6,3,ink,1.4)+mark('M4 '+top+'H20L18 20H6Z','#4d4d5a',1.2)+
        box(2,top,20,3,'#8e97a5',1)+box(5,top+1,13,1,ink)+path('M7 12L8 18','#99a6ae',1.4))
    }
    case 'pitcher':case 'cup':{
      const jug=name==='pitcher'
      const shape=jug?'M4 3H14L15 10Q23 22 10 22Q-2 22 6 10L7 6Z':'M5 4Q12 1 19 4L17 19L12 22L7 19Z'
      return local((jug?ring(14,7,8,10,4,'#6db2c7',2):'')+mark(shape,'#83c4dd',1.2)+
        path('M6 5H14M9 10V16L11 19','#f4ffff',1.4))
    }
    case 'viewfinder':return ring(9,9,w-18,h-18,0,'#24202b',18)+ring(17,17,w-34,h-34,0,'#524857',2)+
      alpha(.64,path('M16 45V16H45M211 16H240V45M240 211V240H211M45 240H16V211','#ffefa2',2))
    case 'live':return dot(8,8,7.7,'#ab172a')+dot(8,7,6.7,'#ff342e')+dot(6,4,1.4,'#ffaba5')+
      path('M21 2V14H29M34 2H42M38 2V14M34 14H42M45 2L49 14L53 2M63 2H56V14H63M56 8H62','#fff4d0',2)
    case 'paddle':{
      const text='Paddle Ball'
      const glyph='<text x="1" y="17" fill="#fff4d0" font-size="15" font-family="DejaVu Sans">'+text+'</text>'
      return full(w,h,scale(.26,1,glyph))
    }
    case 'brewing':return on(23,1,well(18,18,'#877d81'))+on(0,39,well(18,18,'#877d81'))+
      on(23,42,well(18,18,'#877d81'))+on(46,39,well(18,18,'#877d81'))+
      path('M27 19V36H9V38M32 19V41M37 19V36H55V38',ink,1.8)+on(44,1,full(8,27,button('down')))+
      on(0,28,strip(22,5,'#776554'))+
      on(8,1,full(12,25,button('bubbles')))
    default:return local(weather(name))
  }
}
