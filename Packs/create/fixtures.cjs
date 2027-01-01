'use strict';
const {parts,register}=require('./parts.cjs');

function door(t,type,side) {
  const {plate,rail,timber,rod,strap,box,line,iron,copper,steel,brass,dark,oak,facet,stud}=t;
  const frame={glass:'b1d8dd',train:brass,brass,copper,andesite:steel}[type];
  const glass='add3db';
  const reflection=(x,y)=>facet([[x,y+1.7],[x+1.35,y],[x+1.82,y],[x+0.49,y+1.94]],'ecfffd');
  const lower=side==='bottom';
  if(side==='side') {
    let body='';
    for(let y=0;y<15;y+=4)body+=rail(0,y,16,3,frame);
    return body+(type==='copper'?rail(0,3,16,1,copper)+rail(0,7,16,1,copper)+rail(0,11,16,1,copper)+
      stud(2,7,1,iron)+stud(12,10,1,iron):'');
  }
  if(type==='glass')return rail(0,0,2,16,glass)+rail(14,0,2,16,glass)+rail(0,lower?14:0,16,2,glass)+
    reflection(3,2.5)+reflection(11,11.6);
  if(type==='andesite'||type==='copper') {
    let body='';
    for(const x of [0,8]) {
      if(lower)body+=(type==='copper'?plate(x,0,8,16,copper,copper):
        timber(x,0,8,16,oak,90,1)+rail(x,0,1,16,steel)+rail(x+7,0,1,16,steel)+rail(x,14,8,2,steel))+
        stud(x+4,3,0.7,steel);
      else body+=rail(x,0,2,16,frame)+rail(x+6,0,2,16,frame)+rail(x,0,8,2,frame)+rail(x,14,8,2,frame)+
        rail(x+2,2,1,12,glass)+rail(x+5,2,1,12,glass)+rail(x+2,2,4,1,glass)+rail(x+2,13,4,1,glass)+
        reflection(x+3,3)+reflection(x+3.3,11);
    }
    return body;
  }
  const main=(x,y,w,h)=>type==='train'?box(x,y,w,h,iron):timber(x,y,w,h,dark,0,2);
  if(lower)return main(0,2,16,14)+rail(0,0,2,16,brass)+rail(14,0,2,16,brass)+rail(0,14,16,2,brass)+
    main(2,0,4,3)+main(10,0,4,3)+rail(5,0,1,2,glass)+rail(10,0,1,2,glass)+rail(5,2,6,1,glass)+
    facet([[7.9,1.6],[9.4,0],[10,0],[8.6,1.9]],'edffff');
  return main(0,0,16,6)+main(0,6,6,10)+main(10,6,6,10)+rail(0,0,16,2,brass)+
    rail(0,0,2,16,brass)+rail(14,0,2,16,brass)+rail(5,6,1,10,glass)+rail(10,6,1,10,glass)+rail(5,6,6,1,glass)+
    reflection(6.2,7.2);
}

