const fs=require('node:fs')
const path=require('node:path')
const {spawn}=require('node:child_process')
const {availableParallelism}=require('node:os')
const {createHash}=require('node:crypto')
process.chdir(process.argv[2])
const all=JSON.parse(fs.readFileSync('catalog.json','utf8')).filter(x=>!x.skip)
const pending=new Map(),copies=[]
for(const item of all){
  const name='assets/'+item.ns+'/textures/'+item.key
  const source='svg/'+name+'.svg'
  const digest=createHash('sha256').update(fs.readFileSync(source)).digest('hex')
  const id=digest+'_'+item.width+'_'+item.height+'_'+Boolean(item.fixedResolution)
  const output=[128,64].map(n=>{
    const file='png/'+n+'/'+name+'.png'
    fs.mkdirSync(path.dirname(file),{recursive:true})
    const scale=item.fixedResolution?1:n/128
    return {file,width:scale*item.width,height:scale*item.height}
  })
  if(pending.has(id)){
    const original=pending.get(id)
    output.forEach((o,i)=>copies.push([original.output[i].file,o.file]))
  }else pending.set(id,{source,output})
}
const budget=Number(process.env.ILLUSTRATED_RENDERERS||6)
if(!Number.isInteger(budget)||budget<1)throw Error('Invalid renderer budget')
const workers=Math.min(6,budget,availableParallelism())
const jobs=[...pending.values()].sort((a,b)=>b.output[0].height-a.output[0].height)
// Keep native Inkscape paths short even in a deeply nested Windows checkout.
const scratch=fs.mkdtempSync('ink-')
function worker(i){
  const commands=[]
  for(let j=i;j<jobs.length;j+=workers){
    const {source,output}=jobs[j]
    const input=scratch+'/'+j+'.svg'
    fs.copyFileSync(source,input)
    let cmd='file-open:'+input
    for(const [index,item] of output.entries()){
      item.temp=scratch+'/'+j+'-'+index+'.png'
      cmd+=';export-filename:'+item.temp+';export-width:'+item.width+';export-do'
    }
    commands.push(cmd+';file-close')
  }
  return new Promise((resolve,reject)=>{
    const ink=spawn('inkscape',['--shell'],{stdio:['pipe','ignore','pipe']})
    let log=''
    ink.stderr.on('data',text=>{log=(log+text).slice(-3000)})
    ink.stdin.on('error',reject)
    ink.on('error',reject)
    ink.on('close',code=>code?reject(Error('Inkscape exit '+code+' '+log)):resolve(log))
    ink.stdin.end(commands.join('\n')+'\nquit\n')
  })
}
Promise.all(Array.from({length:workers},(_,i)=>worker(i))).then(logs=>{
  for(const {output} of jobs)for(const {file,width,height,temp} of output){
    if(!fs.existsSync(temp))throw Error('Inkscape did not export '+file+' via '+temp+'\n'+logs.join('\n'))
    const b=fs.readFileSync(temp)
    if(b.readUInt32BE(16)!==width||b.readUInt32BE(20)!==height)throw Error('Wrong export size '+file)
    fs.writeFileSync(file,b)
  }
  for(const [src,dest] of copies)fs.copyFileSync(src,dest)
  fs.rmSync(scratch,{recursive:true})
  console.log('Exported both sizes for',all.length,'paths,',jobs.length,'distinct SVG inputs.')
}).catch(err=>{console.error(err);process.exitCode=1})
