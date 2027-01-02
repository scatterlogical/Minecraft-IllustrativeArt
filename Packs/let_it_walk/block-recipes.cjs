'use strict';
const entries=[],masks=require('./masks.json');
const iron='858483',steel='474c50',dark='20222a',copper='be694d',silver='c1beb5',wood='82512b';
function add(name,n,paint){
  const mask=masks[name.split('/').pop()];
  entries.push({key:'block/'+name,composition:true,alpha:mask?'mapped':'opaque',draw(ctx){
    const k=ctx.use('seasonal')(ctx);
    const body=paint(k);
    if(typeof body!=='string')return body;
    return k.atlas(mask?k.crop(body,...mask):body,n);
  }});
}
function casing(k,context){
  return k.tile('connected',{surface:'plate',color:'313538',trim:'616467',accent:iron,width:16,depth:28,...context});
}
add('klaxium_casing',16,k=>casing(k,{}));
add('klaxium_casing_connected',128,k=>{
  const clip='<defs><clipPath id="slot"><rect width="16" height="16"/></clipPath></defs>';
  return k.atlas(clip+[...k.use('create-omni').layouts()].map(([i,c])=>k.move(i%8*16,(i>>3)*16,
    '<g clip-path="url(#slot)">'+casing(k,c)+'</g>')).join(''),128);
});
function tools(k,n){
  const {panel,repeat,move,shade,disk,bauble,place,tile,r,gleam}=k;
  const base=r(0,0,n,n,dark);
  const plate=(x,y,w,h,c=steel)=>r(x,y,w,h,shade(c,-43))+panel(x,y,w,h,c,Math.min(w/5,h/5,.62));
  const pad=(x,y,w,h,c=steel)=>plate(x,y,w,h,c)+panel(x+1,y+1,w-2,h-2,shade(c,-23),.43,-32)+
    gleam(x+1.5,y+1.5,w-3,h-3,.063);
  const pin=(x,y,r,c=iron)=>disk(x,y,r,dark,10)+disk(x,y,r*.86,c,9)+bauble(x,y,r*.54,silver);
  const log=(x,y,w=16,h=w)=>k.crop(place(x,y,w,h,tile('timber',{color:wood,endgrain:true,depth:21,seed:8})),[x,y,w,h]);
  const plank=(x,y,w,h)=>k.crop(place(x,y,w,h,tile('timber',{color:wood,depth:15,seed:5,boards:3})),[x,y,w,h]);
  const band=(x,y,w,h)=>plate(x,y,w,h,copper)+gleam(x+.6,y+.5,w*.5,h-1,.17)+
    repeat(2,i=>bauble(x+1.46+i*(w-2.92),y+h/2,Math.min(.82,h*.22),'d98667'));
  const edge=(x,y,w,h)=>plate(x,y,w,h,iron)+gleam(x,y,w*.4,h,.21);
  const sleeve=(x,y,w,h)=>edge(x,y,w,h)+band(x,y+1.28,w,h-2.56);
  const bearing=(x,y,w)=>pad(x,y,w,w)+pin(x+w/2,y+w/2,w*.37);
  const lamp=(x,y,on)=>disk(x,y,2.37,dark,8)+bauble(x,y,1.76,on?'f2321d':'590c0b',on);
  const rails=(list,c=steel)=>list.map(v=>plate(...v,c)).join('');
  return {base,plate,pad,pin,log,plank,band,edge,sleeve,bearing,lamp,rails};
}
add('reinforced_spruce_log',32,k=>{
  const {sleeve,log,edge}=tools(k,32);
  return sleeve(0,0,16,16)+edge(16,0,16,16)+log(17.4,1.4,13.2);
});
add('allay_vessel_glass',16,k=>k.fill('b7dce0')+k.r(2,1,12,1,'e2f8f6')+k.r(3,2,9,9,'f1ffff'));
function frame(k){
  const {base,pad,edge}=tools(k,32);
  return base+edge(0,0,10,2)+edge(0,14,10,2)+pad(0,3,10,10)+edge(15,0,1,16);
}
add('allay_cage',32,k=>{
  const {pad,log,edge,sleeve,lamp}=tools(k,32);
  return frame(k)+pad(0,16,16,16,copper)+lamp(8,24,false)+edge(16,0,16,16)+log(18,2,12)+
    sleeve(16,16,16,16)+edge(16,19,2,11)+edge(30,19,2,11)+lamp(14,14,false);
});
for(const on of [false,true]){
  const suffix=on?'_activated':'';
  add('connector_block'+suffix,32,k=>{
    const {pad,lamp,log,edge,band}=tools(k,32);
    return frame(k)+pad(0,16,16,16,copper)+lamp(8,24,false)+edge(16,0,16,16)+log(19,3,10)+
      k.repeat(4,i=>k.spin(i*90,24,8,k.bauble(18,2,1.25,on?'ed3722':wood,on)))+edge(16,16,16,16)+
      band(16,21,16,9)+k.repeat(3,i=>lamp(19+i*5,18.5,false))+k.panel(22,30,4,2,on?'fe3021':'4a0707',.3);
  });
  add('redstone_plunger'+suffix,16,k=>{
    const {base,plate,edge}=tools(k,16);
    return base+edge(0,0,8,2)+edge(0,2,8,8)+edge(8,2,8,8)+plate(9,3,6,6,on?'e9231d':'520a09')+
      k.disk(4,6,3.27,on?'f32216':'4d1719',8)+k.disk(4,6,2.18,dark,8);
  });
}
add('cord_connector',4,k=>k.r(0,0,4,4,iron)+k.panel(0,0,4,4,iron,.23)+k.bauble(2,2,1.25,'770c10'));
add('cord_anchor',16,k=>{
  const {base,pad,rails}=tools(k,16);
  return base+pad(0,0,6,6)+rails([[6,0,6,3],[6,3,6,3],[0,6,10,5],[0,11,10,2],[13,0,2,5]],iron);
});
add('signal_lever',16,k=>{
  const {base,pad,rails,plate}=tools(k,16);
  return base+pad(0,1,6,8)+pad(3,10,8,6)+rails([[6,1,2,8],[0,10,2,6],[12,4,2,7]])+
    plate(12,0,4,4,copper)+plate(12,12,4,4,copper);
});
add('control_board',32,k=>{
  const {edge,band,sleeve,lamp}=tools(k,32);
  return edge(0,0,32,32)+k.repeat(3,i=>band(1,1+4.85*i,14,4.36))+sleeve(0,16,16,16)+
    k.repeat(2,i=>k.move(16,i*16,band(0,5,16,9)+
      k.repeat(3,j=>lamp(3+j*5,3,false))))+lamp(24,24,false);
});
add('control_desk',64,k=>{
  const {base,band,plank,edge,sleeve,lamp,log}=tools(k,64);
  return base+edge(0,0,16,13)+band(0,2,16,10)+edge(16,0,16,13)+
    k.repeat(6,i=>lamp(19+i%3*5,3.5+6*Math.floor(i/3),false))+
    plank(0,13,16,12)+log(0,25,16,12)+sleeve(16,13,12,13)+lamp(22,18,false)+
    band(4,38,12,4)+band(0,43,16,4)+plank(28,13,16,12)+plank(28,25,16,12)+
    sleeve(44,13,16,13)+sleeve(44,26,16,13)+k.repeat(2,i=>edge(28+16*i,39,16,4)+plank(28+16*i,43,16,12))+
    edge(32,1,16,2)+edge(36,8,3,4);
});
function walker(name,n,paint){
  add('walker/'+name,n,k=>{
    const t=tools(k,n);
    return t.base+paint(k,t);
  });
}
walker('attach',32,(k,{rails,edge,pad})=>k.repeat(3,i=>pad(0,8*i,16,8)+edge(16,8*i,16,8))+
  rails([[0,24,16,3],[0,27,16,3],[16,24,8,3],[16,27,16,3],[24,24,4,3]],iron));
