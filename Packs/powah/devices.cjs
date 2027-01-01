'use strict';
// The small machine parts use several unrelated islands on a single block texture.
module.exports=function devices(use,name,accent,frame) {
  const {move,rectangle,polygon,shade,group,bevel}=use('core');
  const {bolt,tube,disk,corners,strap}=use('hardware');
  const {plate,pane,eye,repeat,radial,inset,power,scale,sheen}=use('decor/instruments');
  const {compose,ripples}=use('surface');
  const shell='36343f',recess='1b1923',metal='56545f',pale='a4a2ab';
  const hoses=(x,y,w,h,c)=>move(x,y,group('translate(0 '+h+') rotate(-90)',tube(0,0,h,w,c,32)));
  const hollow=(body,x,w)=>compose({body,mask:'M'+x+' '+x+'h'+w+'v'+w+'h-'+w+'Z',reverse:true});
  const grill=(lit,x,y,h)=>pane(x-2,y-2,12,h+4,shell,3,-26)+bevel(x,y,8,h,4,1,'0e0b15')+
    (lit?bevel(x+1,y+2,6,h-4,3,1,'f87312',45)+bevel(x+2,y+8,4,h-16,2,1,'ffc731'):'');
  const jack=(x,y,r,c)=>disk(x,y,r,shell,8,-32)+eye(c,x,y,r*.73);

  if(name.includes('uraninite_ore')) {
    const deep=name.startsWith('deepslate');
    const count=name.endsWith('_dense')?13:name.endsWith('_poor')?4:8;
    const host=use('rock')({color:deep?'47434d':'807b79',count:18});
    return use('ore')({host,color:'15964c',glint:'6aff83',count,scale:count===4?.64:count===8?1:1.17,seed:91});
  }
  if(name==='raw_uraninite_block')return use('granular')({segmented:true,color:'119858',stones:27,depth:47});
  if(name==='dry_ice')return use('rock')({color:'d2e9f1',depth:17,count:14})+sheen('ffffff',.38);
  if(name==='energized_steel_block') {
    return plate('c19458')+repeat(3,i=>strap(8,9+37*i,112,34,'dcbb83',39,.38+i*.18))+
      corners('ffdf92',5,9);
  }
  if(name.endsWith('_crystal_block')||name==='uraninite_block') {
    const c=accent||'12cf6a';
    const glow=shade(c,frame*20+13);
    const mark=accent?scale(.87,power(shade(c,frame*9-57))):radial(3,polygon(
      [[56,47],[48,28],[62,24],[82,31],[72,48]],'116241'))+disk(64,64,11,'116241',6);
    return plate(shade(c,-35))+inset(c,107)+bevel(17,17,94,94,16,11,glow,54)+
      polygon([[34,23],[65,23],[27,62],[27,31]],'fffad9',.44)+mark;
  }
  if(name.endsWith('_ov'))return pane(0,0,32,32,accent,5)+pane(32,0,48,48,accent,6)+
    bevel(39,7,34,34,6,4,shade(accent,17))+hoses(0,56,112,8,shade(accent,-27));
  if(name==='player_transmitter'||name==='player_transmitter_wall') {
    const w=name.endsWith('wall')?128:96;
    return pane(0,0,w,64,shell)+jack(16,16,13,metal)+strap(34,9,w-44,15,recess,25)+
      strap(9,42,w-18,14,metal,28)+pane(0,64,32,32,recess,4);
  }
  if(name==='player_transmitter_core')return plate(metal)+pane(0,0,112,112,shell,7,-20)+
    scale(.875,radial(4,strap(18,16,79,9,recess,22))+jack(64,64,38,recess),56,56);
  if(name.startsWith('player_transmitter_')&&name.endsWith('_var')) {
    return plate(shell)+pane(0,0,64,64,shell)+pane(16,16,32,32,accent,4)+eye(shade(accent,34),32,32,13)+
      pane(0,64,64,64,shell)+pane(80,64,32,32,'aac5b6',4)+tube(112,64,16,64,'718b74',24);
  }
  if(name==='ender_gate')return pane(0,0,64,64,'0e424c')+pane(16,16,32,32,'134f51',3,-32)+
    pane(64,0,64,64,'11393b')+jack(96,32,24,'1b7775');
  if(name==='energizing_orb_glass') {
    // The unused legacy window has a faint inner edge and a brighter outside lip.
    return repeat(3,i=>{
      const x=4*i,w=128-2*x;
      const rail=pane(x,x,w,w,'cdc9d5',4);
      return compose({body:hollow(rail,x+4,w-8),opacity:[103,79,22][i]/255});
    });
  }
  if(name==='energizing_orb_base')return pane(0,0,88,96,shell)+disk(44,44,35,recess,8,-26)+
    disk(44,44,29,'3c3942',8)+strap(3,83,82,10,metal,31);
  if(name==='energizing_orb')return pane(0,0,64,64,shell)+pane(16,16,32,32,pale,4)+
    pane(64,0,24,24,shell,3)+pane(0,64,64,48,recess,4)+pane(64,64,64,64,shell)+disk(96,96,25,metal,8);
  if(name==='energizing_rod')return pane(0,0,28,24,shell,3)+rectangle(4,24,24,4,recess)+
    pane(28,0,24,40,recess,4)+strap(29,15,22,7,shell,15)+pane(56,56,72,72,'d7d3ed',7)+eye('fffbff',92,92,30);
  if(name.startsWith('energizing_rod_')&&name.endsWith('_gem')) {
    return tube(0,0,24,48,accent,44)+repeat(2,i=>pane(0,12+i*18,24,6,shade(accent,-63),2));
  }
  if(name.startsWith('energy_cable_')) {
    const cable=tube(0,0,24,48,shell,26)+tube(9,0,6,48,accent,19);
    return pane(0,0,32,32,shell,4)+eye(accent,16,16,10)+move(0,38,cable)+
      group('translate(40 24) rotate(-90)',cable)+pane(32,32,32,32,accent,4)+disk(48,48,10,shade(accent,32),8);
  }
  if(name==='energy_cell_core')return pane(16,16,80,80,metal)+disk(56,56,32,'76737d',8,-24);
  if(name==='ender_cell_core')return plate('17d4b1')+radial(4,bolt(15,15,9,'1ca884'))+eye('90fee7',64,64,44);
  if(name.startsWith('energy_cell_')||name.startsWith('ender_cell_')) {
    const ender=name.startsWith('ender');
    const rails=radial(4,strap(8,8,112,16,ender?'1d434e':'454452',24)+
      strap(41,26,46,8,recess,21)+bolt(17,16,5,metal)+
      (ender?repeat(4,i=>pane(39+13*i,9,10,12,['136062','229e96','4aebcf','1d8f84'][(i+frame)%4],2)):''));
    return plate(recess)+inset(shell,96)+rails+disk(64,64,34,recess,8,-24)+jack(64,64,25,accent);
  }
  if(name==='energy_discharger_comps')return plate(metal)+pane(0,0,64,64,pale)+
    repeat(2,i=>strap(1,9+i*37,62,9,'787a84',29))+tube(80,0,48,96,'645e68',34);
  if(name==='energy_discharger_side')return plate(shell)+inset('3f414c',85)+
    radial(4,bolt(13,12,6,metal))+scale(.72,power(recess));
  if(name==='energy_hopper_side')return pane(0,0,96,128,'41383c')+tube(48,0,32,128,'514448',21)+jack(64,64,18,pale);
  if(name==='energy_hopper_back')return plate('43393d')+inset('362e31',90)+jack(64,64,18,pale)+corners(metal);
  if(name==='energy_hopper_pointer')return plate(pale)+pane(0,0,96,96,'aeacb1')+pane(16,16,64,64,pale,7,-25)+
    disk(48,48,19,metal,8,-28)+disk(48,48,12,recess,8);
  if(name==='magmator_top')return hollow(plate(shell)+inset(recess,106)+corners(metal,6,11),24,80);
  if(name==='magmator_face_lit'||name==='magmator_face_unlit')return pane(8,0,112,96,shell,6)+
    pane(0,96,128,32,recess)+strap(10,105,108,14,shell,28)+
    bolt(20,13,6,metal)+bolt(108,13,6,metal)+repeat(4,i=>grill(name.endsWith('_lit'),32+[0,16,40,56][i],24,40));
  if(name==='magmator_inside')return plate('17151e')+inset('211e23',88);
  if(name==='magmator_side')return plate('423338')+radial(4,strap(8,9,96,20,'573e3a',21))+
    disk(64,64,36,'31242c',8,-20)+bolt(64,64,17,'68544b');
  if(name==='furnator_top')return plate(shell)+inset('38363e',102)+corners(metal);
  if(name==='furnator_side')return plate(shell)+inset('413f47',94)+corners(metal)+
    repeat(3,i=>grill(false,40+i*20,40,47));
  if(name==='furnator_face')return plate(shell)+strap(10,11,108,25,metal,20)+
    pane(17,46,94,78,metal,6,-27)+bolt(20,21,6,pale)+bolt(108,21,6,pale);
  if(name==='furnator_lit'||name==='furnator_unlit') {
    const hot=name==='furnator_lit';
    return rectangle(0,0,128,128,'080610')+repeat(4,i=>{
      const x=24+[0,24,48,72][i],y=56+((i+frame)%3)*5;
      return bevel(x,56,8,64,4,2,hot?'bd3d09':'211f24',22)+(hot?
        bevel(x+1,y,6,119-y,3,1,'ff8312')+polygon([[x+2,114],[x+3,y+7],[x+6,102],[x+5,116]],'ffd83a'):'');
    });
  }
  if(name.endsWith('_frame')&&name.startsWith('solar_panel_')) {
    return plate(shell)+inset(recess,76)+radial(4,strap(32,28,64,8,metal,21))+radial(4,bolt(32,32,10,accent));
  }
  if(name==='solar_panel_top'||name==='solar_panel_starter_top')return use('electrical')({
    circuit:'solar',color:'293853',trim:'202533',accent:name.includes('starter')?'253143':'153c70',depth:21});
  if(name==='thermo_generator_starter_heater')return ripples('dc5511',36,7,.74);
  if(name==='thermo_generator_heater')return pane(0,0,128,56,recess,4)+repeat(2,i=>
    move(72*i,0,pane(0,0,56,56,shell,4)+repeat(3,j=>tube(8+j*14,8,11,40,metal,25))))+hoses(0,64,128,16,'64626d');
  if(name.startsWith('thermo_generator_')&&name.endsWith('_core'))return pane(8,8,112,112,recess)+
    tube(8,64,112,56,shade(accent,-44),45)+hoses(8,55,112,9,metal);
  if(name.startsWith('thermo_generator_')&&name.endsWith('_top')) {
    // The outer two UV units become the centre braces as well as the bottom crosspiece.
    return rectangle(0,0,128,128,shell)+radial(4,rectangle(0,5,128,6,'43424d'))+
      inset(recess,96)+pane(29,29,70,70,shade(accent,-55),6)+eye(accent,64,64,30);
  }
  throw Error('Unknown Powah device '+name);
};
