'use strict';
// Extract both Create and Central Kitchen assets into one source directory.
const {raster}=require('./model-check.cjs');
const sharp=require('sharp');
const [root,destination]=process.argv.slice(2);
const prefix='create_central_kitchen:block/blaze_burner/';
async function proof(){
  const layers=[],size=144;
  const cases=['inert','idle','active','super','super_active','inert','active','inert','active','inert','active'];
  for(const [row,output] of [root,...[128,64].map(s=>'out/create_central_kitchen/png/'+s+'/assets')].entries()){
    for(const [column,state] of cases.entries()){
      const small=state==='inert';
      const style=column<5?'dungeon/':['','fiery_','pottery_'][Math.floor((column-5)/2)];
      const hat=prefix+style+'chef_hat'+(small?'_small':'');
      const head=prefix+'dungeon/blaze/'+state;
      const parts=[{model:head},{model:hat,offset:[8,12,8]}];
      const input=await raster(root,output,column<5?parts:parts.slice(1),size);
      layers.push({input,left:column*size,top:row*size});
    }
  }
  const create={width:size*cases.length,height:size*3,channels:4,background:'#313a40'};
  await sharp({create}).composite(layers).png().toFile(destination);
}
proof();
