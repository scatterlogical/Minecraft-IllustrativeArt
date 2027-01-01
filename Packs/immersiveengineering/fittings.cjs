'use strict';

function connector(t,key) {
  const {iron,steel,black,oak,polished,red,amber,brass,blue,enamel,green,glass,cream,dark,copper,rail,wood,
    drum,plate,panel,stud,lamp,socket,dial,grille,line,ribs,opacity}=t;
  const {beam,wiring}=require('./foundry.cjs').details(t);
  const redstone=(x,y)=>plate(x,y,4,4,amber)+lamp(x+2,y+2,1.6,'8b0f10');
  if(key==='balloon')return ribs(0,0,16,14,4,cream)+wood(12,6,4,8)+rail(0,14,16,2,iron);
  if(key==='metal2_floodlight_glass')return opacity(0.5,plate(2,2,12,12,'dcac58'));
  if(key==='breaker_switch')return panel(0,0,8,10)+rail(8,0,4,10,iron)+plate(12,0,4,5,steel)+
    lamp(10,5,1.2)+rail(12,5,4,5,copper)+ribs(0,10,11,6,2,iron,false);
  if(key==='connector_bundled') {
    let body=redstone(0,0)+redstone(4,0)+rail(8,0,2,12,enamel)+drum(10,0,6,12,steel)+rail(2,10,8,1,polished);
    const wires=['bca870','dd714a','b55669','689956','4181be','cb914c','6d4f96','d2d4aa'];
    for(let x=0;x<16;x++)body+=rail(x,12,1,4,wires[x%8]);
    return body;
  }
  if(/^(connector|relay)_(lv|mv|hv)$/.test(key)) {
    const relay=key.startsWith('relay'),high=key.endsWith('hv');
    const ceramic=relay?(high?'27725f':'af7259'):dark;
    const insulator=drum(0,4,4,12,ceramic)+drum(4,4,6,10,ceramic)+drum(10,4,6,8,ceramic)+
      rail(4,9,6,1,ceramic)+rail(10,9,6,1,ceramic);
    return ribs(0,0,16,4,4,iron)+(relay&&high?opacity(0.78,insulator):insulator);
  }
  if(key==='connector_probe')return wood(0,0,6,8)+lamp(4,2,1.2,red)+redstone(6,0)+rail(6,4,4,4,oak)+
    opacity(0.12,plate(10,0,6,8,glass))+rail(0,8,6,8,'4a6741')+wiring([[1,13],[3,13],[3,9]])+
    rail(6,8,3,8,copper)+opacity(0.12,plate(9,8,7,8,glass));
  if(key==='connector_redstone')return redstone(6,1)+redstone(10,1)+rail(2,7,12,1,blue)+
    rail(5,5,6,5,steel)+plate(3,8,10,8)+panel(5,10,6,6,steel,polished,false)+stud(8,13,1)+lamp(15,15,1,red);
  if(key==='connector_structural')return rail(0,0,16,4)+rail(0,4,4,12,iron)+rail(8,4,12,4,iron)+
    ribs(8,8,4,8,2,iron)+rail(16,8,4,8)+panel(0,16,10,6)+panel(10,16,10,6)+panel(16,22,8,8)+
    panel(8,22,8,8)+panel(0,22,8,8)+beam(0,30,32,2);
  if(key==='energy_meter')return plate(0,0,6,10,brass)+dial(3,7,2.88)+rail(0,0,6,4,brass)+plate(0,10,6,8,iron)+
    drum(6,0,10,18,steel)+lamp(11,14,1.7,green)+beam(0,18,16,6)+lamp(8,23,1.4,red)+
    wood(16,0,10,16)+wood(0,24,9,8)+panel(16,16,16,16)+rail(12,24,4,8,iron)+lamp(15,25,0.93);
  if(key==='redstone_breaker')return panel(0,0,16,9)+plate(0,9,10,9,iron)+panel(0,18,16,10)+
    drum(16,0,4,15,dark)+drum(20,7,6,9,dark)+drum(26,5,6,11,dark)+rail(28,0,4,5)+
    panel(19,16,13,8)+lamp(26,23,1.2,red);
  if(key==='redstone_state_cell')return redstone(0,0)+redstone(4,0)+drum(8,0,6,10,oak)+
    opacity(0.48,rail(0,4,4,8,glass))+
    ribs(4,4,4,6,4,iron)+rail(0,5,1,5,blue);
  if(key==='redstone_switchboard')return panel(0,0,12,12,glass,iron,false)+panel(0,12,12,12,glass,iron,false)+
    line([[7,6],[9,6],[10,7]],0.79,iron)+grille(12,0,6,12,4)+panel(12,18,12,6)+
    redstone(18,0)+redstone(18,4);
  if(key==='redstone_timer')return redstone(0,0)+redstone(4,0)+opacity(0.48,rail(0,4,5,2,glass))+
    rail(0,6,5,2,iron)+rail(5,4,5,4,iron)+panel(10,0,6,8)+
    plate(0,8,4,4,cream)+plate(0,12,4,4,cream)+rail(6,8,10,8,copper)+line([[6,12],[12,12],[12,10],[16,10]],
      1.1,enamel)+lamp(8,6,2,cream);
  if(key==='siren')return rail(0,0,8,8,iron)+panel(0,8,8,8,black,steel,false)+socket(4,12,3.5,iron)+
    drum(8,4,6,12,dark)+redstone(8,0)+redstone(12,0);
  if(key==='transformer'||key==='transformer_hv') {
    const high=key.endsWith('hv');
    return drum(0,0,16,32,iron)+beam(0,4,16,4)+beam(0,24,16,4)+rail(18,0,14,4,steel)+
      drum(18,4,8,10,oak)+drum(26,4,6,10,dark)+grille(16,13,10,17,5,polished)+
      rail(18,27,6,2,brass)+(high?rail(17,22,8,2,enamel):'');
  }
  if(key==='transformer_post') {
    let body=wood(32,0,16,28,dark)+beam(0,24,42,7);
    for(let i=0;i<4;i++)body+=drum(i*8,0,8,24,iron)+stud(i*8+4,9,0.9)+stud(i*8+4,20,0.9);
    return body;
  }
}

