'use strict';
// node Workshop/reviews/hostile.cjs extracted/assets proof.png
const {raster}=require('./model-check.cjs');
const sharp=require('sharp');
const [root,file]=process.argv.slice(2);

async function proof() {
  const layers=[],size=154;
  const cases=['data_center','sim_chamber','loot_fabricator'];
  for(const [row,output] of [root,...[128,64].map(s=>'out/hostilenetworks/png/'+s+'/assets')].entries()){
    for(const [index,name] of cases.entries())for(const [j,step] of [0,index===0?22:1].entries()){
      const model='hostilenetworks:block/'+name;
      const input=await raster(root,output,[{model,step}],size);
      layers.push({input,left:(2*index+j)*size,top:row*size});
    }
  }
  const create={width:6*size,height:3*size,channels:4,background:'#242c32'};
  await sharp({create}).composite(layers).png().toFile(file);
}
proof();
