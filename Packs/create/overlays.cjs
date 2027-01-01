'use strict';
const {parts,register}=require('./parts.cjs');

function controls(t,key) {
  const {plate,stud,line,box,facet,rail,lamp,rod,wooden,rim,round,hub,drum,timber,place,grid,gel,
    copper,oak,brass,iron,steel,black,off,on,violet,turn,polygon,rectangle,rolled,dark,shade,clip}=t;
  const active=key.endsWith('_powered')||key.endsWith('_on');
  if(key.startsWith('fluid_chute_'))return plate(2,4,12,9,iron,black)+lamp(5,5,6,2,active);
  if(key==='analog_lever')return wooden(0,0,14,6,steel,oak,0)+lamp(3,6,8,2,false)+
    rail(3,8,8,2,steel)+plate(2,10,10,6,iron,steel);
  if(key.startsWith('cart_assembler_side_'))return wooden(1,1,14,14,iron,dark)+lamp(5,1,6,4,active)+
    box(5,5,6,5,steel)+stud(8,7.5,1.2,iron);
  if(key==='chute_smart_top')return rim(0,0,16,16,brass)+rim(1,1,14,14,brass);
  if(key.startsWith('clipboard_model_')) {
    let body=wooden(0,0,11,16,dark)+box(2,1,8,14,'edcd94')+rail(4,0,4,2,steel)+rail(12,0,4,1,steel);
    if(key.endsWith('filled'))for(const y of [5,7,9])body+=line(3,y,1,1,oak)+line(5,y,4,0.7,oak);
    return body;
  }
  if(key.startsWith('content_observer')) {
    if(key.includes('inner'))return rim(0,0,16,16,brass)+lamp(1,0,14,1,active)+lamp(0,1,1,13,active)+
      lamp(15,1,1,13,active);
    return rail(0,8,16,1,brass)+lamp(2,8,12,1,active)+wooden(0,10,16,6,brass,dark,0)+lamp(3,10,10,2,active);
  }
  if(key.startsWith('controller_rail')) {
    let body='';
    const overlay=key.endsWith('tint'),base=key.endsWith('base');
    if(!overlay) {
      for(const y of [1,6,13])body+=rail(1,y,14,y===6?4:2,oak);
      body+=plate(4,3,8,10,oak,brass);
      for(const x of [2,11])body+=rail(x,0,3,16,steel)+rail(x+1,0,1,16,brass);
    }
    const tone=overlay?'ededed':active?on:off;
    if(base) {
      const holes=[3,8].map(y=>'M48 '+((y+1)*8)+'l16 -8 16 8v24l-16 -12 -16 12Z').join('');
      const cut='<path clip-rule="evenodd" d="M0 0H128V128H0Z'+holes+'"/>';
      return '<defs><clipPath id="arrows">'+cut+'</clipPath></defs><g clip-path="url(#arrows)">'+body+'</g>';
    }
    for(const y of [3,8]) {
      body+=facet([[6,y+1],[8,y],[10,y+1],[10,y+4],[8,y+2.5],[6,y+4]],tone)+
        facet([[6,y+1],[8,y],[10,y+1],[8,y+0.8]],shade(tone,26));
    }
    return body;
  }
  if(key.startsWith('copper_redstone_plate')) {
    let body=plate(1,0,14,16,copper,copper);
    for(let i=0;i<4;i++)body+=turn(90*i,lamp(7,i%2?1:0,2,1,active));
    return body;
  }
  if(key==='crafter_thingies')return plate(0,0,6,6,brass,brass)+rim(6,0,6,6,black)+
    rail(12,0,4,6,iron)+facet([[12,0],[16,3],[12,6]],steel)+plate(0,6,16,8,iron,black);
  if(key==='creative_motor')return place(0,0,10,10,grid())+box(10,0,6,6,violet)+round(13,3,1.5,'b87aba')+
    rail(10,6,6,4,iron)+rail(0,10,16,3,violet)+rail(0,14,16,2,violet);
  if(key.startsWith('factory_panel')) {
    const packager=key.endsWith('mode');
    return rim(0,0,8,8,packager?iron:brass)+rim(1,1,6,6,packager?'435572':brass)+box(9,1,6,6,'e6dfc9')+
      plate(0,8,8,7,iron,black)+(packager?box(11,11,4,4,brass):round(10,9,1.5,'7bb355')+
        round(12,9,1.5,'9b312a')+round(14,9,1.5,'ede6d3'));
  }
  if(key==='froggles')return rail(0,1,8,2,dark)+rail(0,5,12,2,dark)+rail(4,4,4,4,brass)+
    plate(0,8,4,6,'338989',brass)+plate(8,8,4,6,'338989',brass)+rail(4,12,12,2,dark)+
    rail(0,14,5,2,dark)+rail(7,14,9,2,brass);
  if(key==='hat_test')return rail(0,3,16,2,dark)+rail(7,2,9,4,brass)+stud(10,4,1.3,'49938b')+
    rail(0,11,16,2,dark)+rail(11,10,2,4,brass)+rail(0,10,1,4,brass);
  if(key==='harvester') {
    let body=round(6,5.5,5.45,iron)+rail(5,1,2,9,'dedfdf')+rail(1,4.5,10,2,'dedfdf')+
      stud(6,5.5,1.3,'e4e8e8')+rail(0,13,16,3,steel);
    for(let x=0;x<16;x+=2)body+=facet([[x,14],[x+0.5,12],[x+2,14]],'e3e2dc');
    return body;
  }
  if(key.startsWith('hatch_'))return plate(2,3,12,11,key.endsWith('closed')?iron:'1b171f',steel)+
    (key.endsWith('closed')?rail(5,5,6,1,steel):'');
  if(key==='hose')return plate(0,2,9,7,copper,copper)+plate(0,9,10,7,'4d2220',copper)+rail(12,0,4,16,black)+
    rail(12,10,4,2,steel);
  if(key==='nixie_tube')return line(0,1,12,9,'c78e76',0.37)+line(6,0,6,1,'c78e76',0.37)+
    line(0,0,2,1,'c78e76',0.12)+facet([[1,8],[6,0],[9,0],[3,8]],'fff4de',0.21)+
    rail(0,10,12,2,dark)+rail(0,12,6,1,dark)+rail(6,6,6,4,dark)+rail(7,13,5,3,dark);
  if(key.startsWith('packager_iris')) {
    let body=plate(1,1,14,14,'11101a',steel);
    if(key.endsWith('closed'))for(let i=0;i<6;i++)body+=turn(60*i,
      facet([[7,7],[5,2.4],[10.6,2.4],[12.8,5.8],[9,7.7]],shade(iron,8*i-20))+
      facet([[7,7],[5,2.4],[5.5,2.4],[7.7,7.1]],black));
    return body;
  }
  if(key==='packager_particle'||key==='repackager_particle')return rim(0,0,16,16,steel)+
    rail(1,1,14,2,steel)+rail(2,12,12,2,key.startsWith('re')?oak:'4e5b78')+rail(0,14,16,2,iron);
  if(key==='placard')return plate(0,0,12,12,'e7dfcd',oak)+rail(12,0,4,12,iron)+rail(0,13,12,3,iron)+
    rail(13,13,3,3,iron);
  if(key==='pulley_magnet')return plate(0,0,10,12,iron,steel)+rail(0,12,16,2,iron)+
    rail(0,14,10,1,iron)+rail(12,0,4,12,oak);
  if(key.startsWith('redstone_antenna'))return rail(1,0,1,10,dark)+rail(11,0,1,10,dark)+round(6.5,2.5,2.5,'dcdbd7')+
    (active?round(1.5,1.5,1.6,on)+round(11.5,1.5,1.6,'e9dfc6'):'');
  if(key.startsWith('redstone_requester_'))return plate(0,2,16,14,'3e4861',steel)+lamp(3,12,10,2,active);
  if(key==='schematic_table_side')return timber(0,0,16,5)+rail(0,2,16,1,'4a436f')+
    box(0,5,14,8,steel)+rail(0,13,16,3,steel);
  if(key==='schematic_table_top')return wooden(0,2,16,12,dark);
  if(key==='schematicannon')return drum(0,0,12,8,steel)+plate(0,8,8,8,black,iron);
  if(key==='smart_pipe_1')return plate(3,3,10,10,copper,brass);
  if(key==='smart_pipe_2')return rail(0,0,6,7,copper)+rail(7,0,9,8,brass)+rail(0,8,8,8,copper)+plate(8,8,8,8,brass,oak);
  if(key==='smart_pipe_3')return box(3,3,10,10,'743324',-22);
  if(key==='spout_nozzle')return rail(4,0,8,4,copper)+drum(4,4,8,10,'383332')+rail(5,14,6,2,black);
  if(key.startsWith('sticker_side')) {
    let body=plate(0,8,16,8,iron,steel)+lamp(7,12,2,2,active);
    for(const side of [false,true]) {
      const brace=facet([[0,0],[2,0],[9,7],[7,10],[0,4]],'868379')+
        facet([[0,3],[7,9],[4,12],[0,10]],iron)+stud(2,3,1.3,steel);
      body+=side?t.group('translate(128 0) scale(-1 1)',brace):brace;
    }
    return body;
  }
  if(key.startsWith('stock_link_'))return plate(1,1,5,14,'4b5066',steel)+lamp(2,4,3,8,active);
  if(key==='track_assembly_overlay') {
    let body='';
    for(let y=0;y<14;y+=5)body+=rail(0,y,6,4,'e7e7e7')+facet([[6,y],[11,y+2],[6,y+4]],'b8b9c1');
    return body;
  }
  if(key.startsWith('track_')||key==='observer_indicator') {
    let body=plate(1,1,14,14,iron,'66636a');
    if(key==='observer_indicator')return body+box(4,4,8,8,iron,-23);
    const arrow=facet([[4,9],[8,5],[12,9],[11,10],[8,7],[5,10]],steel);
    if(key.includes('dual'))body+=t.move(0,-13,arrow)+turn(180,t.move(0,-13,arrow));
    else body+=key.includes('station')?rail(5,4,6,1,steel)+t.move(0,14,arrow):arrow;
    return body;
  }
  if(key.startsWith('valve_')) {
    const open=key.endsWith('open');
    return plate(2,2,12,12,'f3e1c0',oak)+rail(7,3,2,10,open?off:on)+rail(3,7,10,2,open?'6db657':'263826')+
      round(8,8,1.7,copper);
  }
  throw Error('No control '+key);
}

