'use strict';

function scaffold(t,type,key) {
  const {wood,oak,dark,rail,stud,line,shade,iron,steel}=t;
  const color=type==='wooden'?oak:type==='steel'?iron:'aac1c2';
  if(key.startsWith('open'))return rail(0,0,1,16,color)+rail(15,0,1,16,color)+
    (key==='open_sides'?'':rail(0,0,16,1,color))+(key==='open'?rail(0,15,16,1,color):'');
  const frame=rail(0,0,2,16,color)+rail(14,0,2,16,color)+rail(0,0,16,2,color)+rail(0,14,16,2,color);
  if(key==='top_wooden_top')return wood(0,0,16,16,oak,0)+frame;
  if(key==='top_grate_top') {
    let body=frame;
    for(let i=3;i<14;i+=2)body+=rail(i,2,1,12,color);
    for(const y of [5,9])body+=rail(2,y,12,1,color);
    return body;
  }
  let body=frame;
  for(const x of [1,15]) {
    const p=[[x,1],[16-x,15]];
    body+=line(p,2.35,shade(color,-28))+line(p,1.7,color)+line([[x,0.7],[16-x,14.7]],0.38,shade(color,27));
    for(const y of [1,15])body+=stud(x,y,0.65,shade(color,24));
  }
  return body+stud(8,8,1.15,type==='wooden'?dark:steel);
}

function door(t,key) {
  const {wood,oak,dark,rail,iron,steel,brass,stud,plate,satin,cut,facet,rim}=t;
  const metal=key.startsWith('steel'),framed=key.includes('framed'),trap=key.includes('trapdoor');
  const window=!metal&&!framed&&(trap||key.endsWith('_top'));
  const edge=metal||framed?steel:dark;
  let body=metal?satin(0,0,16,16,iron):wood(0,0,16,16,oak);
  if(window) {
    const y=trap?5:4;
    body=cut(0,0,16,y,body)+cut(0,y,4,7,body)+cut(12,y,4,7,body)+cut(0,y+7,16,9-y,body)+
      rim(3,y-1,10,9,dark,12)+facet([[4,y+3],[4,y+2],[6,y],[7,y]],'e4f1ff')+
      facet([[10,y+7],[12,y+5],[12,y+6.5]],'c3e1ea');
  } else if(framed)body+=rail(1,7,14,2,oak);
  else if(metal)body+=plate(2,2,12,12,steel);
  body+=rim(0,0,16,16,edge,10);
  for(const x of [1,15])for(const y of [1,15])body+=stud(x,y,0.51,metal?steel:brass);
  if(trap)return body+rail(5,13.5,6,1.4,edge)+stud(8,14.25,0.78,metal?steel:brass);
  const y=key.endsWith('_top')?3:13;
  return body+rail(0,y,3,1.3,edge)+stud(1,y+0.6,0.54,metal?steel:brass);
}

function support(t,key) {
  const {rail,drum,ribs,wood,oak,iron,steel,panel}=t;
  const wooden=!key.includes('_');
  const color=wooden?oak:key.startsWith('steel')?iron:'94a8ac';
  if(key.endsWith('wallmount'))return wooden?wood(0,0,16,16,oak):
    ribs(0,0,10,6,4,color)+drum(0,6,6,9,color)+ribs(6,6,10,10,4,color)+rail(12,2,4,4,color);
  let body=wooden?wood(0,0,16,32,oak)+wood(9,0,23,8,oak,0):
    ribs(0,0,16,32,4,color)+ribs(9,0,23,8,2,color,false);
  for(const x of [16,24])body+=panel(x,8,8,8,iron,steel)+drum(x,16,8,16,iron);
  return body;
}

