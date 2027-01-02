'use strict';
function pedestal(k) {
  const {r,panel,repeat,bolt,disk,gleam,star}=k;
  const gold='f4d372',violet='563659',base='30263f';
  const shelf=(x,y,w,h,c)=>r(x,y,w,h,base)+panel(x,y,w,h,c,0.4);
  const body=r(0,0,32,32,gold)+shelf(0,0,12,12,violet)+panel(0.94,0.94,10.12,10.12,gold)+
    panel(1.74,1.74,8.52,8.52,'874777')+disk(6,6,3.54,'563458',8)+star(6,6,2.87,'ffd66d')+
    shelf(0,12,12,12,base)+repeat(4,i=>shelf(12+i%2*10,Math.floor(i/2)*10,10,10,'382d49'))+
    shelf(22,11,10,3,'493253')+shelf(22,14,10,3,'523958')+
    shelf(12,22,9,6,'764971')+gleam(13,22.6,5,4.8,0.14)+
    repeat(3,i=>shelf(0,24+i*2,12,2,'47304e'))+shelf(12,28,12,2,'47304e')+
    repeat(3,i=>bolt(2+i*4,25,0.61,gold))+repeat(3,i=>shelf(28,17+i*2,2,2,'fed783')+
      shelf(30,17+i*2,2,2,'e2b257'));
  return k.atlas(k.crop(body,...require('./mask.json'))+r(29,21,1,1,'e2b257',216/255),32);
}
function jar(k,kind) {
  const {panel,repeat,spin,p,disk,bolt,gleam}=k;
  const violet=kind==='core'?'aa73dc':'8838a3',gold=kind==='core'?'f4dc88':'edba51';
  const quarter=s=>repeat(4,i=>spin(i*90,8,8,s));
  const enamel=k.fill('a5622c')+panel(0,0,16,16,gold,0.55)+gleam(1,0.6,9,14.7,0.145);
  const inlay=quarter(p([[6.67,0],[9.33,0],[9.33,3.82],[11.4,5.73],[10.49,8],[5.5,8],
    [4.6,5.73],[6.67,3.82]],violet)+p([[6.67,0],[7.1,0],[7.1,4],[5.26,5.93],[4.6,5.73],[6.67,3.82]],
    k.shade(violet,-24)));
  if(kind==='core')return enamel+inlay+quarter(disk(3,3,2.13,violet,6)+bolt(3,3,1.44,'9354c7'))+
    disk(8,8,2.56,'9253bd',8)+disk(8,8,1.86,gold,8)+bolt(8,8,1.22,violet);
  const petals=quarter(p([[2,1.24],[5,1.24],[7.51,5.9],[5.35,7.25],[1.31,5.2],[1.31,2.03]],violet)+
    p([[2,1.24],[5,1.24],[5.89,3.2],[2.12,3.01],[1.31,5.2],[1.31,2.03]],'ad54bc')+
    bolt(3,3,0.9,'cf72cc'));
  const body=enamel+petals;
  return kind==='frame'?body+bolt(8,8,2.23,gold):body+inlay+disk(8,8,4.71,'58255f',10)+
    disk(8,8,4.19,gold,10)+disk(8,8,3.14,violet,8)+disk(8,8,2.32,'4c225a',8)+bolt(8,8,1.61,gold);
}
module.exports=[{key:'block/arcane_plinth',alpha:'cutout',composition:true,draw(ctx) {
  return pedestal(ctx.use('seasonal')(ctx));
}}];
for(const kind of ['frame','valve','core']) {
  const key='block/source_jar_'+kind;
  module.exports.push({key,alpha:'opaque',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx),art=k.atlas(jar(k,kind));
    if(kind==='valve')art.models={source_jar_valve:{parent:'minecraft:block/cube_all',textures:{all:'sauce:'+key}}};
    return art;
  }});
}
for(const flow of [false,true])module.exports.push({
  key:'block/source_'+(flow?'flow':'still'),alpha:'opaque',composition:true,draw({sheet,use}) {
    const sequence=Array.from({length:38},(_,i)=>Math.min(i,38-i));
    const rows=Array.from({length:flow?16:20},(_,i)=>{
      const cell=use('fluid')({color:'ebebeb',glow:'ffffff',depth:23,bubbles:0,bands:4,bend:0.72,
        phase:i/(flow?16:38),flow,seed:51});
      return flow?[[cell,cell],[cell,cell]]:[[cell]];
    });
    return {...sheet(rows.flat()),mcmeta:{animation:flow?{frametime:4}:{frametime:2,frames:sequence}}};
  }
});
