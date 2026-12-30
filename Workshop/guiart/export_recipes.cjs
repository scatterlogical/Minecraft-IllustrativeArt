// Build a clean SVG catalog for the selected GUI recipes without using existing pack output or caches.
const fs=require('node:fs')
const path=require('node:path')
const draw=require('./index.cjs')
const kit=require('../fittings.cjs')(require('../base.cjs'))
const directory=path.resolve(process.argv[2])
const recipes=JSON.parse(fs.readFileSync(path.join(directory,'recipes.json'),'utf8'))
const catalog=[]
for(const [file,recipe] of Object.entries(recipes)){
  const match=/^assets\/([a-z0-9_.-]+)\/textures\/([a-z0-9_./-]+)\.png$/.exec(file)
  if(!match||file.includes('..')||file.includes('//'))throw Error('Invalid GUI path '+file)
  const [,ns,key]=match
  const {body,w,h,fixedResolution}=draw(kit,ns,key,recipe)
  if(!body||/NaN|undefined|Infinity|<script|<image/.test(body))throw Error('Invalid SVG for '+file)
  const svg=kit.svg(body,w,h).replace('<svg ','<svg xmlns:xlink="http://www.w3.org/1999/xlink" ')
  const destination=path.join(directory,'svg','assets',ns,'textures',key+'.svg')
  fs.mkdirSync(path.dirname(destination),{recursive:true})
  fs.writeFileSync(destination,svg)
  catalog.push({ns,key,width:w,height:h,fixedResolution})
}
fs.writeFileSync(path.join(directory,'catalog.json'),JSON.stringify(catalog))
