// Exposure assembles the camera preview from tinted body, lens and filter layers.
// Keep the same origin for each movable piece and its uncoloured counterpart.
const {ink,trace,path,on,repeat,scale,shine,dim,palette,alpha}=require('./enamel.cjs')

function opticalGlass(x,y,w,h,tilt,color){
  const body=['<g transform="translate(',x,' ',y,') rotate(',tilt,') scale(',w/20,' ',h/20,')">'].join('')
  const shape='M-10 -3L-6 -9 2 -10 8 -7 10 -2 9 4 4 9 -2 10 -8 7 -10 2Z'
  return body+trace(shape,ink,1.6,color)+path('M-8 2L-8 -2 -4 -7 1 -8',shine(color,.8),1.8)+
    path('M2 8L6 6 8 2',dim(color),1.2)+'</g>'
}

function lens(w,h,state){
  const narrow=state==='short'||state==='bright'
  const glass=state==='bright'||state==='silver'?palette('light'):palette('teal')
  const edge=state==='gold'?palette('gold'):palette('steel')
  const count=narrow?2:4
  let body=trace('M4 12L10 2 24 6 29 22 18 34 4 28Z',ink,1.4,dim(edge))
  body+=repeat(count,i=>opticalGlass(12+i*2.8,15+i*1.2,19,28,24,i%2?dim(edge):edge))
  body+=opticalGlass(12+count*2.8,15+count*1.2,18,28,24,edge)
  body+=opticalGlass(12+count*2.8,15+count*1.2,13,22,24,glass)
  return scale(w/35,h/37,body)
}

function handle(c){
  return trace('M3 13L27 1 39 6 15 18V50L3 45Z',ink,1.4,c)+
    trace('M3 13L27 1 39 6 15 18Z',ink,1.3,shine(c))+
    opticalGlass(7,32,11,16,-17,c)+path('M7 41L12 44',dim(c),1.6)
}
function shutter(c){
  return trace('M2 12L21 1 47 13 28 24Z',ink,1.5,c)+
    trace('M11 10L21 5 37 13 28 18Z',ink,1.3,shine(c))+
    path('M4 14L28 25 45 15',dim(c),1.4)
}
function bellows(c){
  return trace('M1 1L29 14 55 2V31L29 49 1 36Z',ink,1.4,c)+
    trace('M29 14L55 2V31L29 49Z',ink,1.4,dim(c,.25))+
    trace('M2 2L27 13 51 2 29 17Z',ink,1.2,shine(c))+
    path('M4 32L25 42M4 6L24 16',shine(c),1.4)
}
function preview(){
  const metal=palette('steel')
  const cover=palette('cork')
  return on(47,20,handle(cover))+on(62,36,bellows(metal))+
    on(65,24,shutter(cover))+opticalGlass(78,61,18,22,-19,metal)+on(89,45,lens(35,37,'silver'))
}

module.exports=function camera(layer,c,w,h){
  switch(layer){
    case 'body':return on(-46,-19,preview())
    case 'grip':return handle(c)
    case 'shutter':return shutter(c)
    case 'bellows':return bellows(c)
    case 'button':return opticalGlass(10,12,18,22,-19,c)
    case 'filter':return opticalGlass(7.5,11.5,11,21,20,c)+
      alpha(.48,repeat(3,i=>path('M4 '+(6+4*i)+'l7 3',ink,1)))
    default:return lens(w,h,layer)
  }
}
