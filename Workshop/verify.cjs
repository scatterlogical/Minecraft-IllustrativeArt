const fs=require('node:fs'),crypto=require('node:crypto'),sharp=require('sharp')
process.chdir(process.argv[2])
const path=require('node:path')
const list=JSON.parse(fs.readFileSync('catalog.json','utf8')).filter(x=>!x.skip)
const layouts={pieced:[5,1],vertical:[1,4],horizontal:[4,1],full:[8,6],simple:[4,4]}
let results={},warn=[]
async function check(r,n){
 const src='png/'+n+'/assets/'+r.ns+'/textures/'+r.key+'.png'
 const {data,info:{width:w,height:h}}=await sharp(fs.readFileSync(src))
  .ensureAlpha().raw().toBuffer({resolveWithObject:true})
 if(r.ns==='rechiseled'&&r.key.startsWith('block/')&&r.key!=='block/template_overlay'){
   for(let i=3;i<data.length;i+=4)if(data[i]!==255){warn.push([src,'non-opaque block',i]);break}
 }
 const scale=r.fixedResolution?1:n/128
 if(w!==r.width*scale||h!==r.height*scale)throw Error(src)
 if(r.ns==='twilightforest'&&r.key.startsWith('entity/chest_boat/')&&(w<128||w%128||w!==h))throw Error(src)
 const animation=r.mcmeta?.animation
 const fusion=r.mcmeta?.fusion
 if(path.basename(process.cwd())==='fusion-overrides'){
  const layout={full:'Full',vertical:'Vertical'}[fusion.layout||'full']
  require('./blocks/verify.cjs').checkPixels({data,width:w,height:h},
   {alpha:'sheet',layout,blankCells:r.blankCells,borders:true},n)
 }
 const side=Math.min(w,h)
 const fw=animation?.width?animation.width*scale:animation?.height?w:side
 const fh=animation?.height?animation.height*scale:animation?.width?h:side
 const grid=animation?[w/fw,h/fh]:[1,1]
 const [columns,rows]=r.companion?[2,2]:fusion?layouts[fusion.layout||'full']:grid
 if(!Number.isInteger(rows)||!Number.isInteger(columns))throw Error('Invalid frame grid '+src)
 const hashes=new Set()
 const id=r.ns+'_'+n
 const key=results[id]??={total:0,pixels:0,unique:{},frames:0}
 const hash=crypto.createHash('sha256').update(data).digest('hex')
 key.total++
 key.pixels+=w*h
 ;(key.unique[hash]??=[]).push(r.key)
 key.frames+=columns*rows
 if(animation){
  const steps=(animation.frames||[]).map(x=>x.index??x)
  if(steps.some(i=>i<0||i>=rows*columns))warn.push([src,'invalid steps',rows*columns])
 }
 const padded=fusion&&(fusion.layout||'full')==='full'&&h===w
 const bw=w/columns,bh=padded?bw:h/rows
 if(padded)for(let i=4*w*bh*rows+3;i<data.length;i+=4){
  if(data[i])throw Error('Paint in Fusion padding '+src)
 }
 for(let y=0;y<rows;y++)for(let x=0;x<columns;x++){
  let count=0
  const digest=animation&&crypto.createHash('sha256')
  for(let j=0;j<bh;j++){
   let start=4*(w*(j+y*bh)+x*bw)+3
   if(digest)digest.update(data.subarray(start-3,start-3+4*bw))
   for(let a=start;a<start+4*bw;a+=4)if(data[a])count++
  }
  const blank=r.blankCells?.includes(y*columns+x)??false
  if((count===0)!==blank)warn.push([src,blank?'unexpected paint':'empty cell',x,y])
  if(digest)hashes.add(digest.digest('hex'))
 }
 // These stills multiply each RGB channel by the fluid's own tint. Coloured stone is a regression.
 const flow=r.ns==='productivemetalworks'&&r.key==='block/fluid/molten_metal_flow'
 if(flow||(r.key==='block/fluid/molten_metal'&&['productivemetalworks','alltheores','allthemodium'].includes(r.ns))){
  const frameSize=flow?2*n:n
  if(bw!==frameSize||bh!==frameSize||hashes.size!==(flow?16:20))warn.push([src,'molten frame mismatch',hashes.size])
  for(let i=0;i<data.length;i+=4){
   if(data[i]!==data[i+1]||data[i]!==data[i+2]||data[i+3]!==255){
    warn.push([src,'expected opaque neutral molten metal',i])
    break
   }
  }
 }
 if(animation&&rows*columns>1&&hashes.size===1)warn.push([src,'static animation',rows])
}
;(async()=>{
 await Promise.all(Array.from({length:5},async(_,j)=>{
  for(let i=j;i<list.length;i+=5)for(const n of [128,64])await check(list[i],n)
 }))
 // Compare decoded pixels only for explicitly distinct variants. Reuse elsewhere is intentional.
 for(const ns of new Set(list.map(row=>row.ns))){
  if(path.basename(process.cwd())==='fusion-overrides')continue
  const records=require('./blocks/recipes.cjs').recipes(ns,undefined,'plan')
  await require('./blocks/verify.cjs').verifyBlocks(ns,records,list)
  const file=path.join(__dirname,'..','Packs',ns,'distinct.json')
  if(!fs.existsSync(file))continue
  const groups=JSON.parse(fs.readFileSync(file,'utf8'))
  for(const size of [128,64]){
   const byKey=new Map()
   for(const [digest,keys] of Object.entries(results[ns+'_'+size].unique)){
    for(const key of keys)byKey.set(key,digest)
   }
   for(const group of groups){
    const seen=new Map()
    for(const key of group){
     const digest=byKey.get(key)
     if(!digest)warn.push([ns,size,'missing variant',key])
     else if(seen.has(digest))warn.push([ns,size,'identical variants',seen.get(digest),key])
     seen.set(digest,key)
    }
   }
  }
 }
 for(const k in results){
  const r=results[k]
  console.log(k,r.total,r.frames,Object.keys(r.unique).length,(r.pixels/262144).toFixed(2))
 }
 fs.writeFileSync('checks.json',JSON.stringify({results,warn}))
 console.log(warn.length,warn.slice(0,15))
 if(warn.length)process.exitCode=1
})()
