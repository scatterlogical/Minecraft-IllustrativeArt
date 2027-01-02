'use strict';
const entries=[];
function add(name,draw,alpha='opaque'){
  entries.push({key:'block/'+name,composition:true,alpha,draw(ctx){
    const k=ctx.use('seasonal')(ctx),ink=draw(k);
    return typeof ink==='string'?k.atlas(ink):ink;
  }});
}
const dark='28262e',steel='86838a',violet='ae65db';
const boards=(k,color='947143')=>k.tile('timber',{boards:4,groove:2,grain:2,color,depth:15});
function body(k,hive){
  return hive?boards(k):k.fill('555458')+k.gleam(0,0,16,16,.036)+k.r(0,12.5,16,3.5,'49484c',.36);
}
const strip=(k,c)=>k.r(0,7,16,2,dark)+k.panel(0,7.4,16,1.2,c,.19);
function panel(k,hive,feature){
  const base=body(k,hive),trim=hive?'bf9159':steel;
  const seat=(x,y,w,h)=>k.panel(x,y,w,h,trim,.48)+k.panel(x+.56,y+.56,w-1.12,h-1.12,dark,.34,-22);
  if(feature==='side')return base;
  if(feature==='alveary')return base+k.repeat(2,j=>k.repeat(3,i=>
    k.disk(4+i*4,5+j*6,1.54,'5d3e23',6,-22,.36)+k.disk(4+i*4,5+j*6,1,'402b20',6)));
  if(feature==='feeder')return base+seat(5,5,6,6)+k.panel(6.2,6.3,3.6,3.4,'754d2a',.43,-24)+
    k.r(6.5,8.2,3,1.25,'cb7623')+k.r(6.7,8.15,2.6,.31,'ffd574');
  if(feature==='treater')return base+seat(1.7,5.3,12.6,5.4)+k.panel(2.6,8.6,10.8,1.22,'775331',.26);
  if(feature==='stacker')return base+seat(3.4,2,9.2,12)+k.repeat(4,i=>k.panel(4.55+i*2,3,.86,10,steel,.17))+
    k.repeat(5,i=>k.panel(4.3,3.55+i*2,7.4,.81,'969299',.16));
  if(feature==='dragon')return base+k.disk(8,8,4.18,'342230',9)+k.bauble(8,8,3.35,'77417d')+
    k.star(8,8,1.64,violet);
  if(feature==='core_face')return base+seat(hive?4.5:3.75,4,hive?7:8.5,8)+
    k.repeat(hive?1:4,i=>k.panel((hive?6:5.49)+(i%2)*3,(hive?7:5.92)+Math.floor(i/2)*2.58,
      hive?4:2.05,hive?2:1.58,'3aa8a2',.26))+k.gleam(5.6,5,4,5,.12);
  if(feature==='gearbox')return base+seat(2,2,12,12)+k.place(2.2,2.2,11.6,11.6,
    k.tile('mechanical',{teeth:10,color:'aba9af',trim:'645e62'}));
  if(feature==='heater')return base+seat(1.8,4,12.4,8)+k.repeat(6,i=>k.panel(3.12+i*1.75,5,1.14,6,steel,.25));
  if(feature==='overclocker')return base+strip(k,'af3928')+k.disk(8,8,3.68,dark,8)+
    k.bauble(8,8,2.78,'ed4321',true)+k.repeat(2,i=>k.bauble(3+10*i,8,.77,'ff6035',true));
  const input=feature.endsWith('import'),me=feature.startsWith('me_');
  const mark=me?violet:'c6c6cf';
  return base+strip(k,me?'60436e':'787682')+k.disk(8,8,3.7,dark,8)+
    (me?k.bauble(8,8,2.85,violet,true):k.disk(8,8,2.82,'58545d',8))+
    k.repeat(2,i=>k.spin(180*i,8,8,k.spin(input?180:0,4,8,k.pen('M5 6.25L3 8L5 9.75',mark,.96))));
}
for(const hive of [false,true]){
  const prefix=hive?'beehive_':'centrifuge_';
  const features=hive?['alveary','dragon','feeder','stacker','treater']:['gearbox','heater','import','me_import'];
  for(const id of [...features,'core_face','side','export','me_export','overclocker']){
    add(id.startsWith('me_')?'me_'+prefix+id.slice(3):prefix+id,k=>panel(k,hive,id));
  }
  add(prefix+'end',k=>hive?boards(k,'9d7d4e'):k.fill('535155')+k.panel(2,2,12,12,'5e5c60',.57,-14));
  add(prefix+'border',k=>{
    const rail=hive?'74522f':'39383f';
    const vertical=(x,y)=>k.r(x,y,1.2,8,rail)+k.r(x+.14,y,.28,8,k.shade(rail,25));
    const horizontal=(x,y)=>k.r(x,y,8,1.2,rail)+k.r(x,y+.14,8,.28,k.shade(rail,25));
    return vertical(0,0)+horizontal(0,0)+k.bauble(1,1,.95,hive?'988575':steel)+
      k.r(8,0,1.2,1.2,rail)+k.r(8.14,.14,.28,.28,k.shade(rail,25))+vertical(0,8)+horizontal(8,8);
  },'cutout');
}
add('scented_plank',k=>boards(k,'a27d47'));
add('machine_side',k=>k.fill('504c51')+k.panel(0,0,16,13,steel,.86)+k.panel(1.3,3,13.4,7,'969193',.58)+
  k.bauble(8,6.5,1.24,'ac2216')+k.repeat(2,i=>k.panel(13*i,13,3,3,'69646a',.47)));
add('machine_end',k=>k.fill('474653')+k.disk(8,8,7.25,'5a5964',12,-18,.72)+k.disk(8,8,5.68,'393845',12));
add('bee_extractor',k=>k.fill('58545b')+k.panel(.53,.53,14.94,14.94,steel,.88)+k.disk(8,8,5.5,'4f4951',10)+
  k.disk(8,8,4.15,steel,10)+k.disk(8,8,2.62,dark,6)+k.repeat(4,i=>k.spin(90*i,8,8,k.bauble(8,4,1,'9d4293'))));
add('dragon_breath_under',k=>k.fill('996f9d'));
for(const flow of [true,false]){
  const count=flow?64:32;
  add('dragon_breath_'+(flow?'flow':'still'),k=>k.animate(count,flow?{}:{frametime:1},
    i=>k.tile('fluid',{color:flow?'e39ade':'bc82c5',glow:'ffd7f9',depth:12,opacity:flow?.66:.84,
      flow,phase:i/count,bubbles:6,bands:4})),'translucent');
}
module.exports=entries;
