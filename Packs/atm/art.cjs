// The menu supplies its own text over the right side. Top is idle, bottom is hover.
const {at,scale,rect,path,repeat,group}=require('../../Workshop/surface.cjs')
const symbols={
 singleplayer:'M0 -10L5 -7V-2L0 1 -5 -2V-7Z M-9 9V5L-4 1 0 4 4 1 9 5V9Z',
 multiplayer:'M-5 -9L-1 -6V-2L-5 0 -9 -2V-6Z M6 -8L10 -5V-2L6 0 2 -2V-5Z M-11 8V4L-5 1 0 4 6 1 11 4V8Z',
 quit:'M-2 -11H2V1H-2Z M-5 -9L-4 -5 -7 -2V4L0 7 7 4V-2L4 -5 5 -9 11 -3V5L4 11H-4L-11 5V-3Z',
 mods:'M-9 -9H-3L0 -5 3 -9H9V-3L5 0 9 3V9H-9V3L-5 0 -9 -3Z',
 settings:'M-4 -9H4L9 -4V4L4 9H-4L-9 4V-4Z',
 github:'M-4 -9L-7 -6 -4 -3 -1 -6Z M-5 -4H-3V3H-5Z M-4 1L-8 5 -4 9 0 5Z M-4 5H3L8 0V-6H4V-1L1 2H-4Z',
 discord:'M-11 -7H5V3H-3L-8 8V3H-11Z M7 -2H11V7H8V11L3 7H-1V5H7Z',
 patreon:'M-9 -9H-5V10H-9Z M-3 -5L1 -9H6L10 -5V0L6 4H1L-3 0Z',
 reddit:'M-10 -6H10V5H3L-4 10V5H-10Z M-2 -6L1 -11H7V-9H2L0 -5Z',
 akliz:'M-10 8L0 -10 10 8H5L0 -2 -5 8Z M-2 8L0 4 2 8Z'
}
module.exports=()=>key=>{
 if(!symbols[key])throw Error(key)
 const body=repeat(2,i=>{
  const edge=i?'#ffe795':'#77616a',ink='#302638',face=i?'#ffca66':'#e5d7bd'
  const symbol=path(ink,symbols[key])+(key==='settings'?
   repeat(8,j=>group('rotate('+j*45+')',rect(-2,-11,4,6,ink)))+path(face,'M0 -4L4 0 0 4 -4 0Z'):'')
  return at(0,30*i,path(ink,'M0 8L8 1H112L120 8V22L112 29H8L0 22Z')+
   path(edge,'M2 9L9 3H111L118 9V20L111 26H9L2 20Z')+
   path('#f5ebd8','M27 5H110L116 10V18L110 23H27L31 14Z')+
   path(face,'M3 9L10 4H22L29 14 22 24H10L3 19Z')+at(15,14,scale(.8,.8,symbol)))
 })
 return {body:scale(2,2,body),w:240,h:120}
}
