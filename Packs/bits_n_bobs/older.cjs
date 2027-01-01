'use strict';
// Older isolated gear and carriage sheets still present in the JAR. No active registered model found.
const {atlas}=require('./kit.cjs');
module.exports=add=>{
  atlas(add,'chain_cogwheel',32,t=>t.timber(0,0,20,12)+t.timber(20,0,8,8)+t.timber(29,0,3,8)+
    t.timber(0,12,12,3)+t.timber(14,12,18,3)+t.timber(10,16,3,3)+t.timber(14,16,18,3));
  atlas(add,'large_chain_cogwheel',32,t=>t.plate(0,0,18,18,t.oak,t.oak)+t.timber(23,0,3,18)+
    t.timber(28,0,4,18)+t.timber(27,19,5,13)+t.rail(0,24,9,3,t.dark)+t.rail(9,25,6,3,t.iron)+
    t.timber(0,27,15,5)+t.rail(15,27,12,5,t.iron));
  atlas(add,'large_stone_gear',64,t=>{
    const {rail,plate,stud,hub,timber,oak,brass,iron,steel}=t;
    let body=rail(0,0,30,10,brass)+rail(0,10,3,7,brass)+plate(43,0,21,21,t.dark,brass)+
      rail(15,22,32,4,brass)+rail(0,26,15,6,steel)+rail(15,26,18,7,brass)+rail(33,26,14,3,steel)+
      rail(33,29,8,3,brass)+timber(17,33,14,6,oak,0)+rail(21,39,10,11,iron)+hub(25,45,4.84,iron)+
      rail(33,33,4,5,steel)+rail(38,36,7,14,brass)+rail(35,42,3,8,brass)+rail(15,50,32,4,steel);
    for(const x of [3,8,13])body+=stud(x,29,1.24,iron);
    return body;
  });
  atlas(add,'chain_drive_carriage',64,t=>t.aperture(0,0,16,16,t.steel)+t.rail(16,0,16,4,t.iron)+
    t.rail(16,6,16,3,t.steel)+t.place(32,0,16,16,t.gel())+t.rim(32,0,16,16,t.iron)+
    t.stroke('M136 83L174 116M248 83L211 116',t.steel,2)+t.rail(12,16,6,10,t.iron)+
    t.rail(3,18,6,3,t.steel)+t.rail(21,18,6,3,t.steel)+t.plate(7,26,16,6,t.iron,t.steel));
};