function fittings(t,key) {
  const {plate,box,line,rail,timber,wooden,brass,copper,steel,iron,oak,dark,black,aperture,facet,stud,hub,
    rim,round,turn,fill,plank,bar,rod,strap,casing,board,fit}=t;
  if(['axis','cogwheel_axis'].includes(key))return rail(6,0,4,16,steel);
  if(['axis_top','pole_end'].includes(key))return box(6,6,4,4,steel)+stud(8,8,0.85,iron);
  if(key==='girder_pole')return plate(0,0,8,16)+plate(8,0,8,8,black,iron)+rail(14,12,2,4,steel);
  if(key==='girder_pole_side')return rail(4,0,8,16,iron)+stud(8,3)+stud(8,13);
  if(key==='basin_canal')return rail(0,0,11,2,iron)+rail(0,2,2,6,iron)+rail(8,2,3,6,iron)+
    plate(0,8,10,8,iron,iron)+rail(13,0,3,8,iron)+
    line(10,8,6,8,'19171b');
  if(key.includes('belt_cover')) {
    const metal=key.startsWith('brass')?brass:steel;
    return rail(0,0,16,2,metal)+rail(0,6,16,2,metal)+rail(0,2,2,3,metal)+rail(14,2,2,3,metal)+
      rail(0,8,3,3,metal)+rail(13,8,3,3,metal);
  }
  if(key.startsWith('bell_frame'))return timber(0,0,12,4,dark,0,1)+timber(0,5,16,11,dark,90,3)+
    stud(5,11,1,'89613e')+stud(11,11,1,'89613e');
  if(key.startsWith('bracket_')||key==='rotation_speed_controller_bracket') {
    const woodenBrace=!key.endsWith('metal'),metal=woodenBrace?'b29356':iron;
    const face=woodenBrace?timber(0,0,16,16,key.startsWith('rotation')?dark:metal,90,2):plate(0,0,16,16,iron,iron);
    return face+(key.includes('plate')?rim(0,2,14,14,metal):hub(4,4,3.9,black)+rail(0,10,14,1,metal)+
      rail(0,13,14,2,metal));
  }
  if(key==='copycat_base') {
    let body=rim(0,0,16,16,'878d78');
    for(const angle of [0,90])body+=turn(angle,facet([[1,1],[3,1],[15,13],[15,15],[13,15],[1,3]],'898f7b')+
      facet([[1,1],[2,1],[15,14],[14,14]],'a6b09b'));
    return body+stud(8,8,1.3,'888978');
  }
  if(key.startsWith('ladder_')) {
    const name=key.split('_')[1],metal={andesite:steel,brass,copper}[name];
    if(key.endsWith('hoop'))return rail(14,0,2,6,metal)+rail(12,3,2,2,metal)+
      (name==='copper'?'':rail(12,11,2,2,metal))+(name==='brass'?rail(15,6,1,8,metal):'');
    let body=rail(2,0,2,16,metal)+rail(12,0,2,16,metal);
    for(let y=1;y<16;y+=4)body+=rail(2,y,12,2,metal)+stud(3,y+1,0.57,metal)+stud(13,y+1,0.57,metal);
    return body;
  }
  if(key==='fan_casing')return rim(0,0,16,16,steel)+rail(7,1,2,14,steel)+rail(1,7,14,2,steel)+
    hub(8,8,3.7,steel)+[0,90,180,270].map(a=>turn(a,rail(1,1,2,2))).join('');
  if(key==='fan_blades') {
    let body='';
    for(let i=0;i<4;i++)body+=turn(90*i,facet([[7,8],[6.8,1.4],[9,1],[11,2],[10.2,6.8],[8,9]],'969ba0')+
      facet([[7,8],[6.8,1.4],[9,1],[8,6]],'d8dedb')+facet([[9,7],[11,2],[10,8]],'646673'));
    return body+round(8,8,2,iron)+stud(8,8,1,steel);
  }
  if(key==='flap_display_top')return rim(0,0,10,16,iron)+rail(1,1,2,14,iron)+rail(7,1,2,14,iron);
  if(key==='flap_display_side') {
    let body=rim(0,0,16,16,iron);
    for(const x of [0,10])for(let y=0;y<16;y+=2)body+=rail(x,y,6,2,'35333a');
    return body;
  }
  if(key==='net'||key==='item_drain_top') {
    const mesh=key==='net',metal=mesh?'c8bea7':iron;
    let body=mesh?'':rim(0,0,16,16,iron);
    for(let i=mesh?0:3;i<(mesh?16:14);i+=mesh?2:3) {
      body+=rail(i,2,1,mesh?12:13,metal);
      if(!mesh||i>=2&&i<14)body+=rail(0,mesh?i+1:i,16,1,metal);
    }
    return body;
  }
  if(key==='waterwheel_metal')return rail(0,0,3,12,iron)+stud(1,4)+stud(1,8)+plate(10,0,6,8,iron,iron);
  if(key==='glass_fluid_pipe')return rail(0,0,16,2,copper)+rail(0,6,16,4,copper)+rail(0,14,16,2,copper)+
    rail(0,9,3,6,copper)+rail(13,9,3,6,copper)+rail(3,7,10,1,'9cbac2')+rim(2,9,12,7,'a7c7c9');
  if(key==='item_drain_side')return plate(0,3,16,13,copper,copper)+rail(0,3,16,2,iron);
  if(key==='depot_side')return wooden(0,5,16,11);
  if(key==='depot_top')return plate(1,0,14,16,iron,steel)+box(5,4,6,7,iron,-22);
  if(key==='deployer')return rail(0,0,4,13,'c1a05c')+rail(4,1,6,7,'cbad68')+rail(0,8,4,2,'e0bd81');
  if(key==='mixer_base_side')return wooden(0,0,16,14)+rail(0,0,16,2,steel);
  if(key==='mixer_head')return rail(0,0,11,2)+rail(0,8,11,2)+rail(0,2,2,6)+rail(9,2,2,6)+
    rail(12,0,2,14,steel)+rail(15,0,1,7,steel);
  if(key==='mechanical_press_head')return rail(1,0,10,4,iron)+plate(1,5,10,10,iron,black)+box(3,7,6,6,iron,-17);
  if(key==='mechanical_press_pole')return timber(0,0,10,16)+rail(10,0,6,12,steel)+rail(0,0,10,2,steel)+
    rail(0,7,10,2,steel)+rail(0,14,10,2,steel)+stud(13,5,1.2,iron);
  if(key==='mechanical_press_side')return wooden(0,0,16,14);
  if(key==='mechanical_arm_side')return rail(0,0,16,6,brass)+box(5,0,6,6,brass)+stud(8,3,1,brass);
  if(key==='pinion')return wooden(0,0,16,8)+line(0,8,16,4,black)+rail(6,8,2,8,steel)+rail(8,12,6,4,steel);
  if(key==='rotation_speed_controller')return wooden(1,0,14,16,brass,dark,0)+hub(8,4,3.8,iron);
  if(key==='rotation_speed_controller_top')return rail(0,0,6,16,brass)+rail(10,0,6,16,brass)+line(6,1,4,14,black);
  if(key==='weighted_ejector_inner')return plate(1,1,14,14,black,iron)+rail(6,5,4,10,oak);
  if(key==='weighted_ejector_top')return plate(1,0,14,16,iron,steel)+box(5,3,6,6,iron,-20);
  if(key==='whistle_particle')return rail(3,0,10,16,brass)+line(4,12,8,3,'522219');
  throw Error('Missing fitting '+key);
}

