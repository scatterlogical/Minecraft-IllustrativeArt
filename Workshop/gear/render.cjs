// Uses the same vector sources for each size. Pass --inkscape to use Inkscape 1.4 instead of sharp.
const fs=require('node:fs')
const path=require('node:path')
const {spawn}=require('node:child_process')
const manifest=JSON.parse(fs.readFileSync('pack.json','utf8'))
const namespace=manifest.namespace
const keys=fs.readFileSync('drawings.txt','utf8').trim().split(/\r?\n/)
const dimensions=JSON.parse(fs.readFileSync('dimensions.json','utf8'))
const jobs=[]
for(const n of [128,64]) for(const key of keys){
  const file='png/'+n+'/'+key+'.png'
  fs.mkdirSync(path.dirname(file),{recursive:true})
  jobs.push({source:'svg/'+key+'.svg',file,n:dimensions[key].width*n/128})
}
async function render(){
  if(process.argv.includes('--inkscape')){
    await Promise.all(Array.from({length:5},(_,i)=>new Promise((resolve,reject)=>{
      const ink=spawn('inkscape',['--shell'],{stdio:['pipe','ignore','inherit']})
      ink.on('error',reject)
      ink.on('close',code=>code?reject(new Error('Inkscape exit '+code)):resolve())
      const commands=jobs.filter((_,j)=>j%5===i).map(({source,file,n})=>
        'file-open:'+source+';export-filename:'+file+';export-width:'+n+';export-do;file-close')
      ink.stdin.end(commands.join('\n')+'\nquit\n')
    })))
  } else {
    const sharp=require('sharp')
    for(const {source,file,n} of jobs)await sharp(source).resize(n).png().toFile(file)
  }
  if(fs.existsSync('block-recipes.cjs'))await require('../blocks/verify.cjs').legacy(namespace)
  console.log('Completed both sizes for '+keys.length+' SVGs.')
}
render().catch(error=>{console.error(error);process.exitCode=1})