walker('claw_foot',64,(k,{log,pad,pin,rails,edge,band})=>
  pad(0,0,14,14)+log(2,2,10)+log(0,14,14)+edge(15,10,14,2)+
  rails([[31,20,6,6],[38,20,6,5],[52,42,6,4]],wood)+pin(34,23,2.37)+
  k.repeat(2,i=>pad(16+32*i,48,16,16)+log(18+32*i,50,12))+band(32,52,16,12));
for(const triple of [true,false]){
  walker(triple?'claw_foot_multi3':'claw_foot_multiblock',64,(k,{log,plank,sleeve,band,edge,pad})=>{
    let b=sleeve(0,4,32,12)+log(32,0,16)+edge(48,0,16,16)+band(1,20,triple?11:12,5)+
      sleeve(16,20,triple?24:12,triple?12:8)+plank(48,16,16,16);
    // NE and SW point to the opposite quadrant with both axes reversed.
    // The two-block version leaves a one-pixel gutter on each side of every crop.
    const a=triple?16:14,lo=triple?32:33;
    const stamp=pad(lo,lo,2*a,2*a,iron)+log(lo+1.5,lo+1.5,2*a-3);
    const cap='<use href="#cap"/>';
    const corners='<defs><g id="cap">'+stamp+'</g></defs>'+
      k.crop(cap,[lo,lo,a,a])+k.move(16-a,16-a,k.crop(cap,[lo+a,lo+a,a,a]))+
      k.spin(180,lo+a,48,k.crop(cap,[lo+a,lo,a,a]))+k.spin(180,48,lo+a,k.crop(cap,[lo,lo+a,a,a]));
    if(triple)return b+edge(0,32,32,2)+sleeve(0,34,32,14)+sleeve(0,48,16,16)+
      corners;
    return b+log(32,16,16)+log(48,0,16)+sleeve(0,32,16,16)+sleeve(16,32,14,14)+
      corners;
  });
}
walker('leg_joint',64,(k,{log,plank,band,bearing,edge,rails,pad})=>
  pad(2,12,14,14,iron)+log(3,13,12)+log(2,27,14)+edge(16,9,14,2)+edge(16,26,14,2)+
  edge(0,51,18,4)+edge(0,55,4,4)+band(21,52,9,12)+band(38,36,7,12)+
  k.panel(22,59,7,5,'780f0c',.33)+k.panel(38,43,7,5,'780f0c',.33)+
  rails([[29,2,4,4],[44,0,10,10],[54,0,10,10]])+bearing(31,20,6)+
  band(38,20,6,5)+pad(49,14,14,14,iron)+log(50,15,12));
