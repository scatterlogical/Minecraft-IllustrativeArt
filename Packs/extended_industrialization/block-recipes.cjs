'use strict';
const entries=[];
const steel='83848e',dark='313038',black='191822',rust='bb6843',silver='c4c5c4',gold='ebab3f';
const blue='60ddef',green='5cd662',red='ed493d';
function add(name,draw,alpha='opaque') {
  entries.push({key:'block/'+name,alpha,composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx),body=draw(k);
    return typeof body==='string'?k.atlas(body):body;
  }});
}
function plate(k,c) {
  return k.fill(dark)+k.panel(.25,.25,15.5,15.5,c,.79)+k.gleam(1,1,14,14,.07)+
    k.repeat(4,i=>k.spin(i*90,8,8,k.bauble(1.56,1.56,.76,steel)));
}
for(const [alloy,c] of Object.entries({aluminum:'63bbf7',annealed_copper:'eb8945',copper:'b15732',
  electrum:'ebcb3d',superconductor:'38e4ef'})) {
  add(alloy+'_tesla_winding_end',k=>plate(k,steel)+k.panel(2.36,2.36,11.28,11.28,dark,.61)+
    k.repeat(3,i=>k.disk(8,8,5.38-i*1.43,k.shade(c,14*i),10,38,.7))+k.bauble(8,8,1.71,c,true));
  add(alloy+'_tesla_winding_side',k=>k.fill(black)+k.repeat(4,i=>
    k.panel(-1,4*i,18,3.98,c,.59)+k.gleam(1+(i%2)*1.65,4*i+.58,8,2.71,.22)));
}
add('casings/large_steel_crate',k=>plate(k,'555660')+k.repeat(3,i=>k.panel(2.4,2.5+3.85*i,11.2,3.4,dark,.48)+
  k.panel(4,3.3+3.85*i,8,1.7,black,.27)+k.r(5,4+3.85*i,6,.36,steel)));
add('electric_beacon',k=>k.fill('4ead58')+k.disk(8,8,7.5,green,9)+k.bauble(8,8,5.7,'b3ff9b',true)+
  k.star(8,8,5,'ffffff',4));
add('machine_chainer_relay_side',k=>plate(k,'666874')+k.repeat(4,i=>k.panel(1,2+i*3,14,2.92,rust,.5)));
add('polished_silver_machine_casing',k=>plate(k,'9faabd')+k.gleam(2,2,11,12,.28));
add('steel_plated_bricks',k=>k.tile('masonry',{color:'5a5760',rows:4,columns:2,depth:19,edge:3})+
  k.repeat(4,i=>k.spin(i*90,8,8,k.bauble(1.67,1.67,.98,steel))));
