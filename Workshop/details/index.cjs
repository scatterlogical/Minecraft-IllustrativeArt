const {at,scale,repeat,rect,path,ramp}=require('../surface.cjs')
const {pigment,nib,layer,fade,use,spark}=require('./materials.cjs')
function render(kit,ns,key,recipe,table){
 const {kind,grid:[w,h,cols,rows],metadata,indexes,poses,dye}=recipe
 const seed=Array.from(ns+'/'+key).reduce((v,c)=>(v*31+c.charCodeAt(0))%65521,71)
 const m=ramp(pigment(dye))
 const total=cols*rows
 const fixedResolution=(w>128||h>256)&&!(w%2||h%2)
 let factor=fixedResolution?1:2*Math.max(1,Math.floor(64/Math.max(w,h)))
 if(total>128)factor=2
 if(factor*h*rows>16384||factor*w*cols>16384)throw Error('Oversize sheet '+key)
 const mcmeta=metadata&&structuredClone(metadata)
 if(mcmeta?.animation)for(const axis of ['width','height']){
  if(mcmeta.animation[axis])mcmeta.animation[axis]*=factor
 }
 const units=(a,b,body)=>scale(w/a,h/b,body)
 let defs='',art=''
 if(poses){
  const data=table||require('./tables.cjs')
  if(kit.finish){
   defs=poses.map((code,id)=>kit.finish.pose(data[code],id,w,h,pigment,kind,seed)).join('')
  }else defs=nib(kind,Math.max(2,Math.min(20,Math.max(w,h)/5)))+
   poses.map((code,id)=>kind==='token'&&w<=64?
    require('../direct/contours.cjs')(data[code],w,h,id):layer(kind,data[code],seed,id,w,h)).join('')
 }
 const blankCells=[]
 const cells=repeat(total,i=>{
  const id=indexes?indexes[i]:0
  if(id===-1){
   blankCells.push(i)
   return ''
  }
  const t=i/total
  const angle=t*Math.PI*2
  const lum=(1-Math.cos(angle))/2
  if(poses){
   art=use('pose'+id)
   const extra=kind==='figurine'||kind==='widget'||kind==='landscape'||kind==='garden'?
    require('./inlays.cjs')(kit,ns,key,kind,m,seed,w,h):''
   let lighting=''
   if(recipe.halo){
    const band=path(m[4],'M0 56H128V72H0Z')+path(m[1],'M0 69H128V72H0Z')+path(m[5],'M0 56H128V59H0Z')
    lighting=units(128,128,fade(.7,band+repeat(4,j=>spark(16+j*32,64,7,m[5]))))
   }
   if(total>1){
    const x=172*t-32
    lighting=units(128,128,fade(.11*lum,rect(0,0,128,128,m[5]))+
     fade(.25,path(m[5],'M'+x+' 0h17l-57 128h-15Z'))+
     spark(64+43*Math.cos(angle),64+39*Math.sin(angle),4+7*lum,m[5]))
   }
   if(extra||lighting)art+='<g clip-path="url(#mask'+id+')">'+extra+lighting+'</g>'
  }else{
   const design=['tool','masonry','heart'].includes(kind)?
    require('../direct/inventory.cjs')(kit,ns,key,recipe,i,total,seed):
    require('./motifs.cjs')(kit,ns,key,recipe,m,i,total,seed)
   art=units(128,128,design)
  }
  return at((i%cols)*w,Math.floor(i/cols)*h,art)
 })
 const body=(defs?'<defs>'+defs+'</defs>':'')+scale(factor,factor,cells)
 return {body,w:w*cols*factor,h:h*rows*factor,mcmeta,fixedResolution,blankCells:blankCells.length?blankCells:undefined}
}
module.exports=render
