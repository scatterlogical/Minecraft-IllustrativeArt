'use strict';
const {model}=require('./inspect-cubes.cjs');
const {strip}=require('./pose-strip.cjs');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const [stage,out]=process.argv.slice(2);
const roots=['stock','128','64'].map(v=>stage+'/'+v);
const folder=roots[0]+'/luminax/models/block/';
const names=fs.readdirSync(folder).filter(f=>f.startsWith('blue_luminax_')).map(f=>f.slice(0,-5));
assert.equal(names.length,15);
const poses=[];
for(const {key} of require('../../Packs/luminax/block-recipes.cjs')) {
  const dye=key.split('/')[1].split('_luminax')[0];
  for(const name of names) {
    const variant=name.replace('blue_',dye+'_');
    const data=model(roots[0],'luminax',variant);
    assert.deepEqual(data,model(roots[0],'luminax','dim_'+variant));
    assert.equal(data.textures.texture,'luminax:'+key);
    for(const elem of data.elements) {
      assert.equal(elem.shade,false);
      assert.equal(elem.neoforge_data.block_light,15);
      assert.equal(elem.neoforge_data.sky_light,15);
    }
    if(dye==='blue')poses.push([{definition:data}]);
  }
}
strip(roots,poses,out,98);
