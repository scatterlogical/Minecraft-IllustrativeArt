const fs=require('node:fs'),crypto=require('node:crypto'),sharp=require('sharp')
process.chdir(__dirname)
const list=require('./catalog.json').filter(x=>!x.skip)
const layouts={pieced:[5,1],vertical:[1,4],horizontal:[4,1],full:[8,6],simple:[4,4]}
let results={},warn=[]
async function check(r,n){
 const src='png/'+n+'/assets/'+r.ns+'/textures/'+r.key+'.png'
 const {data,info:{width:w,height:h}}=await sharp(src).ensureAlpha().raw().toBuffer({resolveWithObject:true})
 if(r.ns==='rechiseled'&&r.key.startsWith('block/')&&r.key!=='block/template_overlay'){
   for(let i=3;i<data.length;i+=4){
     const cell=Math.floor((i>>2)/w/n)*8+Math.floor((i>>2)%w/n)
     const blank=r.mcmeta?.fusion?.layout==='full'&&cell===41
     if(data[i]!== (blank?0:255)){warn.push([src,'unexpected coverage',i]);break}
   }
 }
 if(w!==r.width*n/128||h!==r.height*n/128)throw Error(src)
 const animation=r.mcmeta?.animation
 const [columns,rows]=layouts[r.mcmeta?.fusion?.layout]||[1,animation?h/w:1]
 if(!Number.isInteger(rows))warn.push([src,'rows',rows])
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
  if(steps.some(i=>i<0||i>=rows))warn.push([src,'invalid steps',rows])
 }
 const bw=w/columns,bh=h/rows
 for(let y=0;y<rows;y++)for(let x=0;x<columns;x++){
  let count=0
  for(let j=0;j<bh;j++){
   let start=4*(w*(j+y*bh)+x*bw)+3
   for(let a=start;a<start+4*bw;a+=4)if(data[a])count++
  }
  if(count===0&&!(r.mcmeta?.fusion?.layout==='full'&&y*columns+x===41))warn.push([src,'empty cell',x,y])
  if(animation)hashes.add(crypto.createHash('sha256').update(data.subarray(y*w*bh*4,(y+1)*w*bh*4)).digest('hex'))
 }
 if(animation&&rows>1&&hashes.size===1)warn.push([src,'static animation',rows])
}
;(async()=>{
 await Promise.all(Array.from({length:5},async(_,j)=>{
  for(let i=j;i<list.length;i+=5)for(const n of [128,64])await check(list[i],n)
 }))
 for(const k in results){
  const r=results[k]
  console.log(k,r.total,r.frames,Object.keys(r.unique).length,(r.pixels/262144).toFixed(2))
 }
 fs.writeFileSync('checks.json',JSON.stringify({results,warn}))
 console.log(warn.length,warn.slice(0,15))
 if(warn.length)process.exitCode=1
})()
