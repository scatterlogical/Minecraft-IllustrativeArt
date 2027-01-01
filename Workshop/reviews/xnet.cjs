'use strict';
// node Workshop/reviews/xnet.cjs path/to/GenericCableBakedModel.java out/xnet/png image-prefix
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const sharp=require('sharp');
const [source,directory,output]=process.argv.slice(2);
const table=fs.readFileSync(source,'utf8').split('\n').filter(s=>s.includes('PATTERNS.put'));
const poses=table.map(row=>{
  const [,params,kind,rot]=row.match(/new CablePatterns.Pattern\((.*?)\).*SPRITE_(\w+), (\d)/);
  const active=params.split(', ').map(x=>x==='true');
  return {active,rot:Number(rot),key:'normal_'+(kind==='STRAIGHT'?'':kind.toLowerCase()+'_')+'netcable'};
});
assert.equal(new Set(poses.map(p=>p.active.join(','))).size,16);

async function check(width) {
  const parts=[];
  const root=path.join(directory,String(width),'assets/xnet/textures/block');
  for(let c=0;c<5;c++) {
    const cable=path.join(root,'cable'+c);
    const straight=await sharp(path.join(cable,'normal_netcable.png')).ensureAlpha().raw().toBuffer();
    const profile=Array.from({length:width},(_,i)=>straight.readUInt32BE(4*i*width));
    assert.deepEqual(profile,profile.toReversed());
    assert.notEqual(profile[0],profile[width/2]);
    for(const [col,{key,rot,active}]of poses.entries()) {
      const tile=sharp(path.join(cable,key+'.png')).rotate((4-rot)%4*90);
      const rgba=await tile.clone().ensureAlpha().raw().toBuffer();
      for(let i=0;i<width;i++) {
        const offsets=[i,i*width,i+(width-1)*width,i*width+width-1];
        for(const [j,p]of offsets.entries())assert.equal(rgba.readUInt32BE(p*4),profile[active[j]?i:0],
          [width,c,key,rot,j,i].join('/'));
      }
      const input=await tile.resize(64,64,{kernel:'nearest'}).png().toBuffer();
      parts.push({input,left:col*64,top:c*64});
    }
  }
  for(const [r,suffix]of ['','_error'].entries()) {
    const image=sharp(path.join(root,'machine_controller'+suffix+'.png'));
    const {height}=await image.metadata();
    assert.equal(height,width*8);
    for(let i=0;i<8;i++) {
      const frame=image.clone().extract({left:0,top:i*width,width,height:width});
      const pixels=await frame.clone().ensureAlpha().raw().toBuffer();
      for(let j=0;j<8;j++) {
        const p=4*(Math.floor(width*100/128)*width+Math.floor(width*(25+11*j)/128));
        assert.equal(Math.min(...pixels.subarray(p,p+3))>220,i===j);
      }
      parts.push({input:await frame.resize(128,128,{kernel:'nearest'}).png().toBuffer(),left:i*128,top:320+r*128});
    }
  }
  const create={width:1024,height:576,channels:4,background:'#181827'};
  await sharp({create}).composite(parts).png().toFile(output+'-'+width+'.png');
  console.log(width,poses.length*5,'rotations and both controller sweeps');
}
(async()=>{for(const size of [128,64])await check(size);})();
