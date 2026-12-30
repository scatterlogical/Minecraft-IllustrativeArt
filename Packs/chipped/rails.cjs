// Chipped uses 0 for empty, 1 for vertical, 2 for horizontal and 3 for an inside corner.
// Some styles reuse an index for several roles. Leave ambiguous fields borderless.
module.exports=(f,m,width,id,style,material)=>{
 const {plate,rot,four}=f
 if(style==='common_textures'&&material==='bamboo_planks'){
  id=[0,0,1,2,3,1,2][id]??id
 }
 if(style==='common_textures'&&material.endsWith('_concrete')&&id===1)return ''
 const top=plate(m,0,0,128,width,Math.min(2,width/4))
 if(id===0)return ''
 if(id===3)return four(plate(m,0,0,width,width,Math.min(2,width/4)))
 const pair=top+rot(180,top)
 if(id===1)return rot(90,pair)
 if(id===2)return pair
 return pair+rot(90,pair)
}
