// GeckoLib box positions checked against Productive Bees dev-1.21.0, geo/entity/*.geo.json.
// Keep holiday headwear clear for its separate render pass.
const {at,scale,rect,path,repeat,mix,ramp,sheet,cube,bevel}=require('../../Workshop/surface.cjs')
const colors=require('./bees.json')
const ink='#201629',honey='#ffb528'
const wing=path('#29233f','M0 2L2 0H6L9 2V5L3 6 0 4Z')+
 path('#8bb8ce','M.5 2L2 .5H6L8.5 2V4.5L3 5.5 .5 4Z')+path('#d9fbfc','M1 2L2 .5H6L8 2 3 4ZM4 5L8 2.6V4Z')+
 path('#7091b0','M1 1.8L3 2.7 8.6 2 4 3.4 3 5.8 2.7 3.3Z')+path('white','M2 1H5L2 2Z')
const wings=at(6,18,wing+at(9,0,scale(1,1,wing)))
function face(m,angry){
 const eye=path(ink,angry?'M0 2L2.7 3.2V5L.5 5.3Z':'M0 2.6L1.7 2 2.4 3V5L.5 5.3Z')+
  path(angry?'#ff3b23':'#6965a1',angry?'M.4 3L2.2 3.5V4.6H.6Z':'M.6 4H2L1.8 4.8H.6Z')+
  rect(.65,angry?3.2:2.6,.83,.86,'#ffffff')
 return bevel(m,7,7)+path(m[5],'M1 0H6L3.5 1.6Z')+eye+at(7,0,scale(-1,1,eye))+
  path(ink,angry?'M2.4 6L3.5 5 4.6 6Z':'M2.3 5H4.7L3.5 6.3Z')
}
function bands(m,b,w,h,vertical,reverse){
 const bars=rect(0,0,10,7,m[3])+repeat(2,i=>at(2+i*4,0,path(b[0],'M0 0H2.8L2.3 3 2.9 7H0L.5 3Z')+
  path(b[2],'M.4 0H2.2L1.6 3 2 6H.6L1 3Z')))+path('#fff4cf66','M0 0H10V1L3 1.4 0 1Z')+
  path('#210f3844','M0 6L10 5.4V7H0Z')
 return vertical?scale(w/7,h/10,'<g transform="matrix(0 -1 1 0 0 10)">'+bars+'</g>'):
  at(reverse?w:0,0,scale((reverse?-1:1)*w/10,h/7,bars))
}
module.exports=(key,model)=>{
 const [type,primary,secondary,accent]=colors[key.split('/')[2]]
 if(type!==model)throw Error(key)
 const m=ramp(primary),b=ramp(secondary||mix(primary,ink,.65)),gem=ramp(accent||b[4])
 const angry=key.includes('angry'),nectar=key.includes('nectar'),large=type==='thicc'
 const pollen=path('#8f3b22','M0 1L1 0 2 1V2L1 3 0 2Z')+rect(.3,.7,1.4,1.6,honey)+rect(.4,.7,.8,.8,'#fffbad')
 const torso=(i,w,h)=>{
  if(i===3)return face(m,angry)
  if(i===5)return bevel(b,w,h)+at(w/2-1,h/2-1,rect(0,0,2,2,m[3]))
  const pattern=bands(m,b,w,h,i<2,i===2)
  return nectar&&[2,4].includes(i)?pattern+at(w/2-1,h-3,pollen):pattern
 }
 const facets=(i,w,h)=>bevel(gem,w,h)+scale(w,h,path(gem[5],'M0 .1L.55 0 .28 .65Z'))
 const antenna=(i,w,h)=>bevel(i<2?b:ramp(ink),w,h)
 let body=large?cube(3,3,7,7,5,torso):cube(0,0,7,7,10,torso)
 if(type==='translucent_with_center'){
  body='<g opacity=".72">'+body+'</g>'+cube(34,0,5,5,8,facets)+at(34,14,wings)
 }
 if(type==='default_crystal')body+=cube(50,54,3,2,4,facets)+cube(48,47,4,3,4,facets)+
  cube(52,60,3,1,2,facets)+cube(42,58,3,4,2,facets)
 if(type==='default_shell')body+=cube(36,46,8,6,6,facets)+cube(48,58,4,1,4,facets)
 if(type==='elvis')body+=cube(34,8,7,4,2,(i,w,h)=>bevel(ramp('#433856'),w,h))
 else body+=repeat(2,i=>cube(large?0:2,i*3,1,2,3,antenna))
 if(large)body+=cube(30,0,9,9,8,(i,w,h)=>bands(m,b,w,h,i<2,i===2))+cube(9,0,1,1,1,antenna)
 else body+=rect(24,9,4,1,ink)
 const legs=repeat(3,i=>{
  const w=i?5:3
  const cut=rect(0,0,1,2,ink)+rect(w-1,0,1,2,ink)
  return at((i?27:28)-(large?2:0),1+i*2,cut+at(w,0,cut))
 })
 return sheet(body+wings+legs)
}
