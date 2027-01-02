'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {strip}=require('./pose-strip.cjs');
const {model}=require('./inspect-cubes.cjs');
const [root,file]=process.argv.slice(2);
const poses=[],screens=[];
for(const prefix of ['','tough_','tunnelled_']){
  const name=prefix+'fancy_cable';
  const {multipart}=JSON.parse(fs.readFileSync(root+'/sfm/blockstates/'+name+'.json'));
  const directions=['north','south','west','east','up','down'];
  const signatures=new Set();
  for(let bits=0;bits<64;bits++){
    const active=directions.filter((d,i)=>bits&(1<<i));
    const parts=multipart.filter(p=>!p.when||active.some(d=>p.when[d]==='true')).map(p=>p.apply);
    assert.equal(parts.length,active.length+1);
    signatures.add(JSON.stringify(parts));
    if([0,3,9,63].includes(bits))poses.push(parts);
  }
  assert.equal(signatures.size,64);
  if(prefix!=='tough_'){
    const definition=model(root,'sfm',prefix+'manager');
    for(let step=0;step<4;step++)screens.push([{definition,step}]);
  }
}
const roots=[root,...[128,64].map(size=>'out/sfm/png/'+size+'/assets')];
strip(roots,poses,file+'-connections.png',119);
strip(roots,screens,file+'-code.png',148);
