// Draw in local GUI units. The palette names describe enamel, leather and wood finishes.
const {box,group,trace,ink}=require('../interface.cjs')
const colors={
  black:'1f1e2c',white:'f8fbef',cyan:'26b8ce',gray:'605e69',light_gray:'adadbb',light_blue:'67c8fc',
  magenta:'be42bc',yellow:'ffce36',default:'eee2bc',
  dark:'292536',navy:'24395d',steel:'8092a2',paper:'d8c9ac',light:'f8eed6',off:'666575',bright:'fff6da',
  red:'cc3449',orange:'cd6834',gold:'df982b',lime:'9cc045',green:'39986b',teal:'28aba9',blue:'3c88c4',
  purple:'8750aa',pink:'df789d',brown:'8c4c35',umber:'4e302d',rosewood:'8d3b41',cork:'a77248',sand:'eeb76f',
  crimson:'a84238',violet:'6a35ae',muted:'928591',pressed:'554966',mute:'706774',hot:'53d3ed',blink:'ffaac7',
  normal:'cbbea9',half:'df4b44',outline:'f8db84',broken:'95847f'
}
const palette=name=>'#'+(colors[name]||colors.gold)
function blend(c,b,t=.5){
  const rgb=[1,3,5].map(i=>Math.round((1-t)*parseInt(c.slice(i,i+2),16)+t*parseInt(b.slice(i,i+2),16)))
  return '#'+rgb.map(i=>i.toString(16).padStart(2,'0')).join('')
}
const shine=(c,t=.46)=>blend(c,'#fffdf2',t)
const dim=(c,t=.53)=>blend(c,'#180f29',t)
const on=(x,y,b)=>group('translate('+x+' '+y+')',b)
const scale=(x,y,b)=>group('scale('+x+' '+y+')',b)
const rot=(angle,b)=>group('rotate('+angle+' 12 12)',b)
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const alpha=(value,content)=>'<g opacity="'+value+'">'+content+'</g>'
const fill=(d,c)=>'<path fill="'+c+'" d="'+d+'"/>'
const ring=(x,y,w,h,r,c,t)=>'<rect x="'+x+'" y="'+y+'" rx="'+r+'" width="'+w+'" height="'+h+'" fill="none" '+
  'stroke="'+c+'" stroke-width="'+t+'"/>'
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const path=(d,c,t=1)=>trace(d,c,t)
const full=(w,h,body)=>scale(w/24,h/24,body)
function stone(w,h,c,inset=false,lined=true){
  const d=Math.min(w,h),t=Math.min(d/13,1.18),r=Math.min(3,d/7)
  const a=inset?dim(c,.62):shine(c,.78),b=inset?shine(c,.59):dim(c,.54)
  const bevel=(pad,radius,color)=>box(pad,pad,w-2*pad,h-2*pad,color,radius)
  let art=bevel(0,r,lined?ink:b)+bevel(t,r*.69,a)
  art+=box(t,2.1*t,w-2*t,h-3.1*t,b,r*.58)+bevel(2.35*t,r*.48,c)
  if(!inset&&d>15)art+=box(t*3,t*2.38,w-6*t,t*.55,shine(c,.28),.2)
  if(d>47){
    const bolt=(u,v)=>dot(u,v,t,dim(c))+dot(u-.18,v-.2,t*.64,shine(c))
    for(const x of [3.6*t,w-3.6*t])for(const y of [3.6*t,h-3.6*t])art+=bolt(x,y)
  }
  return art
}
function well(w,h,c){
  const d=Math.min(w,h),t=Math.min(1.17,d/12)
  const steel=dim(c,.35)
  return box(0,0,w,h,shine(c,.62),t)+box(0,0,w-t,h-t,dim(c,.72),t)+
    box(t,t,w-2*t,h-2*t,steel,t*.6)+box(1.4*t,1.6*t,w-2.4*t,h-2.6*t,c,t*.55)+
    box(2.2*t,h-2.1*t,w-4.4*t,.58*t,shine(c,.13))
}
function strip(w,h,c){
  const d=Math.min(w,h),t=Math.min(1,d/6)
  return box(0,0,w,h,dim(c),t)+box(t,t,w-2*t,h-2*t,c,t*.6)+box(t,t,w-2*t,t,shine(c),t*.6)
}
function frame(w,h,c){
  const d=Math.min(w,h),t=Math.min(1.4,d/12),r=d*.08
  return ring(t,t,w-2*t,h-2*t,r,ink,2*t)+ring(t,t,w-2*t,h-2*t,r,c,t)+
    box(2.6*t,.6*t,w-5.2*t,.68*t,shine(c))
}
function stud(c){
  return trace('M2 7L6 2H18L22 7V17L17 22H7L2 17Z',ink,1.65,c)+
    fill('M3 7L7 3H18L14 8L7 12L3 14Z',shine(c))+fill('M4 16L10 18L18 15L21 9V17L17 21H7Z',dim(c,.32))+
    fill('M4 8L7 4H13L8 6L5 10Z','#fff9da')
}
function pin(c){
  return dot(12,13,10.8,ink)+dot(12,12,10,c)+dot(12,10,8,shine(c,.35))+
    dot(12,10,6.5,dim(c,.17))+dot(11,9,5.8,shine(c,.67))+dot(9,7,2,'#fffde4')
}
function spark(c){
  return trace('M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9Z',dim(c),1.1,c)+
    fill('M12 3L12 12L4 12L9 10Z M12 12L19 12L14 14L12 20Z',shine(c,.76))
}
module.exports={box,group,trace,ink,palette,shine,dim,on,scale,rot,repeat,fill,alpha,ring,dot,path,full,
  stone,well,strip,frame,stud,pin,spark,blend}
