'use strict';
// Pass one assets root per row. External materials must be staged alongside the namespace.
const fs=require('node:fs');
const sharp=require('sharp');
const {raster}=require('./model-check.cjs');
async function strip(roots,poses,file,size=174) {
  const layers=[];
  for(const [i,root] of roots.entries())for(const [j,pose] of poses.entries()) {
    const input=await raster(roots[0],root,pose,size);
    layers.push({input,left:j*size,top:i*size});
  }
  const create={width:poses.length*size,height:roots.length*size,channels:4,background:'#283339'};
  await sharp({create}).composite(layers).png().toFile(file);
}
if(require.main===module) {
  const [folder,namespace,file,...keys]=process.argv.slice(2);
  const roots=['stock','128','64'].map(key=>folder+'/'+key);
  const poses=keys.flatMap(key=>{
    if(key.startsWith('mount=')) {
      const state=key.slice(6);
      const {multipart}=JSON.parse(fs.readFileSync(roots[0]+'/'+namespace+'/blockstates/'+state+'.json'));
      if(!multipart.every(p=>!p.when||Object.keys(p.when).join()==='facing'))throw Error(state);
      return [...new Set(multipart.filter(p=>p.when).map(p=>p.when.facing))].map(facing=>
        multipart.filter(p=>!p.when||p.when.facing===facing).map(p=>p.apply));
    }
    const [name,y,step]=key.split('@');
    return [[{model:namespace+':block/'+name,y:Number(y||0),step:Number(step||0)}]];
  });
  strip(roots,poses,file);
}
module.exports={strip};
