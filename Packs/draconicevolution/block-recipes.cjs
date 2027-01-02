'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    const art=ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
    if(['reactor/reactor_core','reactor/reactor_shield'].includes(name))art.mcmeta={texture:{blur:true}};
    return art;
  }
}));
function paint(name,k,i,n){
  const {fill,r,panel,pen,repeat,spin,shade,port,ring,bauble,star,stone,ink,disk,compose}=k;
  const violet='874db3',coal='292432',metal='55505d',fire='ff892d',blue='62dcf6',white='edf5ff';
  const phase=i/n*k.tau,pulse=34*Math.sin(phase),lit=shade(violet,pulse),hot=shade(fire,pulse);
  const quad=draw=>repeat(4,j=>spin(90*j,8,8,draw));
  const lens=(c,a=1)=>compose({body:disk(8,8,8,c,14)+bauble(8,8,7.76,c,true),opacity:a});
  const plasma=(c,g,a=1)=>compose({body:k.liquid(c,g,phase,false),opacity:a});
  if(name.includes('draconium_ore')){
    const host={end:'dfd697',nether:'923a30',deepslate:'42404b',overworld:'89838a'};
    const veins=[[3,5,1.7],[6,3,1],[9,10,2],[13,12,1.1],[5,13,1.3],[12,4,1.5]];
    return {free:true,body:(name.endsWith('overlay')?'':stone(host[name.split('_')[0]],18,17))+
      veins.map(([x,y,s],j)=>bauble(x,y,s,shade(violet,48*Math.sin(phase+j)))).join('')};
  }
  if(name==='chaos_crystal'||name.includes('reactor_core')){
    if(name.endsWith('texture'))return stone('dbdce1',9,34);
    return name.endsWith('chaos')||name==='chaos_crystal'?stone('130f1a',14,48):plasma('d6311d','ffe540');
  }
  if(name==='reactor/reactor_shield')return plasma('dde7ff',white,.47);
  if(name.startsWith('reactor/')){
    const old=name.endsWith('old'),rotor=name.endsWith('stabilizer');
    return fill(coal)+panel(0,0,12,7,metal)+repeat(3,j=>panel(.3+j*4,.2,3.3,6.4,coal)+
      panel(1+j*4,1,2,4.5,j===1?(rotor?'ef3236':old?'88e352':'364ab0'):metal))+
      repeat(6,j=>panel(12+j%2*2,Math.floor(j/2)*4,1.94,3.91,rotor?'a24639':metal))+
      k.grate(0,7,8,9,6,metal)+panel(8,7,4,9,coal)+pen('M9 8V15M11 8V15',old?'8bc246':blue,.44);
  }
  if(name.startsWith('energy_core/')){
    if(name.endsWith('beam'))return fill('ecfbff')+r(0,0,5,16,'bec4e2',.32);
    if(name.endsWith('large'))return fill('986124')+repeat(8,j=>panel(j*2,0,2,16,'fac243'));
    if(name.endsWith('sphere'))return fill('123049')+repeat(4,j=>k.ring(2+j*4,8,2,blue))+r(0,2,16,1,blue);
    if(name.endsWith('overlay'))return compose({body:stone('e4e9ef',14,18),opacity:.64});
    return stone('cee6ed',23,22)+k.gleam(0,0,15,16);
  }
  if(name==='portal')return fill('000000');
  if(name==='crafting/fusion_particle')return repeat(2,j=>panel(0,j*8,16,8,'278caa')+
    pen('M0 '+(j*8+4)+'h16',blue,1.45));
  if(name==='pylon_sphere_texture')return compose({body:fill('3c3e46')+k.gleam(0,0,16,16,.85),opacity:98/255});
  if(name.startsWith('crafting/injector_core')){
    const c={chaotic:'453a4b',draconic:fire,draconium:'61c6df',wyvern:violet}[name.split('_').pop()];
    return fill(c)+panel(0,0,12,8,shade(c,-42))+port(6,4,3.83,c,shade(c,37));
  }
  if(name==='crafting/injector_base')return fill(coal)+panel(0,0,14,14,metal)+ring(7,7,6,coal);
  if(name==='crafting/injector_ring')return fill(metal)+repeat(4,j=>port(2+j%2*4,2+4*(j>>1),2,coal,violet))+
    panel(0,8,16,2,'867e92');
  if(name==='crafting/injector_top')return fill(coal)+repeat(4,j=>panel(j*4,0,4,16,metal));
  if(name==='crafting/crafting_core')return fill('5caec7')+repeat(2,j=>panel(0,8*j,16,8,'4487a3')+
    pen('M0 '+(3+j*8)+'h16',blue,1));
  if(name.endsWith('_gate')){
    const c=name==='fluid_gate'?'4569ee':'df332f';
    return fill(coal)+port(2,2,2,metal,c)+port(6,2,2,metal,fire)+panel(0,4,6,12,metal)+
      pen('M3 14V6M1 9L3 6L5 9',c,1.24)+repeat(3,j=>panel(10+2*j,0,2,16,metal));
  }
  if(name==='energy_transfuser')return fill(coal)+panel(0,0,8,8,metal)+port(11,3,3,ink,violet)+
    port(3,11,3,metal,blue)+repeat(4,j=>star(10+j%2*4,10+4*(j>>1),2,j<2?fire:blue,4));
  if(name.startsWith('entity_detector'))return fill(metal)+port(6,6,6,coal,name.endsWith('advanced')?fire:blue)+
    panel(13,0,2,7,violet)+panel(13,7,3,7,'ffd86a')+panel(0,12,4,4,'eee9e5')+
    panel(8,12,5,4,name.endsWith('advanced')?fire:'bb343d');
  if(name==='grinder')return fill(metal)+panel(8.5,0,7.5,7.5,coal)+disk(3.5,3.5,2.1,'ded4cb',7)+
    repeat(2,j=>disk(2.76+j*1.5,3.36,.57,ink,5))+panel(12,4,4,6.5,'ed3523')+
    panel(12,10.5,3,1.5,'94e345')+pen('M1 8L8 15',blue,.73);
  if(name.endsWith('generator_flame'))return {free:true,body:repeat(7,j=>{
    const x=j*2+2,y=5+Math.sin(phase+j)*2.47+Math.abs(3-j);
    return k.p([[x-2,16],[x,y+1],[x+1,y-2],[x+2,16]],shade(fire,Math.sin(j+phase)*47))+
      star(x,14,2,'ffdf6c',4);
  })};
  if(name==='generator/generator')return fill(coal)+panel(0,0,8,8,metal)+k.grate(8,0,7,4,4,violet)+
    panel(4.5,8,6.5,4,fire)+port(2.25,10.25,2.2,metal,ink)+panel(11.5,8,4.5,4.5,metal)+
    k.grate(3.5,13.5,5,2.5,2,metal);
  if(name.endsWith('generator_2'))return fill(metal)+panel(2.5,0,4.5,2.5,'997545')+panel(4.5,2.5,4.5,2.5,ink)+
    repeat(2,j=>ring(1.5+j*3,8,1.5,coal))+k.grate(8.5,7.5,7.5,4.5,3,'947348');
  if(name==='parts/black')return fill('050408');
  if(name==='parts/machine_fan')return compose({opacity:.93,body:fill('354047')+
    quad(k.grate(0,0,8,8,3,'516168'))+disk(8,8,2,ink,6)});
  if(name==='parts/machine_frame')return fill(coal)+k.rim(metal,2)+k.screws('918895');
  if(name==='parts/machine_side')return k.grate(0,0,16,16,4,'516168')+k.rim('354047');
  if(name==='parts/machine_top')return panel(0,0,16,16,'ada8ae')+k.screws(metal);
  if(name==='draconium_chest')return fill('4c4052')+repeat(3,j=>panel(0,4+j*4,16,3.92,'81798a'))+
    panel(0,0,4,4,metal)+panel(4,0,4,4,violet);
  if(name==='celestial_manipulator')return fill('3d689f')+repeat(5,j=>panel(0,9+j,12,1,blue))+
    star(5,4,4,white,6);
  if(name==='dislocator_pedestal')return fill(coal)+panel(0,0,10,10,metal)+ring(5,5,4,violet)+
    panel(10,1,6,9,metal)+port(13,13,3,coal,violet);
  if(name.startsWith('dislocator_receptacle'))return stone('151120')+quad(panel(1,0,14,2,violet))+
    ring(8,8,6.5,name.endsWith('_active')?shade(blue,pulse):lit)+star(8,8,4,lit,6,i*18);
  if(name.startsWith('disenchanter'))return stone('1d162a')+(name.endsWith('top')?
    quad(port(2,2,2,violet,white))+star(8,8,6,fire,6):name.endsWith('side')?panel(0,4,16,2,violet):k.rim(coal));
  if(name==='dislocation_inhibitor')return fill('341731')+quad(port(2,2,2,violet,white))+disk(8,8,6,'ac6a20',8);
  if(name==='potentiometer')return fill(ink)+k.dial(7,9,6.92,metal,0);
  if(name.startsWith('rain_sensor'))return fill('aea6a3')+(name.endsWith('side')?panel(0,0,16,3,metal):
    quad(bauble(2,2,1.65,name.endsWith('_active')?'fb6656':white))+port(8,8,5,metal,
      name.endsWith('_active')?'467bd4':ink));
  if(name==='stabilized_spawner')return fill('25323d')+repeat(4,j=>panel(0,j*4,16,1,'546068')+
    panel(j*4,0,1,16,'546068'));
  if(name==='infused_obsidian')return stone('20162d')+pen('M0 8L4 6L9 10L12 7L16 8',hot,1.5);
  if(name==='creative_op_capacitor')return fill(ink)+k.rim(lit)+quad(star(3,3,2.2,hot,4))+port(8,8,5,lit,hot);
  if(name==='energy_core_stabilizer'||name==='particle_generator')return fill(coal)+
    panel(0,0,16,4,name==='particle_generator'?metal:fire)+port(5,10,4,metal,name==='particle_generator'?ink:blue);
  if(name==='energy_pylon/energy_pylon_active_face')return fill(coal)+quad(panel(1,1,6,3,violet))+lens(fire,.8);
  if(name.startsWith('energy_pylon/'))return fill(coal)+quad(port(2,2,2,fire,violet))+
    spin(name.endsWith('input')?180:0,8,8,pen('M8 13V3M4 7L8 3L12 7',fire,2));
  if(name==='energy_core')return fill('144c58')+quad(panel(1,1,4,4,blue))+port(8,8,6,blue,ink);
  if(name.includes('draconium_block')){
    const c=name.startsWith('awakened')?'d35516':'71418f';
    return fill(shade(c,-32))+panel(0,0,16,16,c,1.2)+
      (name.endsWith('side')?star(8,8,6,'ffbc30',6)+bauble(8,8,3,fire,true):k.gleam(2,2,11,11,.14));
  }
  throw Error(name);
}