module.exports=function overlays(add) {
  register(add,controls,['analog_lever','fluid_chute_powered','fluid_chute_unpowered','cart_assembler_side_off',
    'cart_assembler_side_on','chute_smart_top','clipboard_model_blank','clipboard_model_filled','content_observer',
    'content_observer_inner','content_observer_inner_powered','content_observer_powered','controller_rail',
    'controller_rail_base','controller_rail_powered','controller_rail_tint','copper_redstone_plate',
    'copper_redstone_plate_powered','crafter_thingies','creative_motor','factory_panel','factory_panel_packager_mode',
    'froggles','harvester','hat_test','hatch_closed','hatch_open','hose','nixie_tube','observer_indicator',
    'packager_iris_closed','packager_iris_open','packager_particle','placard','pulley_magnet','redstone_antenna',
    'redstone_antenna_powered','redstone_requester_powered','redstone_requester_unpowered','repackager_particle',
    'schematic_table_side','schematic_table_top','schematicannon','smart_pipe_1','smart_pipe_2','smart_pipe_3',
    'spout_nozzle','sticker_side','sticker_side_powered','stock_link_powered','stock_link_unpowered',
    'track_assembly_overlay','track_signal_dual_indicator','track_signal_indicator','track_station_indicator',
    'valve_closed','valve_open']);
  for(const [name,color] of [['signal_glow','e82020'],['signal_glow_2','f2bc25'],['signal_glow_3','f7f7ff']]) {
    add(name,ctx=>{
      const {line}=parts(ctx);
      return line(0,1,2,1,color,0.93)+line(3,0,6,6,'b1adb8',0.19)+line(10,0,6,6,color,0.46)+
        line(3,7,6,9,'b1adb8',0.16)+line(10,7,6,9,color,0.44);
    },'translucent');
  }
};
