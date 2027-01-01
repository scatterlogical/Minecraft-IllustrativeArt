'use strict';

function cabinet(ctx,front) {
  const {bevel,rectangle,polygon}=ctx.use('core');
  const {bolt}=ctx.use('hardware');
  let body=ctx.use('surface').fill('818d91')+bevel(0,48,128,80,0,6,'a9b9bb',28)+
    rectangle(0,116,128,12,'667477')+rectangle(8,116,112,3,'8a9799')+
    polygon([[6,54],[86,54],[64,59],[29,61],[7,71]],'edf3e8',0.33);
  if(front) {
    body+=bevel(64,16,48,8,0,2,'69646a')+bevel(39,56,80,42,4,5,'e2e8e4')+
      bevel(45,62,68,29,3,4,'843330',-40)+rectangle(50,67,58,19,'dc423d')+
      polygon([[50,67],[82,67],[68,72],[54,83],[50,83]],'ff8873')+
      bevel(48,102,64,8,1,2,'657679',-28);
    for(const [index,tone] of ['47b38a','4198c4'].entries()) {
      const y=65+index*30;
      body+=bevel(11,y-7,20,19,3,3,'778588',-30)+ctx.use('hardware').disk(21,y+2,8,tone,6,40,2)+
        polygon([[16,y],[21,y-4],[24,y-3],[17,y+3]],'f3fffc',0.77);
    }
  } else {
    body+=bevel(8,0,112,54,2,5,'bac9cb')+bevel(22,14,84,29,4,3,'95a6a8',-22)+
      bevel(20,69,88,43,3,5,'d3dcd9')+bevel(27,76,74,35,2,3,'9daeb0',-18);
    for(const x of [37,91])body+=bolt(x,86,5,'78888b');
  }
  return body;
}

function top(ctx) {
  const {bevel,rectangle}=ctx.use('core');
  const {bolt}=ctx.use('hardware');
  let body=ctx.use('surface').fill('91a2a5')+bevel(8,8,72,112,0,6,'bdcbcb')+
    bevel(16,16,56,96,3,5,'49454c',-30)+bevel(88,0,40,128,0,5,'adbcbe')+
    bevel(100,8,16,112,2,4,'798789',-25);
  // UV rotation puts increasing U up the screen. Each row belongs to a separate control bank.
  for(const y of [27,46,65,84,101]) {
    body+=bevel(58,y-5,9,11,2,2,y===27?'ce5347':'747278');
    body+=bevel(25,y-4,21,8,1,1,'716f76');
  }
  for(const y of [7,121])body+=bolt(108,y,4,'7f898d');
  return body;
}

function pad(ctx) {
  const {rectangle,polygon,bevel}=ctx.use('core');
  const {bolt}=ctx.use('hardware');
  let body=ctx.use('surface').fill('95a6aa')+bevel(0,0,80,128,0,6,'645f63')+
    bevel(8,13,64,102,5,6,'38353b',-26)+polygon([[15,18],[53,18],[43,26],[31,30],[14,47]],'524f58')+
    polygon([[68,73],[68,105],[62,110],[35,110],[51,104]],'29262d');
  for(const y of [7,120])for(const x of [8,72])body+=bolt(x,y,4,'817b80');
  return body+rectangle(80,0,48,6,'c4d4d1');
}

const faces={
  bottom:ctx=>ctx.use('core').bevel(0,0,128,128,0,9,'95a6a8'),
  front:ctx=>cabinet(ctx,true),side:ctx=>cabinet(ctx,false),top,top_2:pad
};
module.exports=Object.entries(faces).map(([name,draw])=>({
  key:'block/modificationtable_'+name,alpha:'opaque',composition:true,draw
}));
