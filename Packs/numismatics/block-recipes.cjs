'use strict';
const entries=[];
const brass=['513326','ca954a','ec5878'],creative=['1d152a','995397','9bd862'];
const iron=['47444a','777578','ea5572'],andesite=['835c38','858788','979394'];
const dark='292128';
function add(name,draw,cut=false){
  entries.push({key:'block/'+name,composition:true,alpha:cut?'cutout':'opaque',draw(ctx){
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(draw(k));
  }});
}
function casework(k,material,w=16,h=16){
  const [field,trim]=material;
  let face=k.panel(0,0,w,h,field,.47,-25);
  if(material===brass||material===andesite){
    face=k.place(0,0,w,h,k.tile('timber',{color:field,boards:h<10?2:4,depth:16,angle:material===brass?0:90}));
  }
  if(material===creative)face+=k.repeat(Math.ceil(h/3),i=>k.repeat(Math.ceil(w/3),j=>
    k.disk(1.5+3*j,1.5+3*i,1.45,(i+j)%2?'382342':'291836',4)));
  const edges=k.repeat(2,i=>k.spin(i*180,w/2,h/2,k.panel(0,0,w,1.72,trim,.3)+k.panel(0,0,1.72,h,trim,.3)));
  const pins=k.repeat(4,i=>k.bauble(i%2?w-1.04:1.04,i>1?h-1.04:1.04,.62,k.shade(trim,-14)));
  return k.r(0,0,w,h,dark)+k.crop(face,[0,0,w,h])+edges+pins;
}
function display(k,m,bank,wide){
  const ink=k.shade(m[2],-85),key=m[2],digits=bank?1:wide?2:3;
  let b=casework(k,m)+k.panel(2,2,12,wide?12:9,dark,.54)+k.panel(2.6,2.6,10.8,wide?10.8:7.8,key,.47);
  const h=wide?2.35:1.45;
  for(let i=0;i<(wide?3:2);i++){
    const y=4.31+i*(wide?3:2.84);
    b+=k.panel(3.68,y,bank?6.42:4.5,h,ink,.18,-20);
    for(let j=1;j<digits;j++)b+=k.disk(8.35+j*1.7,y+h*.45,.66,ink,6);
  }
  if(bank)b+=k.repeat(3,i=>k.panel(11.78,4.35+i*1.83,1.95,1.24,brass[1],.24));
  if(!wide)b+=k.panel(2.31,11.3,11.38,2.41,dark,.32)+k.repeat(2,i=>k.bauble(4+8*i,12.5,1,m[1]));
  return b+k.gleam(2.8,2.8,5,wide?10.4:7.42,.19);
}
for(const [name,m] of [['bank_terminal',iron],['smart_register',brass],['creative_register',creative]]){
  const bank=m===iron,base=(bank?'bank_terminal/':'shop/register/')+name+'_';
  add(base+(bank?'front':'face'),k=>display(k,m,bank,false));
  add(base+'back',k=>casework(k,m)+k.panel(2,2,12,4,m[0],.49,-27)+
    (bank?k.repeat(4,i=>k.panel(3+i*2.64,3,2.1,1.8,'57555a',.31)):''));
  add(base+'side',k=>k.crop(casework(k,m),[0,0,8,16],[8,8,8,8]),true);
  add(base+'reading_comb',k=>k.move(0,8,casework(k,m,16,8)+k.panel(2,0,12,2.7,dark,.33)+
    k.repeat(12,i=>k.panel(2.12+i,0,.78,2.13,bank?'d8d6d1':m===creative?'b1fbc5':'cfbfb1',.15))),true);
  add(base+'drum',k=>k.r(0,0,14,7,dark)+k.panel(0,0,14,7,m[1],.53)+
    k.r(1.13,0,11.74,7,m[2])+k.r(1.13,5.3,11.74,1.7,k.shade(m[2],-28))+
    k.repeat(5,i=>k.panel(1.33+i*2.32,0,1.96,7,m[2],.22)+k.r(1.53+i*2.32,3,1.56,.47,k.shade(m[2],-57)))+
    k.r(1.13,1.35,11.74,1,'fff8e2',.36),true);
  add(base+'drum_endcap',k=>k.r(0,0,7,7,dark)+k.disk(3.5,3.5,3.5,m[1],10,28,.62)+
    k.bauble(3.5,3.5,2.05,m[2]),true);
}
add('bank_terminal/industrial_iron_block',k=>casework(k,iron));
add('bank_terminal/industrial_iron_block_top',k=>casework(k,iron)+k.repeat(4,i=>k.panel(2.53+3*i,2,2,12,'565358',.36)));
add('bank_terminal/industrial_iron_short',k=>casework(k,iron,16,8),true);
for(const [name,m] of [['andesite',andesite],['brass',brass]]){
  const base='depositor/'+name+'_depositor_';
  add(base+'select',k=>casework(k,m)+k.disk(8,8,3.25,dark,8)+k.bauble(8,8,2.41,m[2]));
  for(const locked of [false,true])add(base+(locked?'slot_locked':'slot'),k=>casework(k,m)+
    k.panel(5.6,2.55,4.8,10.9,m[1],.59)+k.panel(6.68,3.4,2.64,9.2,'211a1b',.29,-23)+
    (locked?k.panel(6.69,3.42,2.62,9.16,k.shade(m[1],25),.28)+k.disk(8,7.5,.73,dark,8)+
      k.r(7.7,7.5,.6,1.67,dark):''));
}
for(const [name,m] of [['brass',brass],['creative',creative]]){
  for(const folder of ['vendor','register']){
    add('shop/'+folder+'/'+name+'_casing_short',k=>k.move(0,8,casework(k,m,16,8)),true);
  }
  const base='shop/vendor/'+(m===brass?'':'creative_')+'display_case_';
  add(base+'front',k=>k.move(0,8,casework(k,m,16,8)+k.disk(8,4,2.72,dark,8)+k.bauble(8,4,2.17,m[2])),true);
  add(base+'plate',k=>casework(k,m)+k.panel(1.66,1.66,12.68,12.68,'554f56',.57)+
    k.disk(8,8,4.83,'6c696e',10,-26,.63)+k.disk(8,8,3.71,'49444b',10));
}
add('shop/vendor/creative_casing',k=>casework(k,creative));
add('shop/vendor/framed_glass_small',k=>k.pen(k.box(.58,.58,12.84,12.84),'76afbb',1.13)+
  k.pen(k.box(.45,.45,13.1,13.1),'c5eff4',.38)+k.gleam(1.63,1.54,3,2.35,.85)+k.gleam(3.82,2.2,1.7,1.6,.77),true);
add('shop/salepoint/brass_casing_xshort',k=>k.move(0,10,casework(k,brass,16,6)),true);
add('shop/salepoint/salepoint_face',k=>display(k,brass,false,true));
module.exports=entries;