function brasswork(t,key) {
  const {iron,steel,black,oak,polished,brass,enamel,dark,copper,rail,drum,plate,panel,stud,facet}=t;
  if(key.includes('post')||key.includes('wallmount'))return support(t,key);
  if(key==='toolbox') {
    let body=panel(0,0,24,21,enamel,dark)+panel(0,21,24,15,enamel,dark)+panel(24,0,24,12,enamel,dark)+
      panel(24,12,24,16,enamel,dark)+panel(32,28,16,18,enamel,dark)+rail(22,36,10,12,steel);
    for(const y of [6,12])body+=plate(2,y,20,5,dark)+rail(4,y+1,16,2,brass);
    for(const [x,y,w,h] of [[0,0,24,21],[0,21,24,15],[24,12,24,16],[32,28,16,18]]) {
      for(const u of [x+1.5,x+w-1.5])for(const v of [y+1.4,y+h-1.4])body+=stud(u,v,1.1,brass);
    }
    return body+plate(30,3,12,6,brass)+plate(31,4,10,4,dark);
  }
  if(key==='lantern')return plate(0,0,8,11,black)+t.lanternGlass(1,1,6,9)+
    drum(8,0,8,15,black)+rail(0,11,8,3,iron)+stud(12,4,1.5,brass);
  if(key.startsWith('cagelamp'))return rail(0,0,10,6,copper)+panel(0,6,10,10)+rail(10,6,2,10,black)+
    drum(12,5,4,11,key.endsWith('_on')?'ff4e4e':'723439');
  if(key==='razor_wire') {
    let body=rail(0,0,16,3,oak)+stud(3,1.5,0.7)+stud(12,1.5,0.7);
    for(let x=0;x<16;x+=2)body+=rail(x,3,2,13,iron)+facet([[x,6],[x+2,4],[x+1,8]],polished);
    return body;
  }
}

function bench(t,key) {
  const {iron,steel,black,oak,polished,brass,blue,enamel,cream,dark,copper,rail,wood,plate,panel,stud,lamp,
    socket,grille,line,ribs,opacity,navy,planked}=t;
  if(key==='blueprint_roll') {
    // Three distinct UVs are shared by all nine slots, including a square view down the roll.
    const edge=t.use('hardware').strapFace(24,104,96,24,blue,22);
    const layers=t.use('core').spiral(12,116,9,9,2.15,6,'86afd5');
    return rail(0,1,3,12,navy)+edge+plate(0,13,3,3,navy)+layers;
  }
  if(key==='workbench')return planked(0,0,32,16,oak,dark,0)+rail(32,0,6,16,oak)+
    rail(0,16,32,3,iron)+panel(0,19,14,6,steel,iron)+rail(4,21,6,1.7,polished)+plate(14,19,14,6,steel)+
    panel(18,25,14,14)+plate(0,25,18,14,enamel)+plate(0,25,8,2,black)+plate(15,25,2,2,brass)+
    rail(4,35,14,4,iron);
  if(key==='logic_unit')return planked(0,0,16,16,oak,iron,0)+panel(0,16,16,12)+rail(12,16,4,12,oak)+
    plate(17,0,5,8,'4d5d38')+line([[19,0],[19,5],[22,5]],1.1,brass)+opacity(0.43,rail(22,0,3,6,blue))+
    plate(16,8,12,12,iron)+ribs(17,9,4,10,4,copper,false)+ribs(23,9,4,10,4,copper,false)+
    planked(16,20,12,12,dark,iron)+stud(22,26,1.2);
  if(key==='circuit_table')return planked(0,0,32,16,oak,dark,0)+beam()+ribs(32,0,11,20,3,steel)+
    rail(43,0,5,18,brass)+grille(0,20,14,13,3)+lamp(17,25,4)+panel(14,20,8,13)+
    grille(22,20,8,13,3)+rail(30,20,8,14)+wood(38,20,8,14)+wood(0,33,30,15,oak,0)+
    panel(30,34,16,14,'42593c',iron)+plate(0,33,8,13,iron)+stud(4,36,1.3);
  function beam() {return rail(0,16,32,3,iron);}
  if(key==='watermill')return planked(0,0,14,14,dark,dark)+wood(0,14,14,16,dark,0)+
    planked(0,30,14,18,dark,dark)+wood(14,0,20,48,dark,0)+wood(34,0,12,48,dark,0)+
    stud(7,39,1.6,steel)+stud(38,19,1.45,steel)+stud(38,38,1.45,steel);
  if(key==='windmill')return wood(0,0,17,64,dark)+socket(8,52,6,dark,false)+wood(15,10,12,54,dark)+
    wood(25,14,15,50,cream)+line([[27,14],[27,63]],1.3,oak)+rail(15,11,13,3,oak);
  if(key==='windmill_advanced') {
    let body=panel(0,0,16,16)+wood(0,16,22,34,oak)+wood(16,0,6,50,oak)+
      t.place(22,0,20,64,t.use('textile')({fabric:'canvas',color:'ecdfc1',density:8,depth:9}))+
      rail(54,11,8,18,cream);
    for(let y=0;y<64;y+=8)body+=line([[22,y+0.3],[29,y+2],[36,y+1.9],[42,y+0.3]],0.36,'baa684');
    return body;
  }
}

