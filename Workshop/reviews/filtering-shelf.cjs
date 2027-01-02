'use strict';
// Stage the mod JAR and the installed vanilla pack under stock, and the two extracted builds beside it.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {raster}=require('./model-check.cjs'),sharp=require('sharp');
const ns='apothic_enchanting',stage=process.argv[2],base=stage+'/stock/'+ns;
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const {multipart}=read(base+'/blockstates/filtering_shelf.json');
const key='/models/block/filtering_shelf/';
function selected(facing,mask) {
  const props={facing};
  for(let i=0;i<6;i++)props['slot_'+i+'_occupied']=String(Boolean(mask&(1<<i)));
  const matches=when=>when.AND?when.AND.every(matches):Object.entries(when).every(([k,v])=>props[k]===v);
  return multipart.filter(p=>matches(p.when)).map(p=>p.apply);
}
async function inspect() {
  const layers=[],size=142,masks=[0,1,21,42,63];
  for(const [row,variant] of ['stock','128','64'].entries()) {
    const root=stage+'/'+variant;
    for(const [yaw,direction] of ['north','east','south','west'].entries())for(let mask=0;mask<64;mask++) {
      const parts=selected(direction,mask);
      assert.equal(parts.length,7);
      const pose=[],coverage=new Uint8Array(256);
      for(const part of parts) {
        assert.equal(part.y||0,yaw*90);
        const name=part.model.split('/').pop();
        if(name==='base'||variant==='stock') {
          pose.push({model:part.model});
          continue;
        }
        const definition=read(root+'/'+ns+key+name+'.json');
        const {from,to,faces}=definition.elements[0],uv=faces.north.uv;
        assert.deepEqual(uv,[16-to[0],16-to[1],16-from[0],16-from[1]]);
        assert.equal(from[2],0);
        const index=uv[1]/8*3+[0,5,11].indexOf(uv[0]);
        const state=mask&(1<<index)?'occupied':'empty';
        assert.equal(definition.textures.texture,ns+':blocks/filtering_shelf/'+state);
        for(let y=uv[1];y<uv[3];y++)for(let x=uv[0];x<uv[2];x++)coverage[y*16+x]++;
        pose.push({definition});
      }
      if(variant!=='stock')assert(coverage.every(n=>n===1));
      if(yaw===0&&masks.includes(mask)) {
        const input=await raster(stage+'/stock',root,pose,size);
        layers.push({input,left:masks.indexOf(mask)*size,top:row*size});
      }
    }
  }
  const create={width:size*masks.length,height:size*3,channels:4,background:'#51334e'};
  await sharp({create}).composite(layers).png().toFile(process.argv[3]);
}
inspect();
