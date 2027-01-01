'use strict';
// node Workshop/reviews/legacy-raster.cjs <output-directory> <namespace> [...]
// Re-render the recipes with the exporter used by the nine individual pack builds.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const {spawnSync}=require('node:child_process');
const sharp=require('sharp');
const {recipes}=require('../blocks/recipes.cjs');
const check=require('./legacy-linkage.cjs');
const {checkPixels}=require('../blocks/verify.cjs');
const [destination,...names]=process.argv.slice(2);
assert(destination&&names.length);
const output=path.resolve(destination);
const packs=require('../../Backlog/existing.json');
assert(names.every(ns=>packs.includes(ns)));
fs.mkdirSync(output,{recursive:true});
const temporary=fs.mkdtempSync(path.join(output,'legacy-vectors-'));
const digest=data=>createHash('sha256').update(data).digest('hex');
async function review(ns) {
  const gear=ns==='silentgear'||ns==='sgearmetalworks';
  const kit=require((gear?'../gear':'../../Packs/'+ns)+'/base.cjs');
  const results={};
  const records=recipes(ns,undefined,'stream');
  const contract=require('../../Packs/'+ns+'/block-contracts.json');
  const checks=recipes(ns,undefined,'plan');
  assert.deepEqual([...records.keys()].sort(),Object.keys(contract).sort());
  let commands=[],jobs=[];
  async function flush() {
    const run=spawnSync('inkscape',['--shell'],{
      cwd:output,input:commands.join('\n')+'\nquit\n',stdio:['pipe','ignore','pipe']
    });
    assert.equal(run.status,0,run.stderr?.toString());
    for(const {key,size,file,width,height} of jobs) {
      const png=fs.readFileSync(file);
      const {info,data}=await sharp(png).ensureAlpha().raw().toBuffer({resolveWithObject:true});
      try {
        assert.equal(info.width,width);
        assert.equal(info.height,height);
        checkPixels({data,width,height},checks.get(key).trace.checks,size);
      } catch(error) {
        throw Error(ns+':'+key+' at '+size+'x '+error.message);
      }
      results[key][size]=[width,height,digest(png)];
    }
    for(const file of fs.readdirSync(temporary))fs.unlinkSync(path.join(temporary,file));
    commands=[];
    jobs=[];
  }
  for(const [key,record] of records) {
    const {body,w=128,h=w,scale=(w%2||h%2)?2:1}=record.art;
    const vector=kit.svg(body,w,h).replace('<svg ','<svg xmlns:xlink="http://www.w3.org/1999/xlink" ');
    const local=path.basename(temporary)+'/'+jobs.length+'.svg';
    fs.writeFileSync(path.join(output,local),vector);
    let command='file-open:'+local;
    results[key]={identity:checks.get(key).trace.digest};
    for(const size of [128,64]) {
      const name='png/'+size+'/assets/'+ns+'/textures/'+key+'.png';
      const file=path.join(output,name);
      const width=w*scale*size/128,height=h*scale*size/128;
      fs.mkdirSync(path.dirname(file),{recursive:true});
      fs.rmSync(file,{force:true});
      command+=';export-filename:'+name+';export-width:'+width+';export-do';
      jobs.push({key,size,file,width,height});
    }
    commands.push(command+';file-close');
    if(commands.length===32)await flush();
  }
  if(jobs.length)await flush();
  const index=JSON.stringify(results);
  fs.writeFileSync(path.join(output,ns+'-render.json'),index);
  await check(ns,output,results);
}
(async()=>{
  try {
    for(const ns of names)await review(ns);
  } finally {
    fs.rmSync(temporary,{recursive:true,force:true});
  }
})();
