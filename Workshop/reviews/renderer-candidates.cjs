'use strict';
// Reconcile selected renderer families with the registered block recipes. No artwork is loaded.
// Use --paths for the full list. A candidate can be inactive, shared with an item, or already good.
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../..');
function read(file) {
  return JSON.parse(fs.readFileSync(path.join(root,file),'utf8'));
}
function optional(file) {
  return fs.existsSync(path.join(root,file))?read(file):{};
}
function family(key) {
  if(/^entity\/signs\/hanging\//.test(key))return 'hanging sign';
  if(/^entity\/signs\//.test(key))return 'sign';
  if(/^entity\/bed\//.test(key))return 'bed';
  if(/^entity\/chest\//.test(key))return 'chest';
  if(/^entity\/decorated_pot\//.test(key))return 'decorated pot';
  if(/^entity\/signal_(?:box|aspect|box_aspect)\//.test(key))return 'rail signal';
  if(/^entity\/bell_(?:chain|rope)$/.test(key))return 'bell attachment';
  if(/^entity\/(?:counter|oven|fridge|fridge_large)_door(?:_active)?$/.test(key))return 'door';
}
function scan() {
  const baseline=read('Workshop/reviews/route-baseline.json');
  const dedicated=new Set(read('Backlog/existing.json'));
  const waves=fs.readdirSync(path.join(root,'Backlog')).filter(s=>/^wave[0-9]+[a-z]?\.json$/.test(s)).sort();
  const seen=new Set();
  const rows=[];
  for(const file of waves) {
    for(const [ns,keys] of Object.entries(read('Backlog/'+file))) {
      if(!Object.hasOwn(baseline,ns)||dedicated.has(ns))continue;
      if(seen.has(ns)||new Set(keys).size!==keys.length)throw Error('Duplicate inventory '+ns);
      seen.add(ns);
      const candidates=keys.filter(family);
      if(!candidates.length)continue;
      const config=read('Packs/'+ns+'/pack.json');
      if(config.namespace!==ns)throw Error('Mismatched namespace '+ns);
      const placed=optional('Packs/'+ns+'/placed-textures.json');
      for(const key of candidates) {
        const status=Object.hasOwn(placed,key)?'registered':Object.hasOwn(config.native??{},key)?'native':
          Object.hasOwn(config.review??{},key)?'review':'unregistered';
        rows.push({ns,key,family:family(key),status,guarded:baseline[ns][2]});
      }
    }
  }
  for(const ns of Object.keys(baseline)) {
    if(!seen.has(ns)&&!dedicated.has(ns))throw Error('Absent inventory '+ns);
  }
  const summary={};
  for(const {ns,family,status,guarded} of rows) {
    const item=summary[ns]??={guarded};
    const column=status+' '+family;
    item[column]=(item[column]??0)+1;
  }
  return {manifests:seen.size,summary,rows};
}
if(require.main===module) {
  const {manifests,summary,rows}=scan();
  console.log(JSON.stringify(process.argv.includes('--paths')?{manifests,rows}:{manifests,summary},null,2));
}
module.exports={family,scan};
