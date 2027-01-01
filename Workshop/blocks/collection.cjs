'use strict';
// Only playback and model boundaries are imported. Every material and drawing is supplied by the pack.
function deduplicate(body) {
  if(typeof body!=='string'||!body.includes('<clipPath'))return body;
  const masks=new Map();
  return body.replace(/<defs><clipPath id="([^"]+)">.*?<\/clipPath><\/defs>/g,(definition,id)=>{
    if(!masks.has(id)) {
      masks.set(id,definition);
      return definition;
    }
    if(masks.get(id)!==definition)throw Error('Conflicting clip paths '+id);
    return '';
  });
}

module.exports=function collection(references,design) {
  const entries=[];
  const seen=new Set();
  function face(name,alpha,render,checks={}) {
    const key='block/'+name;
    if(seen.has(key))throw Error('Repeated design '+key);
    seen.add(key);
    entries.push({key,composition:true,alpha,...checks,draw(context) {
      const timeline=references.motion?.[name];
      const frames=timeline?.count??1;
      const draw=i=>{
        const art=deduplicate(render(context,i,i/frames));
        if(!art)throw Error('Missing drawing for '+key);
        const mask=references.masks?.[name];
        if(!mask)return art;
        if(typeof art!=='string')throw Error('Expected one UV face '+key);
        const bounds=references.boundaries[mask-1];
        return context.use('composition/bounds').clip(art,bounds);
      };
      if(!timeline)return draw(0);
      const strip=context.sheet(Array.from({length:frames},(_,i)=>[draw(i)]));
      if(timeline.blankCells) {
        const indices=new Set(timeline.blankCells);
        for(const i of indices)if(!Number.isInteger(i)||i<0||i>=frames)throw Error('Bad blank frame '+key);
        if(indices.size!==timeline.blankCells.length)throw Error('Duplicate blank frame '+key);
        strip.blankCells=[...indices];
      }
      if(timeline.flow) {
        strip.body=context.use('core').group('scale(2)',strip.body);
        strip.w*=2;
        strip.h*=2;
      }
      return {...strip,mcmeta:{animation:timeline.animation}};
    }});
  }
  design(face);
  const absent=references.keys.filter(key=>!seen.has('block/'+key));
  if(absent.length||entries.length!==references.keys.length)throw Error('Unbound designs '+JSON.stringify(absent));
  return entries;
};
