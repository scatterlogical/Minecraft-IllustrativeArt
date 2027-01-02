'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    return ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
  }
}));
function paint(name,k){
  const {fill,r,panel,pen,port,ring,disk,repeat,shade,iron,ink,brass,spin,bauble,wood}=k;
  const part=name.split('/').pop(),dyes=k.use('workshop-dyes');
  const red='f03726',off='721615',dark='36363b',steel='66656a',oak='825336',copper='bf6848';
  const power=/_powered$|_on$|_indicator$/.test(part),signal=power?red:off;
  const casework=(c,b)=>fill(c)+k.rim(b,1.77)+k.screws(steel);
  const axis=(x,y,s,c)=>panel(x,y,s,s,c)+ring(x+s/2,y+s/2,s*.455,dark);
  const terminal=(x,y,s,c)=>panel(x,y,s,s,steel)+port(x+s/2,y+s/2,s*.45,ink,c);
  if(name.startsWith('custom_break_particles')){
    if(name.includes('portable_engine'))return casework(dyes[part],steel)+panel(6,6,4,4,dark);
    if(part==='modulating_directional_receiver')return fill(steel)+k.grate(0,8,16,8,3,dark);
    return part==='winch'?k.barrel(oak,iron):wood(oak,90);
  }
  if(name.startsWith('portable_engine/')){
    if(part.endsWith('overlay')){
      const c=part.startsWith('super')?'298dff':'fc8129';
      return fill(c)+bauble(13.5,2,2,shade(c,40),true)+panel(6,1,2,4.5,c)+panel(5,6,4,3,shade(c,-45));
    }
    const c=dyes[part];
    return fill(steel)+panel(0,0,5,2.5,dark)+panel(0,2.5,4,1,oak)+panel(0,3.5,5,7,c)+
      panel(1,5,3,4,steel)+ring(2.5,7,1.24,dark)+panel(11,4,2,2,steel)+panel(6,1,2,4.5,steel)+
      k.grate(5,0,4,2,3,iron)+panel(11,0,5,4,ink)+panel(9,6,7,4,dark)+panel(0,10,5,6,c)+
      panel(11,10,5,6,c)+panel(4.5,10,7,6,shade(c,-26))+k.grate(5,11,6,4,3,shade(c,-14))+
      repeat(2,j=>ring(2.5+11*j,13,2.39,dark));
  }
  if(name.startsWith('handle/')){
    const key=part.slice(0,-7),c=key==='iron'?iron:key==='copper'?copper:dyes[key];
    return fill(c)+panel(0,0,8,3,c)+panel(0,3,12,3,c)+panel(12,0,4,4,iron)+
      panel(6,3,2,1.5,steel)+r(0,.42,8,.31,shade(c,39));
  }
  if(name.startsWith('nameplate/')){
    const c=dyes[part.slice(0,-10)];
    return fill(dark)+panel(8,0,8,3,steel)+panel(0,6,16,5,c,.37)+
      repeat(2,j=>disk(.7+14.6*j,8.5,.42,iron,6))+panel(0,11,16,5,ink)+
      pen('M0 11L5 16L10 11L15 16M0 16L5 11L10 16L15 11',dark,.48);
  }
  if(name.startsWith('symmetric_sail')){
    const c=dyes[part.slice(5)];
    return wood('b1855e')+repeat(4,j=>panel(0,2+4*j,16,2,c,.31)+
      repeat(5,l=>r(1+3*l,2.7+4*j,1.4,.33,shade(c,43))));
  }
  if(name.startsWith('sail_flaps'))return k.tile('textile',{fabric:'canvas',color:'e8e0cd',density:8});
  if(name.startsWith('absorber')){
    if(part==='absorber')return fill(copper)+k.grate(0,0,8,8,5,dark)+axis(8.5,0,7,iron)+ring(4,12,4,brass);
    if(part.includes('sides'))return fill(copper)+repeat(2,j=>panel(0,j*5,16,4,copper)+panel(6,j*5,4,4,signal));
    return casework(copper,'934734')+k.gleam(2,2,12,12)+panel(6,0,4,2,signal);
  }
  if(name.startsWith('altitude_sensor')){
    if(part.includes('dial')){
      const radial=part.endsWith('radial');
      return fill(steel)+panel(1,1,11,11,'ede5cf')+(radial?
        repeat(11,j=>spin(30*j,6.5,6.5,r(6.3,1.6,.4,1.62,dark))):
        repeat(6,j=>r(3,2+j*1.7,j%2?4:7,.44,dark)))+panel(1,13,11,1,'a73328');
    }
    if(part.includes('edge'))return k.r(0,7,16,2,power?red:iron)+panel(0,7,16,2,power?red:steel);
    if(part.includes('base'))return wood(oak,90)+k.rim(steel)+panel(0,0,16,1.5,signal);
    return fill(steel)+repeat(2,j=>panel(0,6*j,6,6,iron)+panel(.5,6*j+.5,5,5,dark))+
      panel(6,0,2.5,6,steel)+panel(1,12,4,2,brass)+panel(13.5,1,2.5,4.5,oak);
  }
  if(name.startsWith('analog_transmission')){
    if(part==='gear')return fill(oak)+panel(0,4.5,9,3.5,brass)+ring(12,5,3,steel)+panel(14.5,0,1.5,2,iron);
    if(part.includes('inside'))return wood('4d301f')+ring(8,8,5.8,dark)+panel(6,0,4,2,signal);
    return wood(oak)+k.rim(brass)+repeat(2,j=>panel(0,1+9*j,16,5,'573225')+
      panel(1,1+9*j,2,5,signal)+panel(13,1+9*j,2,5,signal));
  }
  if(name.startsWith('auger_shaft')){
    if(part==='auger')return fill(steel)+axis(8,0,8,iron)+k.grate(0,0,7,8,4,steel)+axis(8,8,8,dark);
    if(part==='auger_hole')return casework(dark,steel)+ring(8,8,6.5,ink);
    if(part==='extended_side')return k.grate(0,0,16,16,5,steel);
    return fill(steel)+panel(0,0,6,16,signal)+panel(6,0,2,16,iron)+panel(12,10,2,6,signal);
  }
  if(part==='castor_top'||part==='iron_gearbox')return casework(steel,iron)+ring(8,8,6,dark);
  if(part==='castor')return fill(dark)+panel(0,0,8,1,steel)+axis(0,1,6,iron)+panel(0,9,6,7,ink);
  if(name.startsWith('directional')){
    const c=part.endsWith('interior')?dark:signal;
    return fill(steel)+repeat(2,j=>panel(8,1+j*8,8,6,dark)+panel(8,1+j*8,8,1,c)+
      panel(8,6+j*8,8,1,c))+axis(0,8,8,iron)+k.grate(0,0,8,8,4,steel);
  }
  if(name.startsWith('dock')){
    if(part==='dock_2')return fill(steel)+axis(8,8,8,dark)+panel(0,3.5,6,4.5,brass)+panel(0,0,6,3.5,oak);
    return fill(dark)+axis(8,0,8,brass)+panel(0,8,8,8,oak)+panel(0,0,8,3,signal)+
      panel(0,10,8,1.4,signal)+ring(12,12,4,steel);
  }
  if(part==='fluid_nozzle')return fill(copper)+repeat(2,j=>axis(0,8*j,8,copper)+axis(8,8*j,7,'8a4033'));
  if(name.startsWith('gimbal')){
    if(part==='redstone_panel')return fill(oak)+panel(0,10,16,6,oak)+
      panel(0,10,16,1,brass)+panel(0,15,16,1,brass)+panel(0,0,2,6,off);
    return fill(dark)+ring(4,12,4,brass)+k.dial(12.75,2.75,2.75,brass,-32)+ring(7.75,2.25,2.25,steel)+
      panel(0,4.5,7,3.5,iron)+panel(8,13,8,3,brass)+panel(8,10,8,3,brass)+
      panel(11,9,2,1,brass)+panel(2.5,3.5,2,1,brass);
  }
  if(name.startsWith('laser_pointer')){
    if(part==='laser_pointer')return fill(oak)+axis(0,0,4,brass)+axis(0,4,4,dark)+panel(4,0,4,4,brass);
    const c=power?'b280fc':'694d87';
    return fill(c)+bauble(5,2.75,1,c,power)+panel(4,3.75,2,1.25,c)+bauble(5,8.5,1,c);
  }
  if(name.startsWith('laser_sensor'))return fill(oak)+terminal(0,0,4,signal)+axis(4,0,4,iron)+
    panel(0,4,4,4,steel)+panel(4,4,4,4,signal)+panel(0,8,4,6,oak);
  if(name.startsWith('linked_typewriter'))return fill(dark)+panel(0,0,8,8,ink)+panel(8,0,8,2,brass)+
    panel(8,2,8,1.5,signal)+panel(8,6.5,8,1.5,brass)+panel(8,8,8,8,'ebcb89')+
    repeat(4,j=>panel(0,8+j*1.5,8,1.5,j%2?brass:oak)+r(9,9+j*1.45,6-j%3,.31,'876037'));
  if(name.includes('wheel')&&name!=='steering_wheel'){
    const c=name==='plunger_wheel'?'8d3437':name==='omniwheel'?iron:oak;
    return fill(dark)+axis(0,0,8,steel)+port(12,4,3.5,c,ink)+
      repeat(3,j=>panel(j*2.5,11,2.5,5,c)+panel(j*2.5,12,2.5,1,steel));
  }
  if(name.includes('glue'))return part==='strand'?fill('6eb258')+pen('M0 8L4 6L11 10L16 8','b8dd81',2):
    k.tile('crystal',{color:'70ae57',habit:'matrix'});
  if(name.includes('directional_receiver'))return fill(oak)+axis(0,0,8,brass)+panel(0,8,8,8,dark)+
    repeat(2,j=>port(10+4*j,4,2,brass,red));
  if(name.startsWith('navigation'))return wood(oak)+panel(0,0,8,8,oak)+panel(0,0,8,8,dark)+ring(4,4,3.66,steel)+
    panel(4,8,4,4,brass)+port(6,10,1.7,brass,oak)+panel(8,1,8,2,dark)+
    panel(8,8,8,8,'ddbb7a')+pen('M8 12L10 10L13 13L16 9','8a5331',.57)+
    panel(8,0,8,1.2,part.endsWith('item')?brass:dark);
  if(part==='optical_sensor_bottom')return wood(oak)+k.rim('65412c');
  if(name.startsWith('optical'))return fill(oak)+terminal(8,0,8,signal)+panel(0,8,8,8,brass)+
    panel(1,10,6,1.6,signal)+panel(0,0,8,1,brass);
  if(name==='paddle')return wood(oak)+panel(0,0,8,8,'865231')+panel(8,8,8,8,steel)+panel(11,8,2,8,oak);
  if(name==='pedal_shaft')return fill(steel)+panel(0,0,4,16,iron)+panel(4,0,8,4,oak)+k.grate(4,4,8,6,4,dark);
  if(name==='physics_assembler')return fill(steel)+panel(0,0,6,4.5,dark)+axis(6,7.5,8,iron)+
    panel(0,6,4,6,brass)+panel(8,0,8,5,oak);
  return mechanics(name,k,part,signal,power);
}
function mechanics(name,k,part,signal,power){
  const {fill,r,panel,pen,port,ring,disk,repeat,shade,iron,ink,brass,spin,bauble,wood}=k;
  const dark='36363b',steel='65646a',oak='89552e',copper='bd6345',red='ef3128';
  if(name.startsWith('redstone_accumulator')){
    if(part==='diode')return fill('673043')+repeat(2,j=>panel(4+8*j,4,4,12,'973153'));
    if(part.startsWith('diode'))return fill('492839')+repeat(2,j=>port(4+8*j,8,4,'802449',power?'fc7393':'681435'));
    return fill(copper)+panel(0,3,16,10,'995241')+repeat(2,j=>panel(0,13*j,16,3,iron)+
      panel(6,j*13,4,3,signal));
  }
  if(name.startsWith('redstone_inductor')){
    if(part==='spool')return fill(copper)+repeat(5,j=>panel(6,4+j*2.4,6,2.4,shade(copper,j*6)))+
      panel(12,8,4,8,steel);
    if(part==='redstonebit')return fill('e7e7e1')+panel(3,1,10,11,'fbf6ee');
    return fill(steel)+panel(1,2,14,12,'555444')+repeat(2,j=>panel(14*j,0,2,16,brass))+
      panel(6,13,4,3,part.endsWith('discharging')?'f18e31':part==='item'?dark:signal);
  }
  if(name.startsWith('redstone_magnet')){
    if(part.endsWith('particle'))return fill(steel)+repeat(7,j=>panel(0,j*2.25,16,2,copper));
    return fill(dark)+panel(0,0,8,8,power?'476acc':'bd342d')+ring(4,4,3.48,iron)+
      repeat(6,j=>panel(8,1.3*j,8,1.28,power?red:copper))+panel(0,8,8,8,steel)+
      repeat(6,j=>panel(0,9.5+j*.9,8,.84,power?red:copper)+panel(8.5,8+j,7,.92,power?red:copper))+
      panel(3,8,2,8,dark)+panel(11,8,2,6.5,steel)+panel(0,8,8,1,'ae302c')+panel(0,15,8,1,'3c529a');
  }
  if(part==='winch')return fill(dark)+panel(0,6,8,4,steel)+ring(11,9,3,iron)+port(10.5,3,2,steel,ink)+
    panel(1.5,1.5,5,3,oak)+panel(0,0,1.5,6,iron);
  if(name.includes('rope')){
    const pitch=part.endsWith('scroll')?2:4;
    return fill('6b411c')+repeat(16/pitch+1,j=>pen('M0 '+j*pitch+'l16 '+(-pitch),oak,pitch*.87)+
      pen('M0 '+j*pitch+'l16 '+(-pitch),'b78044',pitch*.36));
  }
  if(name.startsWith('spring/')){
    const s=part.startsWith('large')?5:part.startsWith('small')?6:8;
    if(part.endsWith('end'))return fill(dark)+panel(s,0,s,s,iron)+panel(s,s,s,s,ink)+panel(0,0,s,s/2,steel);
    return fill(steel)+repeat(2,j=>panel(j*s,0,s,16,shade(iron,-23*j))+
      r(j*s+.45,0,.71,16,'d3c7ba'));
  }
  if(name==='steering_wheel')return wood(oak)+panel(1,0,4,7.5,iron)+panel(5.5,0,5,8,oak)+
    panel(11,0,4,8,steel)+ring(13,12,3.72,brass);
  if(name==='swivel_bearing')return wood(oak)+panel(7,0,9,3,iron)+ring(12,12,4,steel)+panel(0,8,8,8,dark);
  if(name.startsWith('throttle_lever')){
    if(part.endsWith('0'))return fill(oak)+panel(8,3,8,10,steel)+panel(9,4,6,8,ink)+panel(3,4,4,8,brass)+
      panel(0,13,10,3,iron)+panel(8,0,8,3,oak);
    return fill(steel)+panel(0,8,10,8,iron)+port(11,3,3,brass,ink)+panel(10,8,3,7,oak)+panel(14,6,2,9,iron);
  }
  if(part==='torsion_spring_inside')return fill(steel)+ring(8,8,6,dark)+disk(8,8,4,ink,8);
  if(part==='torsion_spring')return fill(dark)+panel(0,10,16,6,steel)+repeat(4,j=>
    pen('M2 '+(j*2+4)+'l12 -2',iron,1.6))+panel(2,0,12,2,steel);
  if(part==='fan_blades')return {free:true,body:repeat(4,j=>spin(j*90,8,8,k.leaf(8,8,-2,-7,2.21,'c0bcc1')))+
    disk(8,8,1.46,dark,8)};
  if(part==='velocity_sensor')return fill(steel)+panel(8,0,8,8,steel)+panel(9,0,6,8,oak)+
    repeat(5,j=>panel(9,1.6*j,6,1.6,oak)+panel(0,1+1.2*j,8,1.2,oak))+
    panel(1,1,1,6,dark)+panel(6,1,1,6,dark)+
    panel(10,9,6,6,iron)+ring(13,12,2.7,dark);
  throw Error(name);
}
