// Use with the local output of review_regions.py. The index contains UV bounds and occupancy fractions.
const fs=require('node:fs')
const path=require('node:path')
const sharp=require('sharp')
async function draw(folder){
 const rows=JSON.parse(fs.readFileSync(path.join(folder,'index.json')))
 const parts=[]
 for(const [index] of rows.entries()){
  for(const [variant,version] of ['stock',64,128].entries()){
   const file=path.join(folder,index+'-'+version+'.png')
   const input=await sharp(file).resize(52,52,{fit:'contain',kernel:'nearest',background:'#0000'}).png().toBuffer()
   parts.push({input,left:index%7*172+variant*54,top:Math.floor(index/7)*56})
  }
 }
 const create={width:7*172,height:Math.ceil(rows.length/7)*56,channels:3,background:'#506077'}
 await sharp({create}).composite(parts).png().toFile(path.join(folder,'pairs.png'))
}
draw(process.argv[2]).catch(error=>{console.error(error);process.exitCode=1})
