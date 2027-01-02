'use strict';
const fs=require('node:fs');
const sharp=require('sharp');
const {geometry}=require('./geo-check.cjs');
const {raster}=require('./model-check.cjs');
const [assets,proof]=process.argv.slice(2);
const original=JSON.parse(fs.readFileSync(assets+'/ars_creo/geo/starbuncle_wheel.geo.json'));
const sheets=new Map();
for(const bone of original['minecraft:geometry'][0].bones)for(const cube of bone.cubes||[]) {
  for(const [side,{uv:[u,v],uv_size:[w,h]}] of Object.entries(cube.uv)) {
    if(!w||!h)continue;
    const slot=[Math.min(u,u+w),Math.min(v,v+h),Math.abs(w),Math.abs(h)];
    const id=slot.join(',');
    if(!sheets.has(id))sheets.set(id,[bone.name,side,...slot]);
  }
}
const slots=[...sheets.values()];
if(!proof) {
  process.stdout.write('[\n  '+slots.map(s=>JSON.stringify(s)).join(',\n  ')+'\n]\n');
} else {
  require('node:assert/strict').deepEqual(slots,require('../../Packs/ars_creo/uv.json'));
  inspect();
}
async function inspect(){
  const check=require('node:assert/strict');
  const mask=async root=>sharp(root+'/ars_creo/textures/block/starbuncle_wheel.png')
    .ensureAlpha().extractChannel('alpha').raw().toBuffer();
  const stock=await mask(assets);
  for(const scale of [4,8]) {
    const art=await mask('out/ars_creo/png/'+scale*16+'/assets');
    for(const [bone,side,u,v,w,h] of slots) {
      if(w===22&&v===0)continue;
      for(let y=v*scale;y<(v+h)*scale;y++)for(let x=u*scale;x<(u+w)*scale;x++){
        const expected=stock[Math.floor(y/scale)*64+Math.floor(x/scale)];
        check.equal(art[y*scale*64+x],expected,[bone,side,u,v,x,y].join(' '));
      }
    }
  }
  const layers=[],size=210;
  for(const [i,output] of [assets,...[128,64].map(s=>'out/ars_creo/png/'+s+'/assets')].entries()) {
    for(const [j,angle] of [0,23,-23,0].entries()) {
      const copy=structuredClone(original),geo=copy['minecraft:geometry'][0];
      geo.bones.find(b=>b.name==='wheel').rotation[1]=angle;
      if(j===3)geo.bones=geo.bones.filter(b=>!/(wheel|axis|connectors)/.test(b.name));
      const definition=geometry(copy,'ars_creo:block/starbuncle_wheel');
      const input=await raster(assets,output,[{definition,y:j===2?180:0}],size);
      layers.push({input,left:j*size,top:i*size});
    }
  }
  const create={width:4*size,height:3*size,channels:4,background:'#24313a'};
  await sharp({create}).composite(layers).png().toFile(proof);
}
