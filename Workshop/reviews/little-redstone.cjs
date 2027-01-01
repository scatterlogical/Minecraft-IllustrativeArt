'use strict';
// node Workshop/reviews/little-redstone.cjs EXTRACTED_ASSETS OUTPUT PROOFS
// MicrochipBakedModel builds two coincident, unrotated full cubes. Only the wired sides receive a lamp.
const path=require('node:path');
const fs=require('node:fs');
const sharp=require('sharp');
const {raster}=require('./model-check.cjs');
const [assets,folder,proof]=process.argv.slice(2).map(a=>path.resolve(a));
const ns='little_big_redstone';
const read=id=>JSON.parse(fs.readFileSync(path.join(assets,ns,id+'.json'),'utf8'));
const directions=['up','north','west','down','south','east'];
const cases=[];
const colors=fs.readdirSync(path.join(assets,ns,'blockstates')).filter(k=>k.endsWith('_microchip.json'))
  .map(k=>k.slice(0,-15)).sort();

function chip(color,step,active,reverse=false) {
  const state=read('blockstates/'+color+'_microchip').variants[''];
  const {loader,textures}=read('models/'+state.model.split(':')[1]);
  if(loader!==ns+':microchip')throw Error('Unexpected custom loader');
  const layer=names=>{
    const faces=Object.fromEntries(Object.entries(names).map(([face,key])=>[face,{texture:textures[key]}]));
    return {from:[0,0,0],to:[16,16,16],faces};
  };
  const base=Object.fromEntries(directions.map(face=>[face,textures['base_'+face]?'base_'+face:'base']));
  const elements=[layer(base)];
  if(active)elements.push(layer(active));
  const part={model:state.model,definition:{elements},step,x:reverse?180:0,y:reverse?180:0};
  cases.push([part]);
}
const signal=(on)=>'signal_'+(on?'on':'off')+'_overlay';
for(const [i,color]of colors.entries())chip(color,i%2?9:20,{west:signal(false),north:signal(true)});
for(let step=0;step<24;step++)chip('red',step,null,step>=13);
for(let i=0;i<8;i++) {
  const wired=Object.fromEntries(directions.map((face,n)=>[face,signal(i&(1<<(n%3)))]));
  chip('blue',8,wired);
  chip('blue',16,wired,true);
}
if(cases.length!==56)throw Error('Unexpected number of variants');
async function inspect() {
  fs.mkdirSync(proof,{recursive:true});
  const side=190;
  const sets=[assets,...[128,64].map(n=>path.join(folder,'png',String(n),'assets'))];
  for(let start=0;start<cases.length;start+=16) {
    const group=cases.slice(start,start+16);
    const layers=[];
    for(const [i,parts]of group.entries()) {
      for(const [j,tree]of sets.entries()) {
        const input=await raster(assets,tree,parts,side);
        layers.push({input,left:side*(3*(i%4)+j),top:side*Math.floor(i/4)});
      }
    }
    const create={width:12*side,height:Math.ceil(group.length/4)*side,channels:4,background:'#353944'};
    await sharp({create}).composite(layers).png().toFile(path.join(proof,'chip-'+start+'.png'));
  }
  console.log(cases.length,'three-way chip comparisons');
}
inspect().catch(error=>{console.error(error);process.exitCode=1;});
