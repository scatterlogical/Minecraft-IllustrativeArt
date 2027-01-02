'use strict';
const handles={
  oak:'d9d9d9',acacia:'656362',birch:'735437',cherry:'dfd9d0',crimson:'492333',dark_oak:'ebc72c',
  jungle:'815a37',mangrove:'b57562',spruce:'898788',pale_oak:'616268',warped:'265650',
  str_acacia:'dc8559',str_crimson:'da4745',str_jungle:'c59869',str_warped:'1bae95'
};
function pull(k,c) {
  const {r,shade,panel,p,repeat,move}=k;
  // Exposed face takes only the first unit. Thin sides sample its left edge.
  return repeat(2,i=>move(i,0,r(0,0,1,4,shade(c,-25))+panel(0,0,1,4,c,0.18,44)+
    p([[0.14,2.2],[0.76,1.25],[0.76,1.87],[0.14,2.64]],shade(c,36))+
    repeat(2,j=>r(0,0.34+3.13*j,1,0.19,shade(c,-49)))));
}
function panes(k) {
  const {move,repeat,r,gleam,panel}=k;
  return repeat(2,i=>move(i*6,0,r(0,0,5,12,'435963')+panel(0,0,5,12,'a6cbcf',0.41)+
    r(0.55,0.68,3.9,10.67,'3f3323')+r(0.55,0.68,3.9,1.17,'2b2520')+
    r(0.55,5.67,3.9,0.66,'79614a')+r(0.55,6.33,3.9,0.48,'251e1a')+
    gleam(0.58,1.05+i*2,3.8,4.86,0.22)+gleam(0.87,2.9+i*2,3.47,4.36,0.1)));
}
function slot(key,draw) {
  return {key:'block/'+key,alpha:'cutout',composition:true,draw(ctx){
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(draw(k));
  }};
}
module.exports=[...Object.entries(handles).map(([wood,c])=>slot(wood+'_handle',k=>pull(k,c))),
  slot('cabinet',panes),{key:'block/water_still',composition:true,alpha:'translucent',
    draw:ctx=>ctx.use('basin-water')(ctx)}];
