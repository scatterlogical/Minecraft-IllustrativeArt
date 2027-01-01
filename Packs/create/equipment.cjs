'use strict';
const {parts,register}=require('./parts.cjs');

function utility(t,key,ctx) {
  const {box,rail,wooden,plate,aperture,drum,round,hub,line,stud,facet,rim,rod,lamp,gel,timber,place,shade,
    black,brass,steel,iron,copper,dark,oak,grid}=t;
  if(['boiler_gauge','engine','fluid_valve','pipes','pipes_connected','pump'].includes(key)) {
    return ctx.use('legacy/hydraulics').fitting(t,key);
  }
  const glass='a6c9cd';
  if(key==='basin')return plate(0,0,16,14,iron,iron)+hub(8,2,1.5,steel)+rail(18,0,12,14,iron)+
    rail(2,14,12,2,steel)+rim(0,16,16,16,iron)+plate(18,18,12,12,black,iron);
  if(key.startsWith('blaze_heater_brazier')) {
    const color=key.endsWith('soul')?'584235':'803b3a';
    let body=place(18,2,12,12,ctx.use('rock')({color,count:7,aggregate:true,depth:26}))+rim(18,2,12,12,black)+
      rail(1,5,14,2,iron)+rail(1,14,14,2,iron)+rail(18,16,12,4,iron)+plate(18,20,12,12,iron,black)+
      rail(30,16,2,16,black);
    for(const x of [1,12])body+=rail(x,5,3,11,iron);
    return body;
  }
  if(key==='chute')return plate(0,0,16,16,iron,black)+rim(3,2,10,12,glass)+rail(16,0,16,8,iron)+
    rail(18,8,12,8,black)+rim(1,17,14,14,iron)+rim(18,18,12,12,black);
  if(key==='chute_large')return rim(0,0,16,16,iron)+rim(1.7,1.7,12.6,12.6,iron)+
    rail(18,2,12,12,black)+rail(18,8,12,4,iron)+
    rail(2,19,1,11,iron)+rail(4,19,8,11,iron)+rail(13,19,1,11,iron)+plate(17,19,14,11,iron,black);
  if(key.endsWith('_backtank')) {
    const netherite=key.startsWith('netherite'),trim=netherite?'52414d':copper;
    let body=line(0,0,32,32,shade(trim,-20));
    for(const x of [0,8,16])body+=drum(x,0,8,12,trim);
    for(const x of [0,8])body+=plate(x,12,8,8,trim,trim)+stud(x+4,16,2,shade(trim,16));
    body+=rail(28,0,4,16,steel)+rail(24,0,3,8,trim)+rail(0,20,10,12,netherite?'883635':dark)+
      rail(11,21,3,6,steel)+rail(21,21,11,2,iron)+stud(26,22,1.4,brass);
    return body;
  }
  if(key==='crate_creative'||key==='crate_creative_side') {
    const side=key.endsWith('side');
    return place(1,1,30,14,grid())+place(1,17,14,14,grid())+place(17,16,14,16,grid())+
      (side?rail(1,4,30,3,'9a49a5')+rail(1,20,14,3,'9a49a5'):round(24,24,3,'995198'));
  }
  if(key==='gauge') {
    let body=plate(0,0,16,14,steel,steel)+rail(0,16,10,2,steel)+rail(0,18,16,2,steel)+aperture(0,20,12,12,oak)+
      plate(18,10,10,10,iron,steel)+timber(18,20,14,12)+rail(15,21,1,11,steel)+rail(27,8,5,1,black);
    for(const [x,colors] of [[16,['427db4','499dac','35c9a7']],[24,['43b354','cfbf33','db503c']]]) {
      body+=box(x,0,8,8,iron);
      for(let i=0;i<3;i++)body+=rail(x+1+i*2,1,2,6,colors[i]);
    }
    return body;
  }
  if(key==='hatch')return plate(0,0,16,18,iron,steel)+rail(7,3,2,14,black)+rail(18,3,2,14,iron)+
    rail(21,4,2,12,steel)+rail(29,4,3,11,steel)+plate(3,19,12,11.25,iron,steel)+rail(19,19,11,11,iron)+
    stud(9,23,1);
  if(key==='portable_fluid_interface')return drum(2,0,12,7,copper)+plate(16,0,16,16,iron,copper)+
    plate(0,18,16,14,copper,copper)+plate(17,16,14,14,'552425',copper)+rail(17,30,14,2,copper);
  if(key==='portable_storage_interface') {
    let body=wooden(0,18,16,14)+aperture(17,16,14,16,steel);
    for(const x of [2,18])body+=drum(x+1,0,10,7,iron)+plate(x,7,12,9,iron,black)+lamp(x+3,8,6,2,x===18);
    return body+rail(31,1,1,12,steel);
  }
  if(key==='spout')return drum(2,0,12,16,copper)+plate(5,4,5,8,iron,glass)+rail(17,4,14,8,iron)+
    rail(22,1,4,14,iron)+plate(17,17,14,14,copper,steel)+drum(1,18,14,12,copper)+rail(6,19,4,10,iron);
  throw Error('Unknown device '+key);
}

function whistle(t) {
  const {brass,dark,rail,plate,stud,drum,box}=t;
  let body='';
  for(let i=0;i<3;i++) {
    const y=16*i,w=10-2*i;
    body+=drum(3+i,y,w,7,brass)+drum(3+i,y+8,w,7,brass)+drum(19+i,y+2,w,12,brass)+
      box(19+i,y+7,w,5,dark)+stud(21,y+7,0.8,brass)+drum(35+i,y+2,w,12,brass)+
      rail(35+i,y+6,w,3,dark)+rail(50+i,y+3,w+2,2,brass)+drum(51+i,y+6,w,8,brass)+
      plate(2+i*17,50+i,w+2,w+2,brass,brass);
  }
  return body+plate(50,50,12,12,dark,brass)+stud(56,56,2,brass);
}

module.exports=function equipment(add) {
  register(add,utility,['basin','blaze_heater_brazier','blaze_heater_brazier_soul','boiler_gauge','chute',
    'chute_large','copper_backtank','netherite_backtank','crate_creative','crate_creative_side','engine',
    'fluid_valve','gauge','hatch','pipes','pipes_connected','portable_fluid_interface','portable_storage_interface',
    'pump','spout'],32);
  register(add,whistle,['whistle'],64);
};
