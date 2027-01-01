'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const sharp=require('sharp');
const {raster}=require('./model-check.cjs');

async function inspect(stock,output,proof) {
  const file=stock+'/mininggadgets/blockstates/modificationtable.json';
  const states=Object.values(JSON.parse(fs.readFileSync(file)).variants);
  assert.deepEqual(states.map(row=>row.y||0).sort((a,b)=>a-b),[0,90,180,270]);
  const size=210,layers=[];
  let exposed=0;
  for(const [i,state] of states.entries())for(const x of [0,180])for(const [j,root] of [stock,output].entries()) {
    const input=await raster(stock,root,[{...state,x,missing:'qa:missing'}],size);
    const pixels=await sharp(input).ensureAlpha().raw().toBuffer();
    for(let p=0;p<pixels.length;p+=4) {
      if(pixels[p]===255&&pixels[p+1]===0&&pixels[p+2]===255)exposed++;
    }
    layers.push({input,left:size*i,top:size*(j+x/90)});
  }
  const create={width:size*4,height:size*4,channels:4,background:'#293338'};
  await sharp({create}).composite(layers).png().toFile(proof);
  assert.equal(exposed,0,'Exposed #missing pixels');
}
inspect(...process.argv.slice(2));
