const fs=require('node:fs')
process.chdir(__dirname)
const names=fs.readFileSync('drawings.txt','utf8').trim().split(/\r?\n/)
const dimensions=JSON.parse(fs.readFileSync('dimensions.json','utf8'))
function category(key,type,part,animation) {
  if(key.startsWith('studies/'))return key.split('/')[1]
  if(type==='block'&&part.startsWith('frames/'))return 'frames'
  if(type==='block')return animation?'animated':'blocks'
  if(type==='models'||type==='trims')return 'armour'
  if(type==='entity')return 'entities'
  if(type==='gui')return 'gui'
  if(type!=='item')return 'world'
  if(part==='shield_base'||part==='trident/model')return 'entities'
  if(part.endsWith('_cast'))return 'casts'
  if(part.startsWith('part/'))return 'components'
  return part.includes('/')?'layers':'supplies'
}
const files=names.map(key=>{
  const parts=key.split('/textures/').pop().split('/')
  const type=parts.shift()
  const part=parts.join('/')
  const meta=dimensions[key]||dimensions[key.replace(/^assets\//,'')]
  const animation=meta?.mcmeta?.animation||null
  const group=category(key,type,part,animation)
  const title=group==='layers'||group==='entities'||group==='components'?part:key.split('/').pop()
  const src=n=>{
    const data=fs.readFileSync('png/'+n+'/'+key+'.png')
    return {width:data.readUInt32BE(16),height:data.readUInt32BE(20),png:data.toString('base64')}
  }
  return {group,title,key,animation,64:src(64),128:src(128)}
})
files.sort((a,b)=>a.key.localeCompare(b.key,'en',{numeric:true}))
const template=fs.readFileSync('gallery.template','utf8')
const embedded=JSON.stringify(files).replaceAll('<','\\u003c')
fs.writeFileSync('Silent-Gear-Plus-Gallery.html',template.replace('/*ART*/',()=>embedded))