function axle(t){
  return t.bearing(0,0,14)+t.plate(17,0,3,14)+t.bearing(21,0,14)+t.bearing(48,2,10)+
    t.pad(48,24,10,10)+t.rails([[36,0,3,5],[41,0,1,4],[59,2,3,10],[22,15,8,8],[31,20,4,4],[31,25,11,4]]);
}
walker('hinge',64,(k,t)=>axle(t)+t.bearing(0,33,12)+t.bearing(20,24,10)+t.bearing(44,15,8)+
  t.rails([[0,15,5,6],[6,15,6,6],[13,15,8,8],[0,25,6,3],[0,29,12,3],[0,47,12,3],[13,33,6,12],
    [14,46,5,12],[20,46,5,4],[20,36,7,2],[21,40,2,2],[21,43,2,2],[28,36,2,2],[31,15,12,4],[31,30,7,4]])+
  t.pin(9,18,2.55));
walker('spiked_foot',64,(k,t)=>axle(t)+t.pad(32,36,10,6)+
  t.rails([[42,48,4,4],[47,48,4,4],[56,45,2,6],[59,49,2,2],[62,49,2,2]])+
  k.repeat(3,i=>t.edge(37+i*5,53,4,8)+t.edge(56+3*i,52,2,10))+t.edge(53,53,2,8));
walker('jet_foot',64,(k,t)=>axle(t)+t.bearing(1,1,12)+t.bearing(22,15,8)+t.pad(53,15,10,8)+
  t.rails([[14,1,2,8],[31,36,16,8],[31,45,16,3],[31,49,16,2],[31,52,16,2],[39,55,6,2],
    [48,36,6,8],[48,45,6,3],[50,49,6,2],[54,36,2,8],[57,43,2,8],[61,51,3,12]],'595e60'));
walker('engine',48,(k,t)=>t.pad(0,0,12,13)+t.bearing(12,1,8)+t.bearing(20,0,10)+
  t.rails([[0,13,13,4],[13,13,12,4],[0,17,12,4],[12,10,8,2],[24,10,2,2],[26,10,3,2],[30,0,2,10],
    [30,11,2,6],[17,34,3,14],[36,34,3,5],[41,34,1,4]])+
  t.pad(0,22,14,10)+t.pad(15,22,12,10)+t.pad(28,20,14,12)+t.pad(33,9,14,10)+
  t.bearing(0,34,14)+t.bearing(21,34,14)+k.repeat(3,i=>t.plate(2,23.7+2.56*i,10,1.7,dark)));
module.exports=entries;
