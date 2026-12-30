// Build a portable, self-contained review copy. Run after both size exports have finished.
const fs=require('node:fs')
const path=require('node:path')
const {createHash}=require('node:crypto')
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8')
const catalog=JSON.parse(read('catalog.json')).filter(row=>
  !row.skip&&!(row.ns==='modern_industrialization'&&row.key.startsWith('fluid/template/')))
const [before,after]=read('gallery.template').split('<!--PIXELS-->')
if(!catalog.length||!after||!after.includes('/*ART*/'))throw Error('Empty catalog or invalid gallery template')
const compare=new Intl.Collator('en',{numeric:true}).compare
catalog.sort((a,b)=>compare(a.name,b.name)||compare(a.key,b.key))

// Data islands keep the image payload out of JavaScript source. Only visible images get decoded.
const seen=new Map()
const output=path.join(__dirname,'CreateEnchantmentIndustry-Gallery.html')
const fd=fs.openSync(output,'w')
const write=text=>fs.writeFileSync(fd,text)
function insert({ns,key,width,height},resolution){
  const png=fs.readFileSync(path.join(__dirname,'png',String(resolution),'assets',ns,'textures',key+'.png'))
  const expectedWidth=width*resolution/128
  const expectedHeight=height*resolution/128
  if(png.readUInt32BE(16)!==expectedWidth||png.readUInt32BE(20)!==expectedHeight){
    throw Error('Catalog size mismatch for '+resolution+'x '+ns+':'+key)
  }
  const digest=createHash('sha256').update(png).digest('hex')
  if(!seen.has(digest)){
    const id='p'+seen.size
    seen.set(digest,id)
    write('<script type="application/octet-stream" id="'+id+'">'+png.toString('base64')+'</script>\n')
  }
  return seen.get(digest)
}
try{
  write(before)
  const entries=catalog.map(row=>{
    const {ns,name,key,width,height,mcmeta}=row
    const animation=mcmeta?.animation
    const layout=mcmeta?.fusion?.layout
    return {ns,name,key,width,height,animation,layout,64:insert(row,64),128:insert(row,128)}
  })
  write(after.replace('/*ART*/',()=>JSON.stringify(entries).replaceAll('<','\\u003c')))
}finally{
  fs.closeSync(fd)
}
console.log('CreateEnchantmentIndustry-Gallery.html',catalog.length,'textures,',seen.size,'unique images')
