'use strict';
// Atlas transparency controls a single clipping path. It never provides paint or lighting.
function clip(body,[w,h,runs]) {
  let path='';
  for(let i=0;i<runs.length;i+=4) {
    const [x,y,width,height]=runs.slice(i,i+4);
    path+='M'+x+' '+y+'h'+width+'v'+height+'h-'+width+'Z';
  }
  const matrix='scale('+128/w+' '+128/h+')';
  return '<defs><clipPath id="model"><path transform="'+matrix+'" d="'+path+'"/></clipPath></defs>'+
    '<g clip-path="url(#model)">'+body+'</g>';
}
module.exports={clip};
