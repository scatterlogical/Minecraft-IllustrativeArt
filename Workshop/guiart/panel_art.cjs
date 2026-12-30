const {ink,box,trace,alpha,shine,on,scale,repeat,fill,ring,dot,path,full,rot,spark}=require('./enamel.cjs')
const {letters}=require('./panel_symbols.cjs')
const {trainmap,bogie,ticket}=require('./rolling_stock.cjs')
const mountains=require('./alpine.cjs')

function ritual(state){
  const angle=Number(state||0)*22.5||0
  const animated=state!=='purple',light=animated?'#a9ffec':'#eab4fc',base=animated?'#38679b':'#614078'
  const orbit=(r,c,t)=>ring(12-r,12-r,r*2,r*2,r,c,t)
  const outer=orbit(10.3,ink,.86)+orbit(10.3,base,.56)+orbit(10.45,light,.17)
  const inner=orbit(7.9,base,.52)+orbit(7.9,light,.18)+orbit(5.8,light,.16)
  const points=repeat(6,i=>rot(60*i,trace('M12 2.7L18.7 15.9H5.3Z',base,.4)+
    path('M12 2.7L18.7 15.9H5.3Z',light,.12)+trace('M12 1L13 2L12 3L11 2Z',ink,.28,light)))
  const runes=repeat(12,i=>rot(30*i,path(i%2?'M12 3V3.7M13 3L12.6 3.6':'M11.4 3L12 3.7L12.5 3',light,.24)))
  const pulse=animated?rot(angle,on(10.6,.05,full(2.8,2.8,spark('#ffce66')))+
    dot(9.2,2.1,.32,'#fff8ce')+dot(8.2,2.4,.24,'#ffbd55')+dot(7.2,2.92,.15,'#ffe596')):''
  return outer+inner+rot(-angle/6,points)+rot(angle/12,runes)+pulse
}
const chessmen={
  pawn:'M10 11A4 4 0 1 1 14 11L16 18H8Z',
  rook:'M6 4H9V7H11V4H13V7H15V4H18V10L16 12L17 18H7L8 12L6 10Z',
  knightpiece:'M6 18L11 11L6 13L4 10L9 5V2L13 4L16 3L17 7Q21 11 18 18Z',
  bishop:'M11 4L12 2L13 4L15 6L12 11L17 8L18 11L15 14L17 18H7L9 14L6 11L7 8Z',
  queen:'M7 18L4 5L9 10L12 4L15 10L20 5L17 18Z',
  king:'M8 18L5 10Q5 6 12 9Q19 6 19 10L16 18Z'
}
function chess(name,c){
  let art=name==='king'?path('M12 2V9M9 5H15',ink,3.5)+path('M12 2V9M9 5H15',c,2):''
  if(name==='queen')art+=repeat(3,i=>dot(4+8*i,i===1?3:5,2,ink)+dot(4+8*i,i===1?3:5,1.1,shine(c)))
  art+=trace(chessmen[name],ink,1.45,c)
  art+=path(name==='knightpiece'?'M7 10L11 6M12 13L9 17':name==='pawn'?'M9.5 7Q10 5 12 5':'M8.8 12L9.6 16',
    shine(c,.63),1.3)
  if(name==='knightpiece')art+=dot(12,7,.9,ink)
  return art+trace('M7 17H17L20 21H4Z',ink,1.7,c)+path('M7 19H16',shine(c),1.45)
}
function slots(w,h,state){
  // Transparent cutouts in the configuration overlay must stay open over the live inventory.
  const c=state==='off'?'#625d71':'#f8f5d6'
  const rim=ring(2,2,w-4,h-4,1,c,4)
  const cell=ring(10,10,12,12,2.65,c,4)+path('M10 16V12Q10 10 12 10H17',shine(c),1.4)
  const art=rim+repeat((h-8)/24,j=>repeat((w-8)/24,i=>on(24*i,24*j,cell)))
  return state==='off'?alpha(.8,art):art
}
function label(text,c,w,h){
  const advance=Math.min(w/text.length,h*.95)
  const character=(letter,i)=>on(i*advance,0,scale(advance/23,h/24,
    path(letters[letter],ink,5)+path(letters[letter],c,3)))
  return on((w-advance*text.length)/2,0,Array.from(text,character).join(''))
}
function bolt(c,half,outline){
  let art=trace('M14 2L4 14H11L9 22L20 9H13Z',ink,2.4,half?'#524359':outline?'none':c)
  if(half)art+=fill('M12 4.4L4 14H11L9 22L12 18.45Z',c)
  return art+path(outline?'M14 2L4 14H11L9 22L20 9H13Z':'M12 7L7 12H10',shine(c,.85),1.35)
}
module.exports=function panelArt(name,state,c,w,h,key){
  if(chessmen[name])return full(w,h,chess(name,c))
  if(/^text[A-Z0-9%]+$/.test(name))return label(name.slice(4),c,w,h)
  if(/^wedge[1-8]$/.test(name)){
    const segments=Number(name.at(-1))
    const colors=['#d33d36','#f38629','#f8b53c','#f5dd48','#d4f056','#b6da45','#73dd68','#40df94']
    return full(w,h,repeat(segments,i=>rot(45*i,trace('M12 12V1A11 11 0 0 1 19.78 4.22Z',ink,.5,colors[i]))))
  }
  if(/^roman[1-3]$/.test(name)){
    const n=Number(name.at(-1))
    return scale(w/(n*6+2),h/20,box(0,1,n*6+2,2,c)+box(0,17,n*6+2,2,c)+repeat(n,i=>box(i*6+2.5,2,3,16,c)))
  }
  if(/^signal[0-3]$/.test(name)){
    const n=Number(name.at(-1))
    const arc=i=>'M'+(w/2-3-i*2)+' '+(h-1-i*1.7)+'q'+(3+i*2)+' '+(-2.7-i*2.9)+' '+(6+4*i)+' 0'
    return repeat(n+1,i=>path(arc(i),ink,2.05)+path(arc(i),'#89f1ee',1.14))
  }
  switch(name){
    case 'inventoryChevron':{
      // Keep the head three native pixels tall so both directions survive GUI scale one.
      const side=fill('M0 .2H2.2L3.6 1.5L2.2 2.8H0L1.2 1.5Z','#e1c589')
      const head=fill('M3.7 2.9L6.5 .1H7.5L10.3 2.9Z','#c78cef')+
        fill('M4 2.7L6.6 .2H7.4L8.6 1.4H6.2Z','#f0c2ff')+
        fill('M4.4 2.3H9.6L10.3 2.9H3.7Z','#9052b6')
      const arrow=state==='down'?on(0,3,scale(1,-1,head)):head
      return scale(w/14,h/3,side+on(14,0,scale(-1,1,side))+arrow)
    }
    case 'pageLeft':case 'pageRight':{
      const shade=state==='off'?'#9e879b':'#f3d298'
      const leaf=trace('M.6 .6L6 .9L4.6 2.4Q9.1 8.1 13.1 1.4Q13.1 10.8 3 4L1.3 5.6Z',ink,.6,shade)+
        fill('M1.2 1.1L5.3 1.3L4.2 2.2L1.9 1.8L1.5 3.8Z',shine(shade,.55))
      return scale(w/14,h/8,name==='pageLeft'?leaf:on(14,0,scale(-1,1,leaf)))
    }
    case 'mountains':return mountains()
    case 'ritual':return full(w,h,ritual(state))
    case 'trainmap':return trainmap()
    case 'ticket':return ticket()
    case 'bogie':return bogie(key,w,h)
    case 'circuit':return full(w,h,repeat(2,i=>rot(180*i,
      path('M2 1V8H8V15H5V11H2V22H5M6 1H12V6H9V4H6M11 10H15V2H19',c,.8)+
      dot(5,22,1,c)+dot(11,10,1,c)+dot(19,2,1,c))))
    case 'cellgrid':return slots(w,h,state)
    case 'bolt':case 'halfbolt':return full(w,h,bolt(c,name==='halfbolt',state==='outline'))
    case 'hex':return full(w,h,trace('M1 12L6 2H18L23 12L18 22H6Z',ink,1.8,'#776368')+
      path('M2 12L6 21H18L22 12','#ffecb0',1.5)+path('M3 12L7 4H17L21 12','#48344a',1.6))
    case 'foodOutline':return full(w,h,path('M3 18L6 16Q4 9 13 4Q24-1 21 11Q17 20 8 18L6 21Z','#fff8db',2.2))
    case 'slope':{
      const count=16
      return repeat(count,i=>{
        const t=(i+1)/count
        return box(w*i/count,h*(1-t),w/count*.72,h*t,c,.25)+box(w*i/count,h*(1-t),w/count*.4,h*t,shine(c),.25)
      })
    }
    default:return null
  }
}
