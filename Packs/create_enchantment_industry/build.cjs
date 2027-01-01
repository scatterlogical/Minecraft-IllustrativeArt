// This is the only step that overwrites the SVG masters.
const fs=require('node:fs')
const path=require('node:path')
const {namespace:ns,name,count,icon}=require('./pack.json')
const kit=require('./base.cjs')
process.chdir(__dirname)
const rows=[]
const paths=fs.readFileSync('meta/'+ns+'.txt','utf8').trim().split(/\r?\n/)
if(new Set(paths).size!==count||paths.length!==count)throw Error(ns+' inventory')
const contracts=require('./block-contracts.json')
const drawings=require('./'+ns+'.cjs')(kit,paths.filter(key=>!Object.hasOwn(contracts,key)))
require('../../Workshop/alignment/legacy.cjs')(ns,require('./alignment.json'),drawings)
require('../../Workshop/blocks/recipes.cjs').legacy(ns,paths,drawings)
let made=0
for(const key of paths){
  if(!/^[a-z0-9_./-]+$/.test(key)||key.includes('..'))throw Error(key)
  const record=drawings[key]
  if(!record)throw Error('Missing record '+ns+' '+key)
  const {body,w=128,h=w,mcmeta,skip}=record
  if(skip){rows.push({ns,name,key,skip});continue}
  if(!body||/NaN|undefined|Infinity|<script|<image/.test(body))throw Error(ns+' '+key+' invalid vector')
  const scale=record.scale||((w%2||h%2)?2:1)
  const width=w*scale,height=h*scale
  if(width%2||height%2||width<=0||height<=0)throw Error('Invalid size '+ns+' '+key)
  const file='svg/assets/'+ns+'/textures/'+key+'.svg'
  const svg=kit.svg(body,w,h).replace('<svg ','<svg xmlns:xlink="http://www.w3.org/1999/xlink" ')
  fs.mkdirSync(path.dirname(file),{recursive:true})
  fs.writeFileSync(file,svg)
  rows.push({ns,name,key,width,height,mcmeta})
  made++
}
if(!rows.some(row=>row.ns===ns&&row.key===icon&&!row.skip))throw Error('Pack icon '+icon)
console.log(name,made,'illustrations and',count-made,'native resources')
fs.writeFileSync('catalog.json',JSON.stringify(rows,null,2)+'\n')
console.log('Total',rows.filter(row=>!row.skip).length,'of',rows.length)
