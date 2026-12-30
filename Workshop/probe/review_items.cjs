// Place stock, 64x and 128x captures of each selected stack side by side at twice native size.
const fs=require('node:fs')
const path=require('node:path')
const crypto=require('node:crypto')
const sharp=require('sharp')
const folder=process.argv[2]
const lines=fs.readFileSync(path.join(folder,'cells.tsv'),'utf8').trim().split('\n').slice(1)
const names=[...new Set(lines.map(line=>line.split('\t')[0]))]
const parts=[]
async function main(){
 for(const line of lines){
  const [item,mode,page,x,y,digest]=line.split('\t')
  const column=['stock','64x','128x'].indexOf(mode)
  const row=names.indexOf(item)
  const source=fs.readFileSync(page)
  if(crypto.createHash('sha256').update(source).digest('hex')!==digest)throw Error('Changed screenshot '+item)
  const crop={left:Number(x),top:Number(y),width:64,height:64}
  const input=await sharp(source).extract(crop).resize(128,128,{kernel:'nearest'}).png().toBuffer()
  parts.push({input,left:(column+3*Math.floor(row/5))*130,top:(row%5)*130})
 }
 const create={width:390*Math.ceil(names.length/5),height:650,channels:3,background:'#1f242b'}
 await sharp({create}).composite(parts).png().toFile(path.join(folder,'items.png'))
}
main().catch(error=>{console.error(error);process.exitCode=1})