add('tesla_particle_generator',k=>k.r(0,0,16,16,black,0),'blank');
function hardware(k,kind,face,on,frame) {
  const {panel,r,repeat,spin,bauble,disk,pen,p,gleam,shade}=k;
  const lit=on?green:'394044',heat=on?'ff8924':'4e3836';
  const port=(x,y,d,c)=>disk(x,y,d,dark,10)+disk(x,y,d*.84,steel,10)+bauble(x,y,d*.67,c,on);
  const tank=(x,c)=>panel(x,2,3.8,12,steel,.34)+panel(x+.52,2.64,2.76,10.72,'94b2ba',.27)+
    r(x+.73,5.08,2.34,7.87,on?c:'c8e1e6')+gleam(x+.71,3.11,2.5,8.38,.43)+
    repeat(4,i=>r(x+.5,4.68+2*i,.91,.23,dark));
  const rotor=(leaf,c)=>disk(8,8,5.39,dark,12)+disk(8,8,4.82,black,12)+
    repeat(leaf,i=>spin(i*360/leaf+frame*90/leaf,8,8,
      p([[7.3,8],[5.23,5.1],[6.76,3.8],[9.6,3.79],[8.3,8]],c)+
      p([[7.3,8],[5.23,5.1],[6.76,3.8],[7.8,7.43]],shade(c,-33))))+bauble(8,8,1.79,on?gold:steel);
  const arrow=(x,y,angle,c)=>spin(angle,x,y,k.move(x,y,
    p([[-4,-1.7],[.5,-1.7],[.5,-4.5],[4.9,.16],[.5,4.48],[.5,1.7],[-4,1.7]],c)+
    p([[-4,-1.7],[.5,-1.7],[.5,-4.5],[4.9,.16],[3.18,.16],[1.17,-1.09],[-4,-1]],shade(c,48))));
  if(kind==='machine_chainer') {
    if(face==='front')return disk(8,8,6.17,steel,9)+disk(8,8,5.37,dark,9)+disk(8,8,4.4,black,9);
    return arrow(8,8,{arrow_up:-90,arrow_left:180,arrow_down:90,arrow_right:0}[face],gold);
  }
  if(kind==='large_furnace'||kind==='alloy_smelter'||kind==='solar_boiler') {
    if(face==='top')return panel(1.82,1.82,12.36,12.36,steel,.53)+repeat(4,i=>
      panel(2.46+i*2.79,2.5,2.71,11,on?'9eb9cf':'666c78',.32));
    const solar=kind==='solar_boiler',alloy=kind==='alloy_smelter';
    return panel(2,solar?7:2,12,6.4,dark,.54)+repeat(alloy?2:1,i=>{
      const w=alloy?5.3:10.7,x=2.64+i*5.41,y=solar?7.6:2.57;
      return panel(x,y,w,5.12,black,.32)+repeat(alloy?2:4,j=>{
        const u=x+.69+2.36*j,v=y+4.52;
        return p([[u,v],[u+.12,v-2.42],[u+1.08,v-4.13],[u+1.82,v-2.26],[u+1.78,v]],heat)+
          (on?bauble(u+1,v-1.4+Math.sin(j+frame*1.571)*.64,.82,'ffce4c',true):'');
      });
    })+(solar?'':panel(2.3,9,11.4,5.5,steel,.54)+repeat(3,i=>panel(3.52+3.23*i,10,2.39,3.36,black,.27)+
      panel(3.88+3.23*i,10.56,1.66,2.27,heat,.3)));
  }
  if(kind==='bending_machine')return repeat(4,i=>port(5+6*(i%2),5+5.41*(i>>1),2.71,on?steel:dark))+
    pen(on?'M2 8H9L14 4':'M2 8H14',on?silver:'53525c',1.12);
  if(kind==='large_macerator'||kind==='composter'&&face==='top')
    return rotor(kind==='composter'?4:5,on?kind==='composter'?green:rust:steel);
  if(kind==='composter')return panel(2,2,12,12,steel,.48)+panel(3,3,10,10,black,.31)+
    k.crop(k.place(3,3,10,10,k.tile('rock',{color:'654228',count:15,depth:19,aggregate:true})),[3,3,10,10])+
    k.sprig(7,12,3,-7,2.2,on?'9ecd4b':'646031');
  if(kind==='brewery'||kind==='honey_extractor'||kind==='canning_machine') {
    const honey=kind==='honey_extractor',brew=kind==='brewery',liquid=honey?gold:'528eca';
    if(face==='side')return brew?tank(2,liquid)+tank(10.2,liquid):tank(6.1,liquid);
    if(honey)return panel(2,2,12,12,steel,.5)+repeat(4,i=>panel(3,3+2.62*i,10,2.37,dark,.22)+
      repeat(4,j=>disk(4.3+j*2.43,4.2+2.62*i,1.06,on?gold:'6e5434',6)));
    return panel(2,10.7,12,1.59,steel,.26)+repeat(brew?3:2,i=>{
      const x=brew?2.45+3.89*i:2.65+6*i;
      return (brew?panel(x+.98,3,1.7,3,rust,.2):panel(x,4,4.5,1.3,silver,.21))+
        panel(x,5,brew?3.44:4.5,6,steel,.32)+panel(x+.4,6.32,brew?2.64:3.7,3.31,on?liquid:dark,.18)+
        gleam(x+.35,5.5,2.6,4.71);
    });
  }
  if(kind==='farmer')return face==='top'?port(8,8,4,lit):tank(3.2,green)+tank(9,green)+
    panel(3,12,10,2.34,dark,.3)+k.sprig(8,13,-1,-7,1.56,on?'a4e453':'456135');
  if(kind==='processing_array')return panel(2,2,12,12,dark,.42)+repeat(4,i=>{
    const x=2.72+i%2*5.5,y=2.72+Math.floor(i/2)*5.5;
    return panel(x,y,5,5,steel,.35)+panel(x+.62,y+.62,3.76,3.76,black,.21)+bauble(x+2.5,y+2.5,1.3,lit,on);
  });
  if(kind==='waste_collector')return panel(2,2,12,12,dark,.51)+repeat(16,i=>
    panel(2.83+i%4*2.65,2.83+(i>>2)*2.65,2.35,2.35,on?'6c3822':black,.32));
  if(kind==='universal_transformer')return face==='side'?repeat(4,i=>
    port(4.55+i%2*6.9,4.55+(i>>1)*6.9,2.71,silver)):repeat(4,i=>spin(i*90,8,8,
      pen('M2 6V2H6M8 2V6',steel,1.42)))+port(8,8,3.71,rust);
  if(kind==='tesla_receiver_hatch')return port(8,8,3.1,face==='side'?'97b4fb':'c0dcff');
  if(kind==='tesla_tower')return panel(2,2,6.44,12,dark,.53)+repeat(4,i=>
    panel(2.7,2.82+i*2.68,5,2.19,on?green:rust,.33))+tank(10,on?green:gold);
  if(kind.includes('tesla')) {
    const lethal=kind.startsWith('lethal'),receiver=kind.endsWith('receiver');
    const c=lethal?red:receiver?'957bea':blue;
    if(face==='top')return repeat(4,i=>spin(i*90,8,8,panel(0,0,16,3.25,'94a7d5',.41)+
      panel(3.3,.71,9.4,1.52,on?c:'bfd4f8',.25)));
    const rim=panel(-1,0,18,3.46,'829ccd',.47)+r(0,.68,16,.59,on?c:'c2e4ff');
    if(face==='side')return rim+repeat(2,i=>{
      const step=(frame+i*2)%5,x=2.66+9*i,y=receiver?6.48+2*step:12.48-2*step;
      return panel(x,5,1.9,9.5,dark,.24)+repeat(4,j=>r(x+.31,7+j*2,1.28,.59,'545461'))+
        (on&&step<4?panel(x+.21,y,1.48,1.69,green,.16)+gleam(x+.39,y+.16,.85,.46,.8):'');
    });
    if(lethal)return rim+port(5.1,9.4,3.56,on?green:red)+k.place(10,4.25,16,12,tank(0,lit));
    if(receiver)return rim+pen('M2 5H14M4 5V9L8 12 12 9V5',dark,1.65)+port(8,12,2.71,on?green:c);
    return rim+panel(2,4.8,6,9.3,black,.43)+port(5,7.37,2.19,lit)+port(5,11.64,2.19,on?dark:red)+
      pen('M8 10H11V6H13V14H11V11',steel,1.52);
  }
  throw Error(kind);
}
const machines={alloy_smelter:'front',bending_machine:'front',brewery:'front side',canning_machine:'front side',
  composter:'front top',farmer:'front top',honey_extractor:'front side',large_furnace:'front',large_macerator:'front',
  lethal_tesla_coil:'front side top',machine_chainer:'arrow_down arrow_left arrow_right arrow_up front',
  processing_array:'front',solar_boiler:'front top',tesla_coil:'front side top',tesla_receiver:'front side top',
  tesla_receiver_hatch:'front side',tesla_tower:'front',universal_transformer:'side top',waste_collector:'top'};