function devices(t,key) {
  const {iron,steel,black,oak,polished,amber,brass,blue,enamel,glass,copper,rail,wood,drum,plate,panel,stud,
    lamp,socket,dial,fill,facet,grille,line,ribs,opacity,navy,planked}=t;
  const {beam,wiring,terminals}=require('./foundry.cjs').details(t);
  const active=key.endsWith('_on');
  if(key==='blast_furnace_preheater')return require('./foundry.cjs').thermal(t,key);
  if(key==='charging_station')return plate(0,0,12,12,copper)+socket(6,6,3.4,amber,false)+
    rail(12,0,10,12,iron)+rail(22,0,4,9,steel)+opacity(0.48,rail(26,0,2,5,glass))+rail(26,5,2,1,steel)+
    rail(24,2,2,4,blue)+wood(0,12,12,20,oak,0)+
    lamp(6,20,2.7)+plate(12,12,10,8,steel)+plate(12,20,10,8,iron)+lamp(16,24,1.5)+
    rail(10,28,6,4,oak)+opacity(0.4,plate(22,22,10,10,glass));
  if(key==='cloche')return opacity(0.31,plate(0,0,9,26,glass)+fill(9,12,1,3,glass)+rail(10,6,3,8,glass))+
    facet([[1,10],[1,7],[6,1],[6,4]],'ffffff',0.33)+rail(0,31,8,1,oak)+panel(10,0,6,6)+lamp(13,3,1.4)+
    rail(10,14,3,2,enamel)+rail(13,6,3,10,enamel)+panel(16,0,8,10)+
    plate(24,3,8,8,black)+plate(26,0,4,3)+lamp(28,1.6,1.5)+wood(13,11,19,21)+
    panel(20,17,8,8)+socket(24,21,2.7,steel)+lamp(24,16,1.2,blue);
  if(key==='coresample_drill') {
    let body=ribs(0,4,12,8,3,copper,false)+terminals(0,12,amber)+terminals(0,28,steel)+beam(0,44,16,4)+
      rail(16,12,8,30)+lamp(19,39,3.1);
    for(let y=0;y<48;y+=16)body+=panel(24,y,16,16)+line([[26,y+2],[38,y+14]],1.6,black)+
      line([[38,y+2],[26,y+14]],1.6,black)+stud(32,y+8,1.1);
    return body;
  }
  if(key.startsWith('electric_lantern'))return rail(0,0,10,20,black)+beam(0,14,10,4,iron)+
    plate(10,0,8,10,black)+lamp(14,1,1.1)+t.lanternGlass(10,10,8,7,true,true)+
    t.lanternGlass(18,10,8,7,active,true);
  if(key.startsWith('floodlight'))return panel(0,0,14,14)+plate(14,0,10,12,iron)+rail(24,0,8,18,steel)+
    rail(14,12,10,7,iron)+plate(24,12,8,7,active?'fff4da':steel)+drum(0,14,10,18,iron)+
    panel(10,14,9,13)+rail(0,29,12,3,steel)+lamp(6,16,1.6,active?amber:iron)+
    opacity(0.5,plate(20,20,12,12,active?'ffe0a1':'dda04c'));
  if(key==='fluid_pipe')return panel(0,0,16,16,steel,polished)+drum(16,0,8,16,polished)+
    drum(24,0,8,16,polished)+plate(2,16,14,16)+socket(10,22,6.7,steel)+rail(2,28,14,4,steel)+
    ribs(16,16,16,16,2,steel)+stud(28,28,3.2);
  if(key==='fluid_pump_top')return plate(3,0,10,10,navy)+lamp(8,5,1.8)+ribs(3,10,10,13,4,navy)+
    rail(0,23,16,4,polished);
  if(key.endsWith('_turret')) {
    const chem=key.startsWith('chem');
    let body=terminals(0,0,blue)+beam(0,16,16,3)+panel(0,19,16,13)+dial(13,21,2.6)+wood(0,32,16,19)+
      panel(4,38,8,9)+rail(16,0,6,18,iron)+rail(22,0,10,18,brass)+drum(32,0,8,22,iron)+
      grille(32,0,8,10,3,steel)+plate(16,18,16,14,brass)+socket(20,22,4,iron)+wood(16,26,16,6,oak,0)+
      ribs(30,22,10,10,4,iron)+plate(16,32,24,14,steel)+rail(16,37,24,2,iron)+lamp(25,35,1.7)+
      rail(16,46,18,8,polished);
    if(chem)body+=rail(16,0,16,12,navy)+rail(20,0,3,8,enamel)+rail(27,0,3,4,enamel)+grille(26,38,14,8,3)+
      rail(23,8,4,4,steel)+socket(29,10,1.92,polished);
    else body+=ribs(24,6,8,12,3,iron)+rail(32,16,8,4,copper)+beam(16,38,12,8)+beam(28,38,12,8)+
      rail(20,0,7,2,steel)+rail(20,2,5,3,steel)+rail(20,5,5,3,steel)+plate(25,2,3,3,steel)+
      socket(26.5,3.5,1.36,polished);
    return body;
  }
  if(key==='teslacoil')return planked(16,0,16,19,oak,brass)+lamp(24,11,3)+ribs(1,3,12,4,2,polished,false)+
    ribs(5,7,8,6,3,copper)+rail(13,3,3,10,oak)+plate(0,13,8,6,polished)+lamp(5,16,1.6)+
    plate(8,13,8,6,brass)+ribs(9,19,11,10,3,polished,false)+panel(20,19,12,12);
}

module.exports=function fittings(add,atlas) {
  atlas('connector',connector,{
    16:['balloon','breaker_switch','connector_bundled','connector_hv','connector_lv','connector_mv',
      'connector_probe','connector_redstone','redstone_state_cell','redstone_timer','relay_hv','relay_lv',
      'relay_mv','siren'],24:['redstone_switchboard'],
    32:['connector_structural','energy_meter','redstone_breaker','transformer','transformer_hv'],
    48:['transformer_post']
  });
  const glass='connector/metal2_floodlight_glass';
  add(glass,t=>t.assembly(glass,connector(t,'metal2_floodlight_glass')),'translucent');
  atlas('metal_device',devices,{
    32:['charging_station','cloche','electric_lantern','electric_lantern_on','floodlight','floodlight_on',
      'fluid_pipe','fluid_pump_top','teslacoil'],
    64:['blast_furnace_preheater','coresample_drill','gun_turret','chem_turret']
  });
};
