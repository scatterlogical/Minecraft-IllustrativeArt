'use strict';
// node Workshop/reviews/check_openings.cjs <extracted assets> <rendered assets> <sheet.png> <namespace> <blocks...>
const fs=require('node:fs');
const path=require('node:path');
const sharp=require('sharp');
const {raster}=require('./model-check.cjs');

function variants(source,namespace,block) {
  const {variants}=JSON.parse(fs.readFileSync(path.join(source,namespace,'blockstates',block+'.json'),'utf8'));
  function get(open,hinge,half,part) {
    const wanted={facing:'south',open:String(open),hinge,half,part};
    const filtered=Object.entries(variants).filter(([selector])=>selector.split(',').every(pair=>{
      const [key,value]=pair.split('=');
      return wanted[key]===value;
    }));
    if(filtered.length!==1)throw Error('Unexpected variant '+block+' '+JSON.stringify(wanted));
    const data=filtered[0][1];
    if(Array.isArray(data))throw Error('Weighted model '+block);
    return data;
  }
  const double=Object.keys(variants).some(key=>key.includes('half=upper')||key.includes('part=top'));
  const pairs=[];
  for(const open of [false,true]) {
    const lower=get(open,'left',double?'lower':'bottom','middle');
    const parts=[lower];
    if(double)parts.push({...get(open,'left','upper','top'),offset:[0,16,0]});
    pairs.push(parts.filter(piece=>piece.model!=='minecraft:block/air'));
  }
  return pairs;
}

async function preview(source,built,out,namespace,...blocks) {
  const size=256,layers=[];
  for(const [i,name]of blocks.entries()) {
    for(const [j,parts]of variants(source,namespace,name).entries()) {
      const input=await raster(source,built,parts,size);
      layers.push({input,left:(i%2*2+j)*size,top:Math.floor(i/2)*size});
    }
  }
  const create={width:4*size,height:Math.ceil(blocks.length/2)*size,channels:4,background:'#303e45'};
  await sharp({create}).composite(layers).png().toFile(out);
}
if(require.main===module)preview(...process.argv.slice(2));
module.exports={variants};