for(const [kind,faces] of Object.entries(machines))for(const face of faces.split(' ')) {
  const key='machines/'+kind+'/overlay_'+face;
  add(key,k=>hardware(k,kind,face,false,0),'cutout');
  if(['machine_chainer','tesla_receiver_hatch','universal_transformer'].includes(kind))continue;
  add(key+'_active',k=>{
    const time=kind==='composter'&&face==='top'?2:kind==='large_macerator'?4:
      kind==='solar_boiler'&&face==='front'?1:kind.includes('tesla')&&face==='side'?5:0;
    const draw=i=>hardware(k,kind,face,true,i);
    return time?k.animate(time===5?5:4,{frametime:time},draw):draw(0);
  },'cutout');
}
for(const [tier,c] of Object.entries({lv:'1c309f',mv:'106892',hv:'178064'})) {
  const path='machines/solar_panel/'+tier+'/overlay_';
  add(path+'side',k=>k.r(0,0,16,1,c)+k.r(0,.21,16,.23,k.shade(c,43)),'cutout');
  add(path+'top',k=>k.fill(black)+k.repeat(16,i=>k.panel(i%4*4,(i>>2)*4,4,4,c,.37))+
    k.gleam(0,0,13,16,.16)+k.gleam(10,7,6,9,.12));
}
module.exports=entries;
