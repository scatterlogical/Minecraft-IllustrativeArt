// Reuse the field armour nets. The inner layer contains the belt and legs, never the boots.
const kit=require('./gear/base.cjs')
const plates=require('./gear/armour.cjs')
const {at,path,scale,sheet,ramp}=require('./surface.cjs')
const crests={
 star:'M0 -2.4L.7 -.6 2 0 .7 .6 0 2.4 -.7 .6 -2 0 -.7 -.6Z',
 scale:'M-2 -2L0 -1 2 -2V0L0 2 -2 0Z',
 leaf:'M-1.5 1.6L-1.8 -.3 -.3 -1.8 2 -2 1.4 .5 0 1.5Z',
 coil:'M-2 -1L-1 -2H1L2 -1V1L1 2H-1L-2 1Z',
 flare:'M0 2L-2 .6 -1.5 -1 -.7 0 .3 -2.5 1 -.4 1.7 -1 2 .6Z',
 stud:'M-1.8 -1L0 -2 1.8 -1V1L0 2 -1.8 1Z'
}
module.exports=(key,recipe)=>{
 const [style,base,trim]=recipe.split(' ')
 const palette=ramp('#'+base).map(x=>x.slice(1))
 const edge=ramp('#'+trim)
 const config={...kit,brass:edge.map(x=>x.slice(1))}
 const [outer,inner]=plates(config,{palette,style:style==='scale'?'turtle':style==='leaf'?'wood':'plate'})
 const shape=crests[style]
 const badge=path(edge[0],shape)+scale(.78,.78,path(edge[3],shape))+
  path(edge[5],'M-.9 -.1L.1 -1.2 -.1 .2Z')+path(edge[1],'M.9 .2L0 1.2 .1 .1Z')
 if(key.endsWith('_2')){
  if(key.match(/\/(steel|faraday)_layer/)){
   return sheet(kit.clip('legs','M0 16H16V32H0Z',inner)+at(6,25,scale(.65,.65,badge)),32)
  }
  return sheet(inner+at(24,29.4,scale(.74,.74,badge))+at(6,25,scale(.55,.55,badge)),32)
 }
 let body=outer+at(24,25.9,badge)+at(46,22.4,scale(.65,.65,badge))
 if(key.includes('medium_techno')){
  body=kit.clip('lower','M0 16H64V32H0Z',body)+at(32,0,kit.clip('helm','M0 0H32V16H0Z',outer))
 }
 return sheet(body,32)
}
