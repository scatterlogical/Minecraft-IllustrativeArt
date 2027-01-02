'use strict';
const {strip}=require('./pose-strip.cjs');
const fs=require('node:fs');
const [dir,file]=process.argv.slice(2);
const roots=['stock','128','64'].map(k=>dir+'/'+k);
const names=['bank_terminal','smart_register','creative_register','salepoint','display_case','creative_display_case'];
const path=roots[0]+'/numismatics/models/block/';
const model=n=>JSON.parse(fs.readFileSync(path+n+'.json'));
for(const angle of [0,180,90,270]){
  const poses=names.map(n=>{
    const definition=model(n);
    if(n==='creative_register')definition.textures[3]='create:block/creative_casing';
    return [{definition,y:angle,missing:'qa:missing'}];
  });
  strip(roots,poses,file+angle+'.png',156);
}
const poses=['brass','andesite'].flatMap(material=>['','_locked'].map(state=>{
  const {textures}=model(material+'_depositor'+state);
  const faces={};
  for(const side of ['north','south','east','west','up','down']){
    faces[side]={texture:side==='north'?'#front':side==='up'?'#top':'#side',uv:[0,0,16,16]};
  }
  return [{definition:{textures,elements:[{from:[0,0,0],to:[16,16,16],faces}]}}];
}));
strip(roots,poses,file+'slots.png',152);
