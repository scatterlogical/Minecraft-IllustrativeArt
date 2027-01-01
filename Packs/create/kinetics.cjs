'use strict';
const {parts,register}=require('./parts.cjs');

// Geometry supplies all eight or sixteen teeth. The same uninterrupted tooth rail is sampled
// at every angle. No decorative second set of teeth is painted onto the bevels or axle.
function gear(t,large,ctx) {
  const {timber,place,rail,oak,dark,line,stud}=t;
  const end=(x,y,w)=>place(x,y,w,w,ctx.use('timber')({color:oak,endgrain:true,depth:15}));
  if(!large)return end(0,0,8)+end(8,0,12)+timber(20,0,8,8,oak,90,1)+timber(29,0,3,8,oak,90,1)+
    timber(0,8,8,4,oak,0,1)+timber(0,12,12,3,dark,0,1)+timber(14,12,18,3,oak,0,1)+
    timber(14,16,18,3,'765234',0,1)+end(10,16,3);
  let body=end(0,0,20)+timber(20,0,2,14,dark,90,1)+end(20,19,3)+
    timber(0,20,20,3,dark,0,1)+timber(0,23,30,3,oak,0,1)+timber(0,26,30,3,'765234',0,1)+
    rail(23,31,9,1,oak);
  for(let x=24;x<32;x+=2)body+=rail(x,0,2,14,oak);
  return body;
}

