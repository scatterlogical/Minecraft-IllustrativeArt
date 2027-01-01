'use strict';
const {register}=require('./parts.cjs');

function controls(t,key) {
  const {rail,line,plate,wooden,box,timber,rod,stud,round,drum,hub,lamp,iron,steel,brass,dark,oak,black,turn}=t;
  if(key==='contraption_controls_indicator') {
    let body='';
    for(const x of [2,18])for(const y of [1,9,17,25]) {
      body+=line(x,y,12,6,black)+lamp(x,y+1,3,4,x===18)+lamp(x+9,y+1,3,4,x!==18);
    }
    return body;
  }
  if(key==='cuckoo_clock')return timber(0,0,12,16,dark,90,3)+hub(6,4,3.7,black)+rail(0,8,12,2,oak)+
    timber(20,0,12,16,oak,0,3)+rail(12,8,12,2,oak)+round(15.5,13.5,3.5,'e5d8b5')+
    stud(15.5,13.5,0.74,brass)+rail(14,6,6,2,oak)+rail(15,17,5,3,steel)+rail(25,16,7,3,oak)+
    timber(0,16,12,16,dark,90,4)+rail(14,20,5,5,dark)+stud(16.5,22,1.1,brass);
  if(key==='desk_bell')return drum(7,3,3,4,steel)+drum(4,7,8,6,brass)+rail(3,13,10,3,oak)+
    plate(20,0,8,8,brass,brass)+round(24,4,4,brass)+plate(20,8,8,8,dark,brass)+
    plate(3,19,10,10,oak,dark)+plate(19,19,10,10,oak,dark);
  const train=key.startsWith('controls'),trim=train?brass:steel;
  if(key.endsWith('frame')) {
    const surface=(x,y,w,h)=>train?plate(x,y,w,h,iron,trim):wooden(x,y,w,h,trim);
    return surface(0,0,16,16)+surface(22,0,10,16)+rail(20,14,12,2,trim)+surface(0,18,16,14)+
      plate(23,18,9,14,iron,trim)+(train?rail(3,5,10,5,'35343a'):lamp(2,21,2,5,false)+lamp(12,21,2,5,false))+
      stud(8,24,2,steel);
  }
  return wooden(0,0,16,10,trim,oak,0)+timber(2,10,12,9,oak,0,2)+
    (train?timber(16,0,16,16,oak,90,3)+rail(0,22,16,10,dark):plate(0,22,16,10,iron,black))+
    wooden(16,20,16,12,trim);
}

