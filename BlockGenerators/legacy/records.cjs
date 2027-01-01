'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {fittings}=require('./components.cjs');
const islands=require('./islands.cjs');
const workshop=path.resolve(__dirname,'../../Workshop');

function gearParts(namespace,kit) {
  const art=require('../../Workshop/gear/terrain.cjs')(kit);
  if(namespace==='silentgear') Object.assign(art,require('../../Workshop/gear/machines.cjs')(kit));
  const prefix=namespace+'/textures/';
  return Object.fromEntries(Object.entries(art)
    .filter(([file])=>file.startsWith(prefix)).map(([file,value])=>[file.slice(prefix.length),value]));
}

module.exports=folder=>{
  const ns=path.basename(folder);
  const contracts=require(path.join(folder,'block-contracts.json'));
  const uvFile=path.join(folder,'block-uv.json');
  const uv=fs.existsSync(uvFile)?require(uvFile):{faces:{}};
  const alignment=path.join(folder,'alignment.json');
  const masks=fs.existsSync(alignment)?require(alignment):{};
  const gear=ns==='silentgear'||ns==='sgearmetalworks';
  const kit=fittings(require(path.join(gear?workshop+'/gear':folder,'base.cjs')));
  const drawings=gear?gearParts(ns,kit):require(path.join(folder,ns+'.cjs'))(kit,Object.keys(contracts));
  return Object.entries(contracts).map(([key,alpha])=>{
    const art=masks[key]?islands(masks[key]):drawings[key];
    if(!art||art.skip) throw Error('Missing shared UV drawing '+ns+':'+key);
    const checks={key,alpha};
    const animation=art.mcmeta?.animation;
    if(animation) {
      checks.animation=JSON.parse(JSON.stringify(animation));
      checks.frameCount=art.h/art.w;
    }
    if(art.mcmeta?.fusion) {
      const style=art.mcmeta.fusion.layout;
      checks.layout=style[0].toUpperCase()+style.slice(1);
      checks.alpha='sheet';
    }
    return {...checks,draw({use}){
      use('legacy/components');
      if(masks[key]) use('legacy/islands');
      if(uv.faces[key]) {
        const [id,color]=uv.faces[key];
        return use('legacy/project')(art,uv.masks[id],color);
      }
      return art;
    }};
  });
};
