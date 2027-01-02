'use strict';
function glass(k,color) {
  const pane=k.tile('glass',{color,opacity:1,shine:0.104,glazing:'stained'});
  const rim=k.repeat(4,i=>k.spin(90*i,8,8,k.r(0,0,16,1,k.shade(color,i<2?24:-25))+
    k.r(1,0.22,14,0.24,k.shade(color,i<2?43:-10))));
  return '<g opacity="'+191/255+'">'+pane+'</g>'+rim;
}
module.exports=['block/chorus_glass','block/menril_glass','part/terminal_back','part/terminal_storage',
  'part/terminal_crafting_job'].map(key=>({
  key,alpha:key.endsWith('glass')?'translucent':'cutout',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    if(key.endsWith('glass'))return k.atlas(glass(k,key.includes('chorus')?'985a97':'4983a0'));
    return k.atlas(ctx.use('menril-console')(k,key.slice('part/terminal_'.length)));
  }
}));
