'use strict';
// Supply extracted source assets, namespace, output filename, then block model names.
const sharp=require('sharp');
const {raster,resolve}=require('./model-check.cjs');
const fs=require('node:fs');
const path=require('node:path');
const faces=['down','up','north','south','east','west'];
const layouts={
  cube_all:faces.map(()=>'all'),
  cube_top:['side','top','side','side','side','side'],
  cube_bottom_top:['bottom','top','side','side','side','side'],
  orientable_with_bottom:['bottom','top','front','side','side','side'],
  orientable:['top','top','front','side','side','side'],
  cube_column:['end','end','side','side','side','side']
};
function model(root,ns,key) {
  const data=JSON.parse(fs.readFileSync(path.join(root,ns,'models/block',key+'.json'),'utf8'));
  const parent=data.parent?.replace(/^(minecraft:)?block\//,'');
  if(layouts[parent]&&data.elements)return data;
  if(!layouts[parent])return resolve(root,ns+':block/'+key);
  const bindings=Object.fromEntries(faces.map((name,i)=>[name,{texture:'#'+layouts[parent][i]}]));
  return {...data,elements:[{from:[0,0,0],to:[16,16,16],faces:bindings}]};
}
async function inspect(root,ns,file,...keys) {
  const size=154,layers=[];
  for(const [column,key] of keys.entries()) {
    const definition=model(root,ns,key);
    for(const [row,output] of [root,...[128,64].map(s=>'out/'+ns+'/png/'+s+'/assets')].entries()) {
      const input=await raster(root,output,[{definition}],size);
      layers.push({input,left:column*size,top:row*size});
    }
  }
  const create={width:keys.length*size,height:3*size,channels:4,background:'#263436'};
  await sharp({create}).composite(layers).png().toFile(file);
}
if(require.main===module)inspect(...process.argv.slice(2));
module.exports={model};