function crate(t,key) {
  const {oak,dark,iron,steel,line,planked,stud,rail,brass}=t;
  const reinforced=key.includes('reinforced'),trim=reinforced?iron:dark;
  let body=planked(0,0,16,16,oak,trim);
  if(key.includes('festive')) {
    const ribbon=reinforced?'448134':'cc2d36';
    if(!key.endsWith('_top'))return body+rail(0,0,2.4,16,ribbon)+rail(13.6,0,2.4,16,ribbon);
    return body+line([[0,0],[16,16]],2.1,ribbon)+line([[0,16],[16,0]],2.1,ribbon)+stud(8,8,1.3,brass);
  }
  for(const x of [1,15]) {
    const p=[[x,1],[16-x,15]];
    body+=line(p,2.6,trim)+line(p,1.6,reinforced?steel:oak);
  }
  return body+stud(8,8,1.2,reinforced?steel:brass);
}

function woodenDevices(t,key) {
  const {oak,dark,plate,stud,rail,iron,polished,steel,brass,red,blue,amber,black,line,planked,socket,lamp,ribs}=t;
  if(key.includes('crate'))return crate(t,key);
  if(key==='wallmount')return support(t,key);
  if(key.startsWith('gunpowder_barrel')) {
    const cap=key.endsWith('_top')||key.endsWith('_bottom');
    let body=planked(0,0,16,16,oak,cap?dark:iron,cap?0:90);
    if(!cap)for(const x of [2,9])body+=line([[x,5],[x+5,11]],1.5,black)+line([[x+5,5],[x,11]],1.5,black);
    if(key.endsWith('_top'))body+=line([[6,7],[5,9],[9,12],[12,9],[10,6],[8,4]],1.1,polished);
    if(key.includes('festive')) {
      for(const y of cap?[8]:[3,13])body+=rail(0,y-0.8,16,1.6,brass);
      body+=rail(7,0,2,16,brass);
    }
    return body;
  }
  if(key==='craftingtable') {
    let body=planked(0,0,16,16,oak,dark);
    for(let x=3;x<13;x+=3.5)for(let y=3;y<13;y+=3.5)body+=plate(x,y,3,3,dark,-21);
    return body;
  }
  if(key.startsWith('item_batcher'))return planked(0,0,16,16,oak,key.endsWith('out')?iron:dark)+
    (key.endsWith('in')?lamp(8,13.5,1.6,blue):key.endsWith('out')?lamp(8,2.5,1.6,amber):'')+
    ribs(4,4,8,8,3,steel)+stud(8,8,1.5);
  if(key.startsWith('machine_interface')) {
    let body=planked(0,0,16,16,oak,iron,0);
    if(key.endsWith('_front'))return body+lamp(8,8,4,red);
    if(key.endsWith('_back'))return body+plate(5,5,6,6,brass)+lamp(8,8,2.4,red);
    return body+plate(3,3,10,10,black)+line([[4,5],[6,6],[6,10],[8,9],[8,7],[12,6]],1.1,blue)+
      line([[4,10],[7,11],[10,9],[10,5],[13,5]],1.1,brass);
  }
  if(key.startsWith('turntable')) {
    const body=planked(0,0,16,16,oak,steel,0);
    if(key.endsWith('bottom'))return body;
    if(key.endsWith('top'))return body+socket(8,8,4.8,t.copper,false);
    return body+rail(3,5,10,6,t.copper)+lamp(8,8,2.2,red);
  }
}

