'use strict';
module.exports=function sheet(rows) {
  const height=rows.length,width=rows[0].length;
  if(!width||rows.some(row=>row.length!==width)) throw Error('Non-rectangular sheet');
  const body=rows.map((row,y)=>row.map((cell,x)=>{
    const prefix='tile'+x+'_'+y+'_';
    const scoped=cell.replace(/id="([^"]+)"/g,'id="'+prefix+'$1"')
      .replace(/url\(#([^)]+)\)/g,'url(#'+prefix+'$1)');
    // Inkscape shell rendering ignores overflow on some nested SVG viewports.
    // One local clip keeps off-canvas strokes and wrapped shapes out of adjacent cells.
    const id=prefix+'viewport';
    const bounds='<defs><clipPath id="'+id+'"><rect width="128" height="128"/></clipPath></defs>';
    const layer='<g clip-path="url(#'+id+')">'+scoped+'</g>';
    return '<g transform="translate('+128*x+' '+128*y+')">'+bounds+layer+'</g>';
  }).join('')).join('');
  return {body,w:128*width,h:128*height};
};