function drivetrain(t,key,ctx) {
  const {fill,box,facet,rail,line,rod,stud,hub,round,drum,plate,wooden,place,aperture,timber,
    brass,black,iron,steel,oak,dark,girder,group,turn,shade,polygon,bevel,clip,gel,rim,lamp,grid}=t;
  if(key==='large_cogwheel'||key==='cogwheel')return gear(t,key==='large_cogwheel',ctx);
  if(key==='bullwheel') {
    let body='';
    for(let i=0;i<8;i++) {
      const y=i%2?1:2;
      body+=group('rotate('+i*45+' 128 128)',rail(15,y,2,15-y,iron)+stud(16,y+1,0.65,steel));
    }
    return body+hub(16,16,3.7,iron);
  }
  if(key==='crushing_wheel_insert') {
    const field=ctx.use('rock')({color:'8e8986',depth:17,stretch:1.25});
    let body='';
    for(const x of [0,16])for(const y of [0,16])body+=place(x,y,16,16,field);
    for(let i=0;i<4;i++)body+=group('rotate('+90*i+' 128 128)',timber(11,5,10,6,oak,0,1)+
      rail(10,5,2,6,iron)+rail(20,5,2,6,iron));
    return body+aperture(11,11,10,10,iron);
  }
  if(key==='cam_linkage')return drum(3,4,4,8,steel)+drum(2,13,6,19,brass)+drum(8,7,6,25,brass)+
    rail(2,20,12,5,steel)+plate(19,0,9,12,iron,black)+hub(25,6,2.5,iron)+rail(21,18,8,4,black)+
    drum(21,22,8,10,brass)+hub(25,28,3,dark)+rail(17,22,4,7,brass);
  if(key==='flywheel')return rail(0,0,18,6,brass)+rail(0,6,18,5,brass)+rail(18,0,4,10,steel)+
    rail(22,0,4,10,'e4b765')+rail(26,0,6,7,brass)+drum(2,11,14,6,dark)+drum(7,17,9,15,iron)+
    plate(0,28,20,4,steel,iron)+rail(18,10,4,6,brass)+rail(26,11,4,3,brass)+drum(23,14,9,18,brass)+
    rail(4,19,3,3,iron)+rail(1,22,6,2,iron)+rail(20,20,5,12,brass);
  if(key==='millstone')return plate(0,0,12,12,steel,iron)+hub(6,6,4,steel)+aperture(20,4,12,12,oak)+
    rail(0,12,20,8,steel)+rail(20,16,12,4,steel)+plate(0,20,18,12,steel,steel)+rail(18,20,3,6,steel)+
    [2,6,10,14].map(x=>rail(x,27,2,5,'b8b4a9')).join('');
  if(key==='mechanical_arm')return line(0,0,32,32,black)+drum(0,0,8,16,brass)+plate(8,0,6,6,steel,iron)+
    plate(14,0,6,6,black,iron)+rail(20,0,2,6,steel)+rail(23,0,2,9,steel)+drum(28,0,4,11,brass)+
    rail(8,6,6,5,iron)+rail(14,6,7,10,black)+rail(0,16,18,3,brass)+rail(0,19,12,4,'d59943')+
    rail(0,23,16,6,steel)+rail(0,29,11,3,brass)+drum(12,18,6,14,brass)+rail(24,12,7,4,iron)+
    drum(23,17,9,15,brass)+rail(23,27,9,3,steel)+stud(27,23,1.7,brass);
  if(key==='girder')return rail(0,0,16,8,iron)+rail(16,0,16,8,iron)+rail(0,8,16,10,iron)+
    aperture(24,8,8,8,iron)+plate(16,8,8,8,iron,steel)+plate(0,18,10,14,iron,iron)+rail(10,18,6,14,iron)+
    plate(16,16,15,11,iron,steel)+hub(20,22,3.4,iron)+rail(1,21,8,2,black)+stud(3,5)+stud(13,5);
  if(key==='roller_metal')return plate(0,0,8,7,iron,black)+stud(3.5,3.5,2)+rail(0,7,8,9,iron)+
    rail(8,4,3,12,steel)+
    rail(12,1,20,7,iron)+rail(12,8,20,8,black)+rim(12,8,7,7,steel)+rim(21,8,10,7,iron)+
    rail(0,16,16,5,iron)+rail(0,21,16,11,black)+plate(16,16,16,16,iron,black)+rail(19,26,10,4,black);
  if(key==='roller_casing')return wooden(0,0,16,16)+wooden(16,0,16,16)+rail(24,1,7,14,iron)+
    stud(27.5,4,1)+stud(27.5,11,1)+plate(0,16,16,16,iron,steel)+rail(2,22,12,4,iron)+wooden(16,16,16,16);
  if(key==='roller_wheel')return place(0,0,10,12,ctx.use('cut')({color:'a19b99'}))+
    place(12,0,20,20,ctx.use('rock')({color:'a19a97',depth:15,stretch:1.3}))+rail(10,0,2,10,steel)+
    stud(15,10,1,iron)+stud(29,10,1,iron);
  if(key==='conveyor_casing')return line(0,0,32,32,iron)+wooden(0,0,16,12)+timber(16,0,16,8,oak,0,2)+
    wooden(16,8,16,10)+rail(0,12,16,4,steel)+wooden(0,16,16,16)+hub(8,24,5,iron)+aperture(16,18,16,14);
  if(key==='weighted_ejector_casing')return wooden(0,0,16,16)+rail(16,0,15,3,iron)+wooden(16,4,16,12)+
    hub(24,10,5,iron)+rail(6,5,4,11,brass)+rail(4,5,8,5,black)+wooden(0,21,16,11)+wooden(16,21,16,11)+
    stud(8,26,2)+stud(24,26,2);
  if(key==='sticker')return rim(0,0,16,16,steel)+place(17,0,14,5,gel())+wooden(1,17,14,14)+
    place(17,17,14,14,gel());
  if(key==='rope_pulley'||key==='hose_pulley'||key==='elevator_pulley') {
    const hose=key==='hose_pulley',lift=key==='elevator_pulley';
    const metal=hose?t.copper:lift?brass:steel;
    let body=line(0,0,32,32,black);
    if(lift)body+=rim(0,0,16,16,brass)+wooden(16,0,16,16,brass,dark)+hub(24,8,5,iron)+
      plate(0,16,16,16,brass,dark)+plate(16,16,9,11,iron,black)+rail(16,27,16,5,steel)+
      rail(25,17,6,10,steel);
    else body+=(hose?plate(0,0,16,16,t.copper,t.copper):wooden(0,0,16,16))+hub(8,8,5,iron)+
      aperture(16,0,16,16,metal)+rim(0,16,16,16,metal)+plate(16,16,16,16,metal,metal)+
      (hose?rail(18,18,12,2,iron)+rail(18,28,12,2,iron):stud(24,24,2,iron));
    return body;
  }
  throw Error('Missing moving part '+key);
}

module.exports=function kinetics(add) {
  register(add,drivetrain,['cogwheel','large_cogwheel','bullwheel','crushing_wheel_insert','cam_linkage',
    'flywheel','millstone','mechanical_arm','girder','roller_metal','roller_casing','roller_wheel','conveyor_casing',
    'weighted_ejector_casing','sticker','rope_pulley','hose_pulley','elevator_pulley'],32,
  ['crushing_wheel_insert','mechanical_arm','conveyor_casing','roller_casing','elevator_pulley']);
};
