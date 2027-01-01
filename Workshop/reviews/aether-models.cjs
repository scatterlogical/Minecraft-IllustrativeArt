'use strict';
const fs=require('node:fs'),path=require('node:path'),sharp=require('sharp');
const {raster,resolve}=require('./model-check.cjs');
const [resources,target,size]=process.argv.slice(2);
const id=name=>'aether:block/'+name;
const pane=JSON.parse(fs.readFileSync(path.join(resources,'aether/blockstates/quicksoil_glass_pane.json'),'utf8'));
function screen(sides) {
  return pane.multipart.filter(({when})=>!when||Object.entries(when).every(([dir,active])=>
    sides.includes(dir)===(active==='true'))).map(({apply})=>apply);
}

function cube(name,top,bottom) {
  const ends=[top||name,bottom||top||name];
  const textures=Object.fromEntries(['up','down','north','south','east','west'].map((s,i)=>[s,id(ends[i]||name)]));
  return [{definition:{...resolve(resources,'minecraft:block/cube'),textures}}];
}
function part(name) {
  const parent=path.join(resources,'minecraft/models/block/cross.json');
  if(name!=='berry_bush_stem'||fs.existsSync(parent))return [{model:id(name)}];
  const {textures}=JSON.parse(fs.readFileSync(path.join(resources,'aether/models/block/'+name+'.json'),'utf8'));
  const face={texture:'#cross',uv:[0,0,16,16]};
  const rotation={origin:[8,8,8],axis:'y',angle:45,rescale:true};
  const elements=[
    {from:[0.8,0,8],to:[15.2,16,8],rotation,faces:{north:face,south:face}},
    {from:[8,0,0.8],to:[8,16,15.2],rotation,faces:{east:face,west:face}}
  ];
  return [{definition:{textures,elements}}];
}
const cases=[
  ...['potted_berry_bush_stem','potted_berry_bush','berry_bush_stem','berry_bush',
    'ambrosium_torch','ambrosium_wall_torch','aether_dirt_path','potted_golden_oak_sapling'].map(part),
  screen([]),screen(['east','west']),screen(['south','west']),screen(['north','south','east','west']),
  ...['altar','incubator','freezer','sun_altar','aether_grass_block','aether_grass_block_snow',
    'enchanted_aether_grass_block','golden_oak_log'].map(name=>{
    const {textures}=JSON.parse(fs.readFileSync(path.join(resources,'aether/models/block/'+name+'.json'),'utf8'));
    const short=key=>key.slice('aether:block/'.length);
    return cube(short(textures.side),short(textures.top||textures.end),short(textures.bottom||textures.end));
  })
];
(async()=>{
  const cells=[];
  const pixels=Number(size);
  for(const [i,parts] of cases.entries()) {
    const input=await raster(resources,resources,parts,pixels);
    cells.push({input,left:i%5*pixels,top:Math.floor(i/5)*pixels});
  }
  const create={width:5*pixels,height:4*pixels,channels:4,background:'#465058'};
  await sharp({create}).composite(cells).png().toFile(target);
})();
