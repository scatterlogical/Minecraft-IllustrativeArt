'use strict';
// Resolve the fitting library at draw time, so the recipe trace follows its actual dependencies.
// A workshop may share expensive immutable parts between the faces of a single coherent set.
module.exports=function contracts(keys,kit,compose,projection) {
  let drawings;
  return Object.entries(keys).map(([key,alpha])=>({
    key,alpha,composition:true,
    draw(context) {
      const fittings=context.use('legacy/components').fittings;
      drawings??=compose(fittings(kit));
      const value=typeof drawings==='function'?drawings(key,context):drawings[key];
      if(!value||value.skip)throw Error('Missing composition '+key);
      const art=typeof value==='string'?{body:value,w:128,h:128}:value;
      if(art.body.includes('url(#legacySquare)')) {
        const square='<defs><clipPath id="legacySquare"><rect width="128" height="128"/></clipPath></defs>';
        art.body=square+art.body;
      }
      if(!projection||projection.faces[key]===undefined)return art;
      const mask=projection.masks[projection.faces[key]];
      return context.use('legacy/project')(art,mask);
    }
  }));
};
