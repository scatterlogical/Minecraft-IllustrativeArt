'use strict';
const strip=require('./pose-strip.cjs').strip;
const sharp=require('sharp');
const assert=require('node:assert/strict');
const [stage,output]=process.argv.slice(2);
const roots=['stock','128','64'].map(name=>stage+'/'+name);
const base='createtransmission:block/transmission_chain/';
async function review() {
  for(const root of roots.slice(1)) {
    const file=root+'/createtransmission/textures/block/chain';
    const tile=await sharp(file+'.png').ensureAlpha().raw().toBuffer();
    const roll=await sharp(file+'_scroll.png').ensureAlpha().raw().toBuffer();
    assert.deepEqual(roll,Buffer.concat([tile,tile]));
    const size=Math.sqrt(tile.length/4);
    assert.deepEqual(tile.subarray(0,size*2*size),tile.subarray(size*2*size));
  }
  for(const metal of ['andesite','brass']) {
    const poses=[];
    for(const mode of ['','connected','belt']) {
      for(const [side,z] of Object.entries(mode?{right:0,top:-90,left:-180,bottom:-270}:{right:0})) {
        const suffix=mode?'_'+mode:'';
        const casing=base+'encased/'+metal+'_encased_chain'+suffix+(mode?'_'+side:'');
        const shaft=base+'chain_shaft';
        const parts=[{model:casing},{model:base+'chain'+suffix,z},{model:shaft,y:180}];
        if(mode==='belt')parts.push({model:shaft,y:-90,z});
        poses.push(parts);
      }
    }
    await strip(roots,poses,output+'-'+metal+'.png',128);
  }
}
review();