module.exports=function fixtures(add) {
  for(const type of ['andesite','brass','copper','glass','train'])for(const side of ['bottom','side','top']) {
    const opaque=side==='bottom'&&['andesite','copper'].includes(type);
    add(type+'_door_'+side,ctx=>door(parts(ctx),type,side),opaque?'opaque':'cutout');
  }
  register(add,fittings,['axis','axis_top','cogwheel_axis','pole_end','girder_pole','girder_pole_side','basin_canal',
    'andesite_belt_cover','brass_belt_cover','bell_frame','bell_frame_side','bracket_metal','bracket_wooden',
    'bracket_plate_metal','bracket_plate_wooden','rotation_speed_controller_bracket','copycat_base','ladder_andesite',
    'ladder_brass','ladder_copper','ladder_andesite_hoop','ladder_brass_hoop','ladder_copper_hoop','fan_casing',
    'fan_blades','flap_display_top','flap_display_side','net','item_drain_top','waterwheel_metal','glass_fluid_pipe',
    'item_drain_side','depot_side','depot_top','deployer','mixer_base_side','mixer_head','mechanical_press_head',
    'mechanical_press_pole','mechanical_press_side','mechanical_arm_side','pinion','rotation_speed_controller',
    'rotation_speed_controller_top','weighted_ejector_inner','weighted_ejector_top','whistle_particle']);
  add('girder_pole_side_connected',ctx=>{
    const {connected,rail,steel,iron,stud}=parts(ctx);
    return connected(ctx.sheet,'vertical',mask=>rail(4,0,8,16,iron)+
      (mask&1?'':rail(4,0,8,2,steel)+stud(8,3))+(mask&4?'':rail(4,14,8,2,steel)+stud(8,13)));
  },'cutout');
};
