'use strict';
const tiers={stone:'77716b',copper:'c16542',iron:'aaa9a0',gold:'edc12a',
  diamond:'83e2e2',emerald:'35d797',netherite:'514750'};
function shell(k,name,face) {
  const {panel,repeat,spin,bolt,shade,gleam,disk}=k;
  const c=tiers[name],gem=['diamond','emerald'].includes(name),rock=['stone','netherite'].includes(name);
  const dark=shade(c,-42),metal=gem?'70654f':shade(c,-16);
  const quarter=body=>repeat(4,i=>spin(i*90,8,8,body));
  const rim=quarter(panel(0,0,16,2,gem?'86552d':c,0.28))+
    quarter(panel(0,0,2,2,metal,0.2)+bolt(1,1,gem?0.9:0.67,gem?c:shade(c,14)));
  const skin=rock?k.stone(c,name==='stone'?19:12,9):k.fill(c)+gleam(0,0,10,16,0.11);
  if(face==='side')return k.crop(skin+rim+(gem?quarter(panel(3.5,0.52,9,0.96,c,0.18)):''),
    [0,0,16,2],[0,14,16,2],[0,2,2,12],[14,2,2,12]);
  const inset=gem?panel(1.47,1.47,13.06,13.06,c,0.89)+gleam(2,2,8,11,0.19):
    rock?'':panel(2,2,12,12,shade(c,-9),0.44)+gleam(2,2,9,12,0.11);
  const cap=skin+rim+inset;
  if(face==='bottom')return cap+(name==='emerald'?k.pen('M6 11L10 6L6 5L7 8L11 10','d7fff3',0.48):'');
  return cap+disk(8,8,3.58,dark,8)+disk(8,8,3.09,shade(c,24),8)+disk(8,8,2.7,shade(c,-62),8)+
    disk(8,7.72,2.34,'29232c',8)+disk(8,8.55,1.51,dark,8);
}
module.exports=Object.keys(tiers).flatMap(name=>['top','bottom','side'].map(face=>({
  key:'block/'+name+'_'+face,alpha:face==='side'?'cutout':'opaque',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(shell(k,name,face));
  }
})));
