'use strict';
// Create and Bits 'n' Bobs use the same model regions. Enamel replaces the copper shell only.
function tank(ctx,t,kind,linked,dye) {
  const {connected,copper,violet,rolled,surround,rectangle,shade,turn,polygon}=t;
  const metal=kind==='creative_fluid_tank'?violet:dye||copper;
  const inner=kind==='fluid_tank_inner',top=kind==='fluid_tank_top';
  function draw(mask) {
    if((inner||top)&&Boolean(mask&10)!==Boolean(mask&5))return '';
    let body=rolled(shade(metal,inner?0:-5));
    if(!inner&&!top)for(let x=14;x<128;x+=26)body+=rectangle(x,0,5,128,shade(metal,8));
    if(top) {
      for(let i=0;i<4;i++)if(!(mask&1<<i)&&!(mask&1<<((i+1)%4))) {
        body+=turn(i*90,polygon([[110,10],[121,10],[70,62],[61,62]],shade(metal,-29))+
          polygon([[110,10],[116,10],[65,62],[58,62]],shade(metal,23)));
      }
    }
    return body+surround(mask,metal,top?19:inner?11:16,!inner);
  }
  return linked?connected(ctx.sheet,'rectangle',draw):draw(0);
}


function window(t,name,single,dye) {
  const {tube,strap,polygon}=t;
  const h=single?64:128,color=name.startsWith('creative')?'bf87ce':'b0d0d0';
  let body=tube(0,0,8,h,color,21)+tube(56,0,single?8:16,h,color,21)+
    strap(0,0,64,8,color,21)+strap(0,h-8,64,8,color,21);
  if(!single)body+=tube(120,0,8,128,color,21);
  if(!single||name==='fluid_tank')body+=polygon([[7,7],[20,7],[7,22]],color)+
    polygon([[56,h-7],[40,h-7],[56,h-24]],color)+
    polygon([[56,8],[40,8],[56,22]],color)+polygon([[7,h-8],[21,h-8],[7,h-22]],color);
  if(dye) {
    for(const x of [0,56])for(const y of [0,h-8])body+=t.slab(x,y,8,8,dye);
  }
  return body;
}

function fitting(t,key,dye) {
  const {plate,stud,box,rail,rim,round,hub,drum,aperture,facet,iron,steel,brass,oak,black,off,on,shade}=t;
  const glass='a6c9cd',copper=dye||t.copper;
  const recess=base=>dye?shade(dye,-44):base;
  if(key==='boiler_gauge') {
    let body=rim(1,1,14,14,copper)+rim(2,2,12,12,glass)+rail(6,8,4,7,copper)+rail(3,11,10,2,copper)+
      plate(1,17,14,14,'f6e7c6',copper)+facet([[2,18],[8,27],[2,27]],'597fa8')+
      facet([[8,27],[14,18],[14,27]],'9d302b')+rail(1,27,14,4,copper)+rail(30,8,1,7,iron);
    for(const x of [17,21,25])for(const y of [1,17])body+=rail(x,y,3,14,copper);
    for(let i=0;i<7;i++)body+=stud(8+5*Math.cos(i*Math.PI/6),25-5*Math.sin(i*Math.PI/6),0.4,iron);
    return body;
  }
  if(key==='engine')return drum(3,1,10,12,copper)+rail(1,13,14,3,copper)+plate(14,1,8,8,copper,copper)+
    hub(18,5,2,copper)+plate(20,2,8,10,copper,copper)+stud(24,7,1.4,copper)+
    plate(1,17,14,14,copper,copper)+plate(19,19,10,10,recess('582221'),copper);
  if(key==='fluid_valve')return rim(2,2,12,12,copper)+rim(3,3,10,10,glass)+rail(15,2,2,12,copper)+
    [0,90,180,270].map(a=>t.turn(a,rail(3,3,2,2,glass))).join('')+
    aperture(17,2,13,12,copper)+rail(4,15,7,1,iron)+plate(2,18,12,12,recess('4c201e'),copper);
  if(key==='pipes')return drum(0,0,8,16,copper,0)+drum(8,0,8,16,copper)+plate(24,16,8,6,copper,copper)+
    plate(2,22,10,10,copper,copper)+rail(18,22,3,10,copper)+plate(22,22,10,10,recess('4c2020'),copper);
  if(key==='pipes_connected') {
    let body=plate(16,0,16,16,copper,copper)+hub(24,8,4,copper)+rail(0,16,8,8,copper)+rail(8,16,8,8,copper)+
      (dye?'':plate(24,16,8,8,black,copper));
    for(const x of [0,8])for(const y of [0,8])body+=box(x,y,8,8,copper);
    return body;
  }
  if(key==='pump')return plate(0,0,12,12,recess('562024'),copper)+rail(13,0,3,12,copper)+
    rail(0,13,18,3,steel)+
    rail(20,13,10,3,steel)+plate(0,18,18,10,iron,steel)+plate(20,18,10,5,steel,iron);
  if(key==='smart_pipe_1')return plate(3,3,10,10,copper,brass);
  if(key==='smart_pipe_2')return rail(0,0,6,7,copper)+rail(7,0,9,8,brass)+rail(0,8,8,8,copper)+
    plate(8,8,8,8,brass,oak);
  if(key.startsWith('valve_')) {
    const open=key.endsWith('open');
    return plate(2,2,12,12,'f3e1c0',dye||oak)+rail(7,3,2,10,open?off:on)+
      rail(3,7,10,2,open?'6db657':'263826')+
      round(8,8,1.7,copper);
  }
  if(key==='glass_fluid_pipe')return rail(0,0,16,2,copper)+rail(0,6,16,4,copper)+rail(0,14,16,2,copper)+
    rail(0,9,3,6,copper)+rail(13,9,3,6,copper)+rail(3,7,10,1,'9cbac2')+rim(2,9,12,7,'a7c7c9');
  throw Error('Unknown hydraulic fitting '+key);
}

module.exports={tank,window,fitting};