function logistics(t,key) {
  const {line,rail,facet,plate,box,rim,wooden,stud,hub,round,aperture,lamp,timber,drum,steel,iron,brass,copper,black,
    dark,oak,shade,polygon}=t;
  const active=key.endsWith('_powered'),blue='455273';
  if(key.startsWith('link_base'))return wooden(1,1,14,14)+box(6,5,4,6,dark,-13)+lamp(4,1,8,1,active)+
    lamp(4,14,8,1,active)+rail(17,1,14,3,iron)+lamp(20,1,8,2,active)+rail(17,5,14,3,iron)+
    rail(18,8,12,4,blue)+wooden(1,17,14,14,brass)+lamp(4,17,8,1,active)+lamp(4,30,8,1,active)+
    rail(17,17,14,4,brass)+lamp(20,17,8,2,active)+wooden(17,22,14,10,brass);
  if(key==='link_details')return rail(0,0,8,6,steel)+rim(0,6,10,10,copper)+plate(2,8,6,7,iron,copper)+
    stud(5,13,1.5,steel)+
    drum(12,0,4,16,brass)+rail(16,0,7,12,copper)+rail(23,12,3,4,steel)+
    '<g opacity="0.8">'+rail(27,0,5,15,'287058')+'</g>'+
    wooden(1,17,14,14,oak)+wooden(17,17,14,14,iron,dark);
  if(key==='packager_details') {
    let body=plate(2,2,12,13,black,iron)+rail(17,0,13,4,iron)+rail(17,4,13,4,oak)+
      rail(18,8,12,4,blue)+rail(18,12,12,4,oak)+wooden(2,18,12,13)+rail(16,17,3,14,steel)+rail(25,16,2,16,steel);
    for(const x of [5,8,11])body+=rail(x,3,1,10,iron)+rail(3,x,10,1,iron);
    return body;
  }
  if(key.startsWith('packager_')) {
    const linked=key.endsWith('linked'),frame=key==='packager_frame',vertical=key.includes('vertical');
    const lens=linked?'60bb57':active?'eb2115':'701517';
    let body='';
    for(const x of [0,16])for(const y of linked?[0]:[0,16]) {
      const metal=x?y?dark:blue:steel;
      body+=line(x,y,16,16,shade(metal,-24))+rim(x,y,16,16,metal);
      for(const u of [1.3,14.7])for(const v of [1.3,14.7])body+=stud(x+u,y+v,0.78,frame?iron:steel);
      if(!frame) {
        body+=rail(x+5,y+13,6,1.8,lens);
        if(x||vertical)body+=rail(x,y+5,1.7,6,lens)+rail(x+14.3,y+5,1.7,6,lens);
        if(x&&vertical)body+=rail(x+5,y,6,1.8,lens);
      }
    }
    return body;
  }
  if(key==='redstone_bridge'||key==='redstone_bridge_powered')return wooden(0,0,10,14)+wooden(10,0,12,12)+
    plate(22,0,8,5,steel,steel)+stud(24,2,1,'ab4045')+stud(28,2,1,blue)+wooden(0,14,12,12)+wooden(15,12,14,14)+
    lamp(0,16,2,7,active)+lamp(10,16,2,7,active)+lamp(15,15,2,7,active)+lamp(25,15,2,7,active)+
    rail(12,14,3,12,iron)+rail(0,26,12,6,steel)+wooden(15,26,11,6);
  if(key==='redstone_requester') {
    let body=plate(0,0,16,14,black,steel)+plate(16,0,16,16,blue,steel)+plate(16,16,16,16,black,iron)+
      rail(0,11,16,5,blue);
    for(const x of [3,6,9,12])body+=rail(x,1,1,9,steel)+rail(2,x*0.71,12,1,steel);
    return body;
  }
  if(key==='station')return plate(0,0,16,16,iron,black)+rail(1,1,14,2,oak)+rail(0,14,16,2,oak)+
    wooden(16,0,16,16,oak)+timber(0,16,16,16,oak,0,3)+wooden(16,16,16,16,dark,oak,0)+
    stud(3,2,0.8,brass)+stud(13,2,0.8,brass);
  if(key==='stock_link')return plate(1,0,15,16,iron,steel)+rail(4,0,1,13,steel)+rail(8,0,1,13,steel)+
    rail(12,0,1,13,steel)+rail(4,13,9,3,copper)+plate(17,0,15,16,blue,steel)+rail(18,8,14,2,iron)+
    plate(1,17,15,15,black,iron)+rail(3,17,11,2,copper)+rail(18,17,14,2,iron);
  if(key==='stock_ticker')return wooden(0,0,16,16,dark)+box(4,3,6,6,iron)+rail(2,10,10,2,steel)+
    drum(16,0,4,6,steel)+drum(20,0,7,6,brass)+rail(28,0,3,6,steel)+rail(16,6,16,8,brass)+
    rail(16,14,16,3,steel)+wooden(0,16,14,16)+rim(14,20,12,12,'a3c2ca')+rail(26,16,6,16,copper)+
    facet([[15,23],[17,21],[19,21],[16,24]],'e2f0f0')+
    facet([[21,30],[24,27],[24,29],[23,30]],'e2f0f0')+stud(24,28,0.7,'dfece9');
  if(key==='port')return plate(0,0,12,5,blue,iron)+plate(12,0,12,5,blue,iron)+plate(24,0,8,5,blue,steel)+
    plate(0,5,12,6,blue,steel)+plate(12,5,12,6,blue,steel)+aperture(19,5,8,8,iron)+
    rail(27,5,5,11,blue)+rail(0,11,16,5,blue)+rail(12,11,15,7,blue)+rail(0,16,32,4,iron)+
    plate(0,20,12,12,blue,steel)+hub(6,25,3,steel)+plate(12,20,20,12,black,blue)+rail(12,25,20,3,iron);
  if(key==='port2')return line(0,0,32,32,black)+plate(0,0,12,20,black,iron)+rail(12,0,4,7,'5ca953')+
    wooden(16,0,16,16,oak)+box(20,4,8,8,iron)+plate(16,16,16,16,iron,black)+rail(23,16,2,16,black)+
    rail(0,28,16,4,oak);
  throw Error('Unknown logistics assembly '+key);
}

module.exports=function instruments(add) {
  register(add,controls,['contraption_controls','contraption_controls_frame','contraption_controls_indicator',
    'controls','controls_frame','cuckoo_clock','desk_bell'],32);
  register(add,logistics,['link_base_powered','link_base_unpowered','link_details','packager_details',
    'packager_frame','packager_horizontal_linked','packager_horizontal_powered','packager_horizontal_unpowered',
    'packager_vertical_linked','packager_vertical_powered','packager_vertical_unpowered',
    'port','port2','redstone_bridge',
    'redstone_bridge_powered','redstone_requester','station','stock_link','stock_ticker'],32,['port2']);
};
