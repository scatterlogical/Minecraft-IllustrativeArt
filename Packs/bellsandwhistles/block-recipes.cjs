'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    return ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
  }
}));
const trim={andesite:'90938b',brass:'d99c51',copper:'bf684b',asurine:'375377',calcite:'dddada',
  crimsite:'893b45',deepslate:'534c53',diorite:'c2bdba',dripstone:'987568',granite:'ad745b',
  limestone:'d7c9af',ochrum:'d4a04f',scorchia:'423c3e',scoria:'51443c',tuff:'767769',veridium:'398874'};
function paint(name,k){
  const {iron,ink,fill,r,panel,bauble,pen,repeat,shade}=k;
  const green='515e36',steel='383939';
  const c=Object.entries(trim).find(([id])=>name.includes(id))?.[1];
  if(name.includes('cowcatcher')){
    const body=c||'514b50';
    return (name.includes('polished')?k.stone(body):fill(body))+repeat(4,j=>{
      const y=[0,1.5,3,8][j];
      return panel(0,y,16,.45,shade(body,24),.12)+r(0,y+.45,16,.18,shade(body,-43))+
        repeat(5,l=>bauble(1.06+l*3.1,y+1,.31,shade(body,-24)));
    })+panel(0,5.58,16,2.19,shade(body,-13),.31);
  }
  if(name==='headlight')return fill(steel)+k.port(4,4,4,iron,'ffcb76')+k.grate(8,0,8,8,3,steel);
  if(name.includes('metal_rails')){
    if(!c)throw Error(name);
    if(name.includes('steps_'))return fill(c)+repeat(2,j=>k.spin(j?45:-45,8,8,
      repeat(14,t=>panel(-4,t*1.9-4,24,.46,shade(c,j?29:-36),.12))));
    return fill(c)+repeat(4,j=>panel(j*4,0,2,16,c,.3)+r(j*4+2,0,.44,16,shade(c,27)))+
      repeat(3,j=>panel(0,2+j*6,16,1.42,shade(c,-16),.3));
  }
  if(name.includes('ornate'))return fill('918579')+repeat(4,j=>k.spin(90*j,8,8,
    panel(0,0,16,1.8,iron)+bauble(1,1,.72,ink)+pen('M1 1L8 8','dac8ab',.56)));
  if(name==='train_platform')return k.stone('aba29c')+panel(0,8,16,1,'695f5a')+
    repeat(2,j=>panel(j*8,9,.43,7,'695f5a'));
  if(name.includes('door_side')||name.includes('panel_side'))return fill(steel)+
    repeat(4,j=>panel(0,4*j,16,3.92,green,.31));
  if(name.includes('door')||name.includes('window')){
    const fold=name.includes('folding'),all=name.endsWith('_all');
    const face=fill(steel)+panel(.63,.23,14.74,15.54,green,.54)+
      (name.endsWith('bottom')||name.includes('trapdoor')?panel(2,2,12,12,green,.61,-22):
        repeat(fold?2:1,j=>pen(k.box(1.6+j*8,1.36,fold?4.8:12.8,13.28),'aac4c6',1.08)));
    if(name.endsWith('_top')){
      const sill=fold?2:5;
      return fill(steel)+panel(.4,.3,15.2,15.7,green,.42)+repeat(fold?2:1,j=>{
        const x=fold?2+j*8:5;
        return panel(x,sill,fold?4:6,fold?11:11,'94bcc4',.36)+k.gleam(x+.8,sill+1.1,2,2,.9);
      });
    }
    if(all)return fill(steel)+k.place(0,0,8,8,face)+panel(.4,8,7.2,8,green,.32)+
      repeat(4,j=>panel(8,1+j*3,8,1.55,steel));
    return face;
  }
  if(name.includes('corrugated'))return fill(steel)+repeat(4,j=>panel(0,j*4,16,3.83,
    name.endsWith('old')?shade(green,-9):green,.62));
  if(name==='metro/metro')return fill(green)+k.rim('43502d',.88)+k.screws('7d825a');
  throw Error(name);
}
