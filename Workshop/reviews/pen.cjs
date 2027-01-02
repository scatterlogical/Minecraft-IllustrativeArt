'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {strip}=require('./pose-strip.cjs');
const {resolve}=require('./model-check.cjs');
const [folder,file]=process.argv.slice(2);
const roots=['stock','128','64'].map(s=>folder+'/'+s);
const ns='redstonepen',base=roots[0]+'/'+ns;
const {variants}=JSON.parse(fs.readFileSync(base+'/blockstates/basic_gauge.json'));
const poses=Array.from({length:16},(_,i)=>{
  const definition=resolve(roots[0],variants['power='+i].model);
  assert.equal(definition.textures.disp,ns+':block/basic_gauge_p'+i);
  return [1,0].map(index=>({definition:{...definition,elements:[definition.elements[index]]},blend:true}));
});
const names=fs.readdirSync(base+'/models/block').filter(n=>!n.includes('gauge')&&n!=='none.json');
for(const name of names)poses.push([{model:ns+':block/'+name.slice(0,-5)}]);
for(const direction of 'udnsew'){
  const arms=[...'udnsew'].filter(d=>!['ud','ns','ew'].find(pair=>pair.includes(direction)).includes(d));
  for(const tip of ['m','c']){
    poses.push([...arms,tip].map(d=>{
      const definition=resolve(roots[0],ns+':item/'+direction+d);
      // Only omit the mod's empty coplanar overlay in this offline proof.
      const elements=definition.elements.filter(e=>Object.values(e.faces).some(f=>f.texture==='#r'));
      assert(elements.length);
      return {definition:{...definition,elements},tints:{0:tip==='m'?[135,10,8]:[250,30,15]}};
    }));
  }
}
for(let i=0;i<poses.length;i+=8)strip(roots,poses.slice(i,i+8),file+(i/8)+'.png',120);
