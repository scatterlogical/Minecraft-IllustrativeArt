// The map renderer indexes dye blocks, carriage slices and orientation independently.
const {ink,box,group,trace,palette,shine,dim,on,scale,repeat,fill,ring,dot,path}=require('./enamel.cjs')
const dyes=[
  'white','brown','lime','blue','light_gray','red','green','purple',
  'gray','orange','cyan','magenta','black','yellow','light_blue','pink'
]
function trainmap(){
  return repeat(dyes.length,index=>{
    const c=palette(dyes[index])
    const roof=box(-3.5,-4.9,7,10,ink,1)+box(-2.5,-4,5,8,c,.65)
    const window=box(-2.5,-3.8,5,4.9,shine(c,.88),.5)+box(-2.5,1.1,5,1,dim(c,.22))
    const parts=[
      roof+window,
      fill('M-3.5-2V-5H3.5V-4H-2.5V-2Z',ink)+box(-2.5,-4,5,1,shine(c,.85)),
      fill('M-3.5 0V5H3.5V0Z',ink)+box(-2.5,0,5,4,c)+box(-2.5,0,5,1,shine(c,.85)),
      box(-3.5,-2,7,4,ink)+box(-2.5,-2,5,4,shine(c,.85))
    ]
    const tile=repeat(4,row=>repeat(8,col=>on(7.5+16*col,8+16*row,group('rotate('+(-22.5*col)+')',parts[row]))))
    return on(index%4*128,Math.floor(index/4)*64,tile)
  })
}
const suspensions={
  archbar:[2,'steel','truss'],blomberg:[2,'green','coil'],coilspring:[1,'crimson','coil'],
  default:[2,'gold','rail'],freight:[2,'orange','truss'],heavyweight:[3,'brown','leaf'],
  leafspring:[1,'steel','leaf'],medium_quadruple_wheel:[4,'steel','rail'],medium_quintuple_wheel:[5,'steel','rail'],
  medium_single_wheel:[1,'steel','rail'],medium_standard:[2,'steel','rail'],modern:[2,'blue','leaf'],
  narrow_double_scotch:[2,'teal','link'],passenger:[2,'light','leaf'],radial:[2,'brown','coil'],
  singleaxle:[1,'gold','rail'],wide_comically_large:[1,'gold','link'],y25:[2,'crimson','truss']
}
function bogie(key,w,h){
  const name=key.split('/').at(-1).replace(/_icon$/,'')
  const axle=/_(\d+)_0_(\d+)|_0_(\d+)_0/.exec(name)
  const drive=name.startsWith('large_create_style')
  const tender=name.endsWith('_tender')
  const [count,finish,type]=axle?[Number(axle[1]||axle[3])/2,drive?'orange':tender?'navy':'teal',
    drive?'link':tender?'tender':'rail']:suspensions[name]
  const c=palette(finish)
  const aspect=w*24/(h*32)
  const radius=Math.min(count===1?9.5:count===2?7:count===3?5:15.75/count,9.5/aspect)
  const verticalRadius=radius*aspect
  const x=i=>count===1?16:radius+.5+(31-2*radius)*i/(count-1)
  const y=23.5-verticalRadius
  let art=box(0,1,32,5,ink,1.5)+box(1,2,30,2.5,c,.8)+box(3,2,25,.7,shine(c))
  art+=repeat(count,i=>box(x(i)-1.7,5,3.4,y-5,ink)+box(x(i)-.9,5,1.8,y-5,dim(c)))
  if(type==='tender'){
    art+=trace('M1 5H31L28 13H4Z',ink,1.8,c)+box(4,6,24,2,shine(c,.55))
    art+=repeat(3,i=>box(6+i*7,9,5,2,dim(c)))
  }else if(type==='leaf'){
    art+=repeat(3,i=>on(0,i*2,trace('M2 5Q16 15 30 5',ink,2.8)+path('M2 5Q16 15 30 5',c,1.35)))
  }else if(type==='coil'){
    art+=repeat(count+1,i=>on(3+26*i/count,5,trace('M-2 0L2 2L-2 4L2 6L-2 8',ink,3.5)+
      path('M-2 0L2 2L-2 4L2 6L-2 8',shine(c),1.6)))
  }else if(type==='truss'){
    art+=trace('M1 5L11 14H21L31 5H24L16 10L8 5Z',ink,1.6,c)
  }else{
    art+=box(5,5,22,Math.max(1,y-6),ink,1)+box(6,5,20,Math.max(1,y-7),dim(c,.27))
    art+=repeat(3,i=>box(7+i*6,5,4,Math.max(1,y-9),c,.5))
  }
  art+=box(.5,y-2,31,3,ink)
  art+=repeat(count,i=>on(x(i),y,scale(radius/10,verticalRadius/10,
    dot(0,0,10,ink)+dot(0,0,8.4,'#b3afa5')+dot(0,0,6.8,dim(c,.4))+
    repeat(4,j=>group('rotate('+(45*j)+')',box(-6,-1,12,2,c)))+dot(0,0,3.4,ink)+dot(-.4,-.5,2.1,'#ffe1a6')+
    ring(-8.5,-8.5,17,17,8.5,shine(c),1))))
  if(type==='link'){
    const rodY=Math.min(20,y+1)
    art+=box(3,rodY,26,3.2,ink,1)+box(4,rodY,24,1.8,'#ffeabe',.8)
  }
  return scale(w/32,h/24,art)
}
function ticket(){
  const edge='M1 12L12 1H244L255 12V124L244 135H12L1 124Z'
  const lining='M5 14L14 5H242L251 14V122L242 131H14L5 122Z'
  let art=trace(edge,ink,2,'#c47723')+trace(lining,'#ffefa0',2,'#eeb74c')
  art+=repeat(13,i=>on(i*16+32,40,path('M-20 32L15-32L-12 32L22-32','#f9ca64',2)))
  art+=repeat(23,i=>on(18+i*10,122,fill('M-2 0L0-2L2 0L0 2Z','#af601f')))
  art+=trace('M17 40H90M166 40H239M35 46H86M170 46H221','#ad6223',2)
  art+=dot(128,40,31,'#a45822')+dot(128,40,28,'#fff5b1')+dot(128,40,26,'#db972d')
  art+=on(107,25,bogie('default_icon',42,30))
  art+=box(10,77,236,36,'#ac5c27',2)+box(11.5,78.5,233,33,'#ffea98',1)
  return art
}
module.exports={trainmap,bogie,ticket}
