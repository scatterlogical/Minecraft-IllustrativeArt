'use strict';
// Include the reference lantern parents and overlay the entire production ZIP, including child models.
const fs=require('node:fs'),path=require('node:path'),sharp=require('sharp');
const {raster}=require('./model-check.cjs');
const [assets,target,size='128']=process.argv.slice(2);
const d=path.join(assets,'chipped/blockstates');
const side=Number(size);
const types=['blue_paper','red_paper','blue_paper_soul','golden_paper_soul','ender','yellow_tube',
  'wrought_iron','blue_tube_soul','big','donut','tall','wide','big_soul','donut_soul','tall_soul','wide_soul',
  'burning_coal','checkered_iron','checkered_iron_soul','iron_bowl','iron_bowl_soul',
  'wooden_cage','wooden_cage_soul','small_green','small_red_soul','dark_blue_paper',
  'green_paper','purple_paper','white_paper','gray_paper_soul','lime_paper_soul','orange_paper_soul',
  'yellow_paper_soul'];
async function main() {
  const layers=[];
  for(const key of [...types.map(t=>t+'_lantern'),'loom_table','botanist_workbench']) {
    const {variants}=JSON.parse(fs.readFileSync(path.join(d,key+'.json'),'utf8'));
    for(const [selection,item] of Object.entries(variants)) {
      if(selection.includes('waterlogged=true')||selection.includes('model=side'))continue;
      const input=await raster(assets,assets,[item],side);
      const i=layers.length;
      layers.push({input,left:i%8*side,top:Math.floor(i/8)*side});
    }
  }
  console.log(layers.length,'lamp and bench poses');
  const create={width:side*8,height:side*Math.ceil(layers.length/8),channels:4,background:'#43545a'};
  await sharp({create}).composite(layers).png().toFile(target);
}
main();
