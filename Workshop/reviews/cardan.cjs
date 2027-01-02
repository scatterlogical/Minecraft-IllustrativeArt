'use strict';
// Read CFR output of CardanConnectorRenderer. Only its six active arrays use this layout.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const sharp=require('sharp');
const {strip}=require('./pose-strip.cjs');
const [source,stage,out]=process.argv.slice(2);
const roots=['stock','128','64'].map(s=>stage+'/'+s);
const ns='sable_kardanwelle';
const model=ns+':block/cardan_connector';
const boxes={};
const planes=['north','east','south','west','up','down'];
const crops=[];
for(const line of fs.readFileSync(source,'utf8').split('\n')) {
  const name=line.match(/ModelBox\[\] (\w+)_BOXES =/);
  if(!name)continue;
  const elements=boxes[name[1]]=[];
  for(const part of line.split('CardanConnectorRenderer.box(').slice(1)) {
    const points=part.split(', new BoxUv')[0].split(', ').map(v=>8+parseFloat(v)*16);
    const samples=Array.from(part.matchAll(/\.uv\(([^)]+)\)/g),m=>m[1].split(', ').map(parseFloat));
    assert.equal(points.length,6);
    assert.equal(samples.length,6);
    const faces={};
    samples.forEach((uv,i)=>{
      assert.equal(uv.length,4);
      crops.push(uv);
      faces[planes[i]]={uv:uv.map(v=>v/4),texture:model};
    });
    elements.push({from:points.slice(0,3),to:points.slice(3),faces});
  }
  assert(elements.length);
}
async function inspect() {
  assert.equal(Object.keys(boxes).length,6);
  for(const root of roots) {
    const file=root+'/'+ns+'/textures/block/cardan_connector.png';
    const {data,info}=await sharp(file).extractChannel('alpha').raw().toBuffer({resolveWithObject:true});
    const scale=info.width/64;
    for(const [x,y,u,v] of crops) {
      for(let j=Math.min(y,v)*scale;j<Math.max(y,v)*scale;j++) {
        for(let i=Math.min(x,u)*scale;i<Math.max(x,u)*scale;i++) {
          assert.equal(data[j*info.width+i],255,[root,x,y,u,v,i,j].join(' '));
        }
      }
    }
  }
  console.log(crops.length,'faces');
  const part=(key,dy=0,y=0)=>({definition:{elements:boxes[key]},offset:[0,dy,0],y});
  const joint=y=>[part('CREATE_JOINT',0,y),part('CENTER_JOINT',0,y)];
  const assembly=[...joint(0),part('INNER_SHAFT',8),part('SLEEVE_START_COLLAR',16),
    part('OUTER_SLEEVE',18),part('SLEEVE_END_COLLAR',34)];
  const item=ns+':item/cardan_connector';
  const read=root=>JSON.parse(fs.readFileSync(root+'/'+ns+'/models/item/cardan_connector.json'));
  const expected=read(roots[0]);
  for(const element of expected.elements) {
    const box=boxes.CREATE_JOINT.find(b=>[...b.from,...b.to].join()===[...element.from,...element.to].join());
    for(const side of planes)element.faces[side].uv=box.faces[side].uv;
  }
  for(const root of roots.slice(1))assert.deepEqual(read(root),expected);
  await strip(roots,[[part('CREATE_JOINT')],joint(0),joint(42),assembly,
    [{model:item}],[{definition:expected}]],
    out+'.png',207);
}
inspect();
