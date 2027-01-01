'use strict';
// Only the transparent openings from a model sheet. The caller supplies all colour and detail.
module.exports=function openings(key,body) {
  const areas=require('./openings.json')[key];
  if(!areas)throw Error('Missing aperture mask: '+key);
  const shape=areas.map(([x,y,w,h])=>'M'+8*x+' '+8*y+'h'+8*w+'v'+8*h+'h-'+8*w+'Z').join('');
  return '<defs><clipPath id="cutout"><path d="'+shape+'"/></clipPath></defs><g clip-path="url(#cutout)">'+
    body+'</g>';
};
