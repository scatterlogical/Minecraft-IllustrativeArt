'use strict';
function casing(k,brass) {
  const {panel,bolt,r,repeat}=k;
  const metal=brass?'dda34e':'94978b',liner=brass?'633921':'855535';
  const bearing=extended=>{
    const mask=r(1,0,4,6,metal)+r(0,1,6,4,metal);
    const housing=mask+panel(0.14,1,5.72,4,metal,0.38)+panel(1,0.12,4,5.76,metal,0.39);
    const shaft=extended?r(5,1,6,4,metal)+panel(4.5,1,6.5,4,metal,0.38)+panel(3,2,8,2,liner,0.31):'';
    return housing+shaft+panel(0.97,0.97,4.06,4.06,liner,0.44,-28)+bolt(3,3,1.37,metal);
  };
  return bearing(false)+k.move(0,6,bearing(true));
}
function links(k) {
  const {r,panel,repeat,move}=k;
  // The three moving partials all sample U 9..10, including the narrow return edges.
  function rail(x) {
    return move(x,0,repeat(4,i=>move(0,4*i,panel(0,0,1,3.98,i%2?'6e6353':'968875',0.18)+
      r(0.19,1.59,0.62,0.79,'342b27')+r(0.27,1.65,0.38,0.42,'dbc899'))));
  }
  return k.fill('221e1a')+repeat(4,i=>panel(1,4*i,14,3.97,'3f3934',0.31))+
    rail(1)+rail(6)+rail(9)+rail(14);
}
module.exports=['andesite_chain_casing','brass_chain_casing','chain','chain_scroll','transmission_chain'].map(name=>({
  key:'block/'+name,composition:true,alpha:name.endsWith('casing')?'cutout':'opaque',
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    if(name.endsWith('casing'))return k.atlas(casing(k,name.startsWith('brass')));
    const tile=k.atlas(links(k));
    return name==='chain_scroll'?ctx.sheet([[tile.body],[tile.body]]):tile;
  }
}));
