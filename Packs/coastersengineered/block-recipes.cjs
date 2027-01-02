'use strict';
const scoop=[
  [0,0,14,14],[0,14,14,14],[0,28,6,12],[6,28,6,12],[12,28,1,5],[12,33,6,5],[13,28,1,5],
  [14,0,12,11],[14,11,12,11],[14,22,12,11],[18,33,6,5],[24,33,1,12],[25,33,1,12],[26,0,12,11],
  [26,11,8,12],[26,23,8,12],[26,35,1,11],[27,35,1,11],[28,35,1,11],[34,11,14,1],[34,12,14,1],
  [34,13,14,1],[34,14,14,1],[34,15,12,1],[34,16,12,1],[34,17,1,12],[34,29,1,12],[35,17,12,1],
  [35,18,12,1],[35,19,1,11],[35,30,8,1],[35,31,8,1],[35,32,6,1],[35,33,6,1],[35,34,6,1],
  [35,35,6,1],
];
const entries=[];
const add=(key,paint,alpha='opaque')=>entries.push({key:'block/'+key,composition:true,alpha,draw(ctx){
  const k=ctx.use('seasonal')(ctx);
  const body=paint(k);
  return typeof body==='string'?k.atlas(body):body;
}});
const copper='b96950',steel='515558',rim='23252d',light='a9a9a4';
for(const side of [false,true]) {
  const key='coaster_casing'+(side?'_side':'');
  const panel=(k,context)=>k.tile('connected',{surface:'plate',color:side?'3a4044':'41464a',trim:copper,
    width:16,depth:33,accent:'da9673',...context});
  add(key,k=>panel(k,{}));
  add(key+'_connected',k=>{
    const slots=k.use('create-omni').layouts();
    const clip='<defs><clipPath id="slot"><rect width="16" height="16"/></clipPath></defs>';
    return k.atlas(clip+[...slots].map(([i,c])=>k.move(i%8*16,(i>>3)*16,
      '<g clip-path="url(#slot)">'+panel(k,c)+'</g>')).join(''),128);
  },'mapped');
}
function shell(k) {
  return k.fill(rim)+k.panel(0,2,16,12,steel,.64)+k.repeat(2,i=>
    k.panel(0,14*i,16,2,copper,.39)+k.repeat(2,j=>k.bauble(1.1+j*13.8,1+14*i,.51,'e5a77e')));
}
for(const on of [false,true]) {
  const status=on?'fe402b':'651a20';
  add('coaster_observer'+(on?'_powered':''),k=>shell(k)+k.panel(.4,4,15.2,5,rim,.54)+
    k.panel(3,4.4,10,3.94,status,.7)+k.bauble(8,6.3,1.8,on?'ffa043':status,on)+
    k.repeat(4,i=>k.panel(3+i*2.74,10,1.84,1.87,'393e41',.33)));
  add('linear_motor_fin'+(on?'_powered':''),k=>{
    const band=k.r(0,0,14,4,rim)+k.panel(0,0,14,4,on?'ba2821':copper,.49)+
      k.repeat(5,i=>k.panel(.83+i*2.63,.26,1.39,3.49,on?'ff7935':'dd9b74',.33));
    return band+k.move(0,4,band)+k.r(0,8,14,1,steel)+k.r(14,0,2,4,steel);
  },'mapped');
}
for(let i=0;i<6;i++)add('linear_motor_controller'+(i?'_'+i:''),k=>
  shell(k)+k.panel(5.18,2,5.64,12,light,.63)+k.panel(6,3,4,10,rim,.44)+
  k.repeat(5,j=>k.panel(6.44,10.9-1.86*j,3.12,1.55,j<i?'f03723':'5c2021',.29))+
  k.repeat(2,j=>k.panel(1.3+j*10.92,4,2.8,8,'3d4044',.36)));
for(const name of ['coaster_observer','linear_motor_controller'])for(const top of [false,true])
  add(name+(top?'_top':'_bottom'),k=>k.fill(rim)+k.panel(0,0,16,16,copper,.72)+k.gleam(1,1,14,14,top?.16:.1)+
    k.repeat(4,i=>k.spin(i*90,8,8,k.bauble(2,2,.86,'ca795e')))+
    (!top&&name==='coaster_observer'?k.pen('M2 2H14V14H2Z','8c4b39',.42):'')+
    (top&&name==='coaster_observer'?k.panel(5,5,6,6,'8a4939',.76)+k.bauble(8,8,1.89,'be7255'):''));
add('coaster_observer_marker',k=>k.r(0,1,8,12,steel)+k.r(1,0,6,14,steel)+k.panel(1,1,6,12,rim,.59)+
  k.repeat(3,i=>k.panel(2,2+i*3.57,4,2.89,light,.4)),'mapped');
add('splashdown_scoop',k=>k.atlas(scoop.map(([x,y,w,h])=>k.move(x,y,
  k.r(0,0,w,h,rim)+k.panel(0,0,w,h,'55535a',Math.min(.58,w/4,h/4))+
  (w>=6&&h>=5?k.repeat(2,i=>k.bauble(1.4+i*(w-2.8),1.32,.74,light))+
    k.panel(1,2.63,w-2,h-3.52,'38373e',.34):''))).join(''),64),'mapped');
module.exports=entries;
