'use strict';
// Auxiliary and earlier designs retained in the pinned archive. Keep the wound terminals, casing
// fittings and strips distinct even where the current block registry no longer selects the model.
const wiring=require('./winding.cjs');

function woodenCase(ctx,kind) {
  const {slot,mount,tube,bolt,steel,iron,brass,copper,facing,boardwalk,box}=wiring(ctx);
  const finish=kind==='old'?'997036':brass;
  const size=kind==='cell'||kind==='old'?64:32;
  function terminals(w) {
    let body=box(0,0,w,8,iron)+mount(0,8,4,4,steel);
    for(let i=0;i<w;i+=2)body+=tube(i*8,0,16,32,copper,42);
    for(let i=0;i<w;i+=4)body+=mount(i,4,4,4,iron);
    if(w===16)body+=mount(8,8,4,4,steel);
    return body;
  }
  function face(x,y) {
    return slot(x,y,16,12,facing(finish))+mount(x,y+2,16,3,finish)+
      bolt(x*8+11,8*y+28,6,finish)+bolt(x*8+117,8*y+28,6,finish);
  }
  let body=terminals(kind==='cell'?16:8);
  if(size===64) {
    body+=slot(32,0,16,16,facing(finish))+slot(32,16,16,16,facing(finish,'503128',90))+
      slot(16,4,16,16,facing(finish));
    for(const x of [0,16])body+=face(x,20);
    for(const x of [0,16,32,48])body+=face(x,52);
    for(const x of [16,48])body+=slot(x,36,16,16,facing(finish));
    body+=mount(32,2,16,3,finish)+mount(32,9,16,3,finish);
  } else if(kind==='charger') {
    body+=slot(16,5,16,11,facing(brass))+slot(0,16,16,16,facing(brass))+slot(16,16,16,16,facing(brass,'664632',90));
  } else {
    body+=slot(16,0,16,16,facing(brass,'61432d',90));
    for(const x of [0,16]) {
      body+=slot(x,16,16,16,boardwalk())+mount(x+7,16,2,16,x?'710f19':'ff210b');
      for(const y of [16,22,30])body+=mount(x,y,16,y===22?4:2,brass);
    }
  }
  return {body,w:size*8};
}

function heater(ctx) {
  const {slot,mount,brass,copper,coil,frame,disk,box}=wiring(ctx);
  const hot=ctx.use('lighting')({fixture:'bulb',color:brass,mode:'powered'});
  return {w:256,body:coil(0,0,10,14)+coil(10,0,10,14,8,'73372d')+
    mount(0,4,10,10,copper,-18)+mount(10,4,10,10,'5b2023',-20)+
    mount(0,23,6,9,brass)+disk(24,211,15,copper,7,31)+
    mount(12,19,8,11,brass)+mount(11,30,10,2,brass)+
    box(22,12,10,20,brass)+frame(22,12,10,20,brass)+slot(23,13,8,8,hot)};
}

function burner(ctx,metal,lit=false,frame=0) {
  const {boardwalk,cover,copper,steel,mount,polygon,box,bolt}=wiring(ctx);
  const trim=metal?copper:steel;
  let body=(metal?cover(copper):boardwalk('544331',4,90))+mount(0,0,16,4,trim)+
    mount(2,4,12,12,trim)+mount(3,8,10,8,'2a1e23',-30);
  if(!metal)body+=mount(4,3,8,3,'4e4745',-22);
  for(const x of [1.2,14.8])body+=bolt(x*8,17,6,trim);
  if(lit) {
    body+=box(3.5,8.5,9,7,'bf4312')+
      polygon([[30,121],[32,96],[44,105],[38+frame*9,75],[62,92],[81-frame*7,69],
        [79,97],[92,88],[98,122]],'ff9019')+
      polygon([[38,123],[49,97],[57,107],[65+frame*7,88],[83,118],[79,124]],'ffdd44');
  }
  if(metal)for(const x of [5,8,11])body+=mount(x-0.5,8,1,8,'6e4034');
  return body;
}

module.exports=add=>{
  for(const variant of ['cell','old']) {
    add('accumulator/accumulator'+(variant==='old'?'_old':''),ctx=>woodenCase(ctx,variant),'cutout');
  }
  add('charger/charger',ctx=>woodenCase(ctx,'charger'),'cutout');
  add('redstone_relay/redstone_relay',ctx=>woodenCase(ctx,'relay'),'cutout');
  add('heater/heater',heater,'cutout');
  add('crude_burner/side',ctx=>{
    const {cover,copper,mount}=wiring(ctx);
    return cover(copper)+mount(0,0,16,4,copper)+mount(0,10,16,2,copper);
  });
  add('crude_burner/front',ctx=>burner(ctx,true));
  add('crude_burner/front_on',ctx=>({
    ...ctx.sheet([[burner(ctx,true,true)],[burner(ctx,true,true,1)]]),
    mcmeta:{animation:{interpolate:true,frametime:10}}
  }));
  add('furnace_burner/front',ctx=>burner(ctx,false));
  add('furnace_burner/front_on',ctx=>burner(ctx,false,true));
};