module.exports=function joinery(add,atlas) {
  const metal='metal_decoration/',timber='wooden_decoration/',wooden='wooden_device/';
  for(const type of ['aluminum','steel']) {
    for(const suffix of ['','_noctm','_open','_open_u','_open_sides','_top_grate_top',
      '_top_standard','_top_wooden_top'])add(metal+type+'_scaffolding'+suffix,
      t=>scaffold(t,type,suffix.slice(1)),suffix==='_top_wooden_top'?'opaque':'cutout');
  }
  add(timber+'scaffolding',t=>scaffold(t,'wooden','x'),'cutout');
  add(timber+'scaffolding_top',t=>t.planked(0,0,16,16,t.oak,t.dark,0));
  add(metal+'metal_ladder',t=>{
    let body=t.rail(2,0,2,16,t.iron)+t.rail(12,0,2,16,t.iron);
    for(const y of [1,5,9,13])body+=t.rail(1,y,14,2,t.steel)+t.stud(3,y+1)+t.stud(13,y+1);
    return body;
  },'cutout');
  for(const key of ['steel_door_bottom','steel_door_top','steel_trapdoor','treated_door_bottom','treated_door_top',
    'treated_door_framed_bottom','treated_door_framed_top','treated_trapdoor','treated_trapdoor_framed']) {
    add((key.startsWith('steel')?metal:timber)+key,t=>door(t,key),
      ['treated_door_top','treated_trapdoor'].includes(key)?'cutout':'opaque');
  }
  atlas('metal_decoration',brasswork,{
    16:['aluminum_wallmount','steel_wallmount','lantern','cagelamp','cagelamp_on','razor_wire'],
    32:['aluminum_post','steel_post'],48:['toolbox']
  });
  atlas('wooden_decoration',brasswork,{32:['post']});
  atlas('wooden_device',bench,{
    16:['blueprint_roll'],32:['logic_unit'],48:['watermill','circuit_table'],
    64:['workbench','windmill','windmill_advanced']
  });
  atlas('wooden_device',woodenDevices,{
    16:['wallmount','craftingtable','crate','crate_festive','crate_festive_top','reinforced_crate',
      'reinforced_crate_festive','reinforced_crate_festive_top','gunpowder_barrel','gunpowder_barrel_top',
      'gunpowder_barrel_festive','gunpowder_barrel_festive_bottom','gunpowder_barrel_festive_top',
      'item_batcher','item_batcher_in','item_batcher_out','machine_interface','machine_interface_front',
      'machine_interface_back','turntable','turntable_top','turntable_bottom']
  });
  for(const sorter of ['sorter_','fluid_sorter_'])for(let i=0;i<6;i++)add(wooden+sorter+i,t=>{
    const paint=['1c1a1b','dedfe4','df1e56','2ca2d3','24be5f','ebc62e'][i];
    return t.planked(0,0,16,16,t.oak,t.steel)+t.socket(8,8,4.7,t.steel,sorter.startsWith('fluid'))+
      t.lamp(2,8,1.75,paint)+t.lamp(14,8,1.75,paint);
  });
  for(const key of ['treated_wood','treated_wood_horizontal','treated_wood_packaged','treated_wood_vertical']) {
    add(timber+key,t=>{
      if(key.endsWith('vertical'))return t.wood(0,0,16,16)+t.rail(0,0,16,3,t.oak)+t.rail(0,13,16,3,t.oak);
      const face=t.wood(0,0,16,16,t.oak,0);
      return key.endsWith('packaged')?face+t.rail(3,0,2,16,t.oak)+t.rail(11,0,2,16,t.oak):face;
    });
  }
  add(timber+'fiberboard',t=>t.wood(0,0,16,16,'bb9469',0,1));
  add(timber+'sawdust',t=>t.use('granular')({color:'c69a4e',grit:34,bands:6,depth:10}));
};
