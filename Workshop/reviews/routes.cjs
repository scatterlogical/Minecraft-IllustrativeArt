'use strict';
// A drawing dependency audit. This cannot tell us whether an artist drew the right object.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {recipes}=require('../blocks/recipes.cjs');
const root=path.resolve(__dirname,'../..');
const packs=path.join(root,'Packs');
const census=require('./route-baseline.json');

function rejected(file) {
  return /^(Workshop\/(blocks\/production|fittings|finishes)|BlockGenerators\/production\/finish)\.cjs$/.test(file)||
    /^Packs\/[^/]+\/(art\.cjs|block-layouts\.json)$/.test(file);
}

function audit(ns) {
  const [count,signature,required]=census[ns];
  const file=path.join(packs,ns,'block-recipes.cjs');
  const bad=new Set();
  const visited=new Set();
  function inspect(mod) {
    if(!mod||visited.has(mod))return;
    visited.add(mod);
    const name=path.relative(root,mod.filename).split(path.sep).join('/');
    if(rejected(name))bad.add(name);
    mod.children.forEach(inspect);
  }
  const definitions=require(file);
  const keys=definitions.map(entry=>entry.key).sort();
  const actual=createHash('sha256').update(keys.join('\n')).digest('hex');
  assert.equal(keys.length,count,ns+' changed block count');
  assert.equal(actual,signature,ns+' changed block keys');
  inspect(require.cache[file]);
  if(!bad.size||required) {
    const records=recipes(ns,undefined,'plan');
    for(const {trace} of records.values())for(const source of trace.sources)if(rejected(source))bad.add(source);
    visited.clear();
    inspect(require.cache[file]);
  }
  if(required&&bad.size)throw Error(ns+' reintroduced '+[...bad].join(', '));
  return {ns,count,dependencies:[...bad].sort()};
}

function run(names) {
  if(!names.length) {
    names=fs.readdirSync(packs).filter(ns=>fs.existsSync(path.join(packs,ns,'block-recipes.cjs'))).sort();
    assert.deepEqual(names,Object.keys(census).sort(),'Update scope explicitly if a pack changed');
  }
  const rows=names.map(audit);
  const counts={};
  for(const row of rows) {
    const name=row.dependencies.length?'flagged':'noFlag';
    const group=counts[name]??={namespaces:0,paths:0};
    group.namespaces++;
    group.paths+=row.count;
  }
  return {counts,rows};
}

if(require.main===module)console.log(JSON.stringify(run(process.argv.slice(2)),null,2));
module.exports={run,rejected};
