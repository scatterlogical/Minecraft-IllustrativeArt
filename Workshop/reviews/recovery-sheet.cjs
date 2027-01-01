'use strict';
// Supply the two standalone dist trees and a PNG filename. Use the first frame of animated maps.
const sharp=require('sharp');
const {execFileSync}=require('node:child_process');
const [before,after,file]=process.argv.slice(2);
const rows=[
  ['rechiseledcreate','Rechiseled Create','andesite_cut_small_brick calcite_cut_small_brick rose_quartz_squares'],
  ['deeperdarker','Deeper and Darker','sculk_stone_bricks sculk_stone_diamond_ore cobbled_sculk_stone'],
  ['enderio','Ender IO','alloy_smelter_front alloy_smelter_front_active sag_mill_front'],
  ['forbidden_arcanus','Forbidden and Arcanus','darkstone cracked_polished_darkstone_bricks edelwood_planks'],
  ['productivetrees','Productive Trees','alder slimy_delight water_wonder'],
  ['simplylight','Simply Light',
    'full_block/illuminant_blue_block full_block/illuminant_blue_block_on slab/illuminant_slab'],
  ['mininggadgets','Mining Gadgets','modificationtable_front modificationtable_side modificationtable_top']
];
const width=1100,height=1210;
const layers=[];
let labels='';
function label(x,y,size,value,color='#efeade') {
  labels+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'">'+value+'</text>';
}
async function render() {
  label(24,44,27,'Block texture review   /   128x');
  label(252,86,19,'Before    6043973','#b7c2ca');
  label(682,86,19,'Revised    6556cfd','#f3c47c');
  for(const [i,[ns,title,keys]] of rows.entries()) {
    const top=104+i*153;
    label(24,top+65,17,title);
    if(ns==='productivetrees')label(24,top+90,14,'Sign writing surfaces','#afc0c2');
    for(const [col,root] of [before,after].entries())for(const [j,key] of keys.split(' ').entries()) {
      const sign=ns==='productivetrees';
      const zip=root+'/'+ns+'/dist/Illustrated-'+ns+'-128x.zip';
      const name='assets/'+ns+'/textures/'+(sign?'entity/signs/':'block/')+key+'.png';
      const png=sharp(execFileSync('unzip',['-p',zip,name]));
      const meta=await png.metadata();
      const scale=meta.width/64;
      const box=sign?{left:2*scale,top:2*scale,width:24*scale,height:12*scale}:
        {left:0,top:0,width:Math.min(128,meta.width),height:Math.min(128,meta.height)};
      const input=await png.extract(box).resize(128,sign?64:128,{kernel:'nearest'}).png().toBuffer();
      layers.push({input,left:252+col*430+j*134,top:top+(sign?32:0)});
    }
  }
  label(24,1190,14,'Standalone exports   /   First atlas cells, animation frames and sign crops   /   No shaders','#afc0c2');
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="1210" font-family="DejaVu Sans">';
  layers.push({input:Buffer.from(svg+labels+'</svg>'),left:0,top:0});
  await sharp({create:{width,height,channels:3,background:'#182126'}}).composite(layers).png().toFile(file);
}
render();
