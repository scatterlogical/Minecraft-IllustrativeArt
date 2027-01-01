'use strict';
// node Workshop/reviews/twilight-models.cjs <extracted assets> <render directory> <proof directory>
// The first argument is the assets/ folder inside Twilight Forest. The checker reads local cuboid definitions.
const fs=require('node:fs');
const path=require('node:path');
const sharp=require('sharp');
const {raster}=require('./model-check.cjs');
const [assets,folder,proof]=process.argv.slice(2).map(arg=>path.resolve(arg));
const read=file=>JSON.parse(fs.readFileSync(path.join(assets,'twilightforest',file+'.json'),'utf8'));
const scenes=[];
const prefix='twilightforest:block/';
function scene(name,...parts) {
  if(name==='uncrafting_table') {
    // The downward face uses vanilla jungle planks. It faces away from the camera.
    const definition=read('models/block/'+name);
    for(const element of definition.elements)delete element.faces.down;
    parts.push({model:prefix+name,definition});
  }
  scenes.push({name,parts:parts.length?parts:[{model:prefix+name}]});
}
for(const key of ['carminite_builder','carminite_builder_active','carminite_builder_timeout',
  'locked_vanishing_block','locked_vanishing_block_unlocked','antibuilder','antibuilt_block','built_block',
  'built_block_active','reappearing_block','reappearing_block_active','vanishing_block','vanishing_block_active',
  'ghast_trap','ghast_trap_active','carminite_reactor','carminite_reactor_active','encased_fire_jet',
  'encased_fire_jet_on','encased_smoker','encased_smoker_on','uncrafting_table','carminite_block','knightmetal_block',
  'nagastone_head','naga_segment/down','naga_segment/up','naga_segment/horizontal','nagastone_stairs_left',
  'nagastone_stairs_right_outer','mossy_nagastone_stairs_left_inner','cracked_nagastone_stairs_right',
  'slider','slider_horiz','candelabra','mason_jar','mayapple','torchberry_plant','mushgloom','trollber'])scene(key);
for(let i=1;i<=8;i++)scene('experiment115_'+i+'_8_regenerating');
for(let i=0;i<5;i++)for(const state of ['','_active'])scene('trophy_pedestal'+state+(i?'_'+i:''));
for(const key of ['raspberry_bush','gold_oreberry'])for(const stage of ['_small','','_large','_grown']) {
  // The TF bush parent provides its own full elements over vanilla cube_all.
  const name=key+stage+'_0';
  const child=read('models/block/'+name);
  const parent=read('models/'+child.parent.split(':')[1]);
  if(!parent.elements?.length||parent.parent!=='minecraft:block/cube_all')throw Error(name);
  scene(name,{model:prefix+name,definition:{elements:parent.elements,textures:{...parent.textures,...child.textures}}});
}
scene('huge_lily_pad',...[1,0,2,3].map((q,i)=>({model:prefix+'huge_lily_pad_'+q,
  offset:[16*(i%2),0,16*Math.floor(i/2)]})));
scene('iron_ladder',...[{model:prefix+'iron_ladder_left'},{model:prefix+'iron_ladder_right'}]);
scene('rope',...['x','y','z','knot'].map(x=>({model:prefix+'rope_'+x})));
for(const axis of ['x','y','z']) {
  const parts=read('blockstates/green_thorns').multipart.filter(({when})=>
    Object.entries(when).every(([key,v])=>v.split('|').includes(key==='axis'?axis:'false')));
  scene('thorn_'+axis,...parts.map(({apply})=>apply));
}
async function inspect() {
  fs.mkdirSync(proof,{recursive:true});
  const side=188;
  const inputs=[assets,...[128,64].map(size=>path.join(folder,'png',String(size),'assets'))];
  const turn=Number(process.argv[5]??0);
  if(![0,180].includes(turn))throw Error('Expected an optional 180 for a reverse view');
  for(let start=0;start<scenes.length;start+=20) {
    const group=scenes.slice(start,start+20);
    const layers=[];
    for(const [i,{name,parts}]of group.entries()) {
      const placed=parts.map(part=>({...part,y:(part.y||0)+turn,
        offset:turn&&part.offset?part.offset.map((v,i)=>i===1?v:-v):part.offset}));
      for(const [j,textures]of inputs.entries()) {
        const input=await raster(assets,textures,placed,side);
        const {channels}=await sharp(input).stats();
        if(channels[3].max===0)throw Error('Empty model '+name);
        layers.push({input,left:side*(3*(i%4)+j),top:side*Math.floor(i/4)});
      }
    }
    const create={width:12*side,height:Math.ceil(group.length/4)*side,channels:4,background:'#283238'};
    await sharp({create}).composite(layers).png().toFile(path.join(proof,(turn?'reverse-':'models-')+start+'.png'));
    console.log(start,group.map(v=>v.name).join(' '));
  }
}
inspect().catch(error=>{console.error(error);process.exitCode=1;});
