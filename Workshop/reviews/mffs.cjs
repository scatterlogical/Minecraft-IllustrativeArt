'use strict';
const {resolve}=require('./model-check.cjs');
const {strip}=require('./pose-strip.cjs');
const [directory,file]=process.argv.slice(2);
const roots=['stock','128','64'].map(s=>directory+'/'+s);
function biometric(on) {
  const definition=resolve(roots[0],'mffs:block/biometric_identifier_body');
  const screen=resolve(roots[0],'mffs:block/biometric_identifier_screen');
  const textures={0:'mffs:model/biometric_identifier_'+(on?'on':'off')};
  for(const e of screen.elements)e.rotation=[e.rotation,{axis:'x',angle:-28,origin:[0,0,0]}].filter(Boolean);
  return [{definition:{...definition,textures}},
    {definition:{...screen,textures},offset:screen.transform.translation.map(x=>x*16)}];
}
function moving(id,on,angle) {
  const top=id==='coercion_deriver';
  const elements=[],scale=top?1.3:1;
  function box(u,v,x,y,z,w,h,d) {
    const from=[8+scale*x,top?31.36-scale*(y+h):4+y,8+scale*z];
    const to=from.map((q,i)=>q+scale*[w,h,d][i]);
    const rect=(a,b,c,e)=>({texture:'#0',uv:[a/8,b/4,(a+c)/8,(b+e)/4].map(q=>top?q*2:q)});
    const faces={north:rect(u+d,v+d,w,h),east:rect(u+d+w,v+d,d,h),south:rect(u+2*d+w,v+d,w,h),
      west:rect(u,v+d,d,h),up:rect(u+d,v,w,d),down:rect(u+d+w,v,w,d)};
    elements.push({from,to,faces});
  }
  if(top)box(24,19,-2,14,-2,4,1,4);
  else {
    box(16,26,-1,-2,-1,2,8,2);
    for(const [x,z] of [[-2,-7],[-2,3],[2,-2],[-6,-2]])box(0,20,x,-2,z,4,8,4);
    for(const y of [-1,4]) {
      box(16,20,-7,y,-3,14,1,6);
      for(const z of [-8,3])box(16,36,-3,y,z,6,1,5);
    }
  }
  const model='mffs:block/'+id+(on?'_active':'');
  return [{model},{y:angle,definition:{elements,textures:resolve(roots[0],model).textures}}];
}
strip(roots,[biometric(false),biometric(true),moving('projector',false,0),moving('projector',true,37),
  moving('coercion_deriver',false,0),moving('coercion_deriver',true,45)],file,192);
