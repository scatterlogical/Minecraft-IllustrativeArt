'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    if(name.includes('levitite'))return ctx.use('connected-plates')(ctx,name.endsWith('connected')?'omni':'single',
      (k,edge)=>crystal(name,k,edge));
    // The powered base shares the fire sprite but uses fractional half-scale UVs.
    if(name==='adjustable_burner/adjustable_burner'){
      const art=ctx.use('placed-art')(ctx,layout,k=>paint(name,k));
      const k=ctx.use('seasonal')(ctx);
      art.body+=k.scale(8,8,k.r(0,8.75,4,.75,'747371'));
      return art;
    }
    return ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
  }
}));
function crystal(name,k,edge){
  const pearl=name.startsWith('pearl'),c=pearl?'ba858b':'195659',trim=pearl?'ffe1c7':'75cbad';
  return k.fill(c)+k.p([[0,16],[16,0],[10,0],[0,10]],k.shade(c,18))+
    k.p([[10,16],[16,10],[16,16]],k.shade(c,18))+k.pen('M0 16L16 0M0 6L6 0M10 16L16 10',trim,.32,.46)+
    edge(k.panel(0,0,16,1.77,trim)+k.r(0,1.72,16,.23,k.shade(c,-18)),k.panel(14,0,2,2,trim));
}
function paint(name,k,i,n){
  const {panel,port,fill,pen,repeat,shade,ring,brass,iron,ink,bauble,disk}=k;
  const dark='363637',ash='797673',oak='88563a',red='e33925';
  if(name.startsWith('envelope_block')){
    const dye=name.split('/')[1].split('_').slice(1).join('_');
    const c=dye==='light_green'?'81be4d':k.use('workshop-dyes')[dye];
    const fabric=k.tile('textile',{fabric:'canvas',density:8,color:c,depth:12});
    if(name.includes('gearbox'))return fabric+k.rim(ash,1.5)+ring(8,8,5.75,ash)+k.screws(dark);
    return fabric+repeat(4,j=>k.spin(90*j,8,8,panel(0,0,16,1.08,shade(c,-22),.19)+
      repeat(6,l=>k.r(l*2.66+.41,.44,1.53,.22,shade(c,28)))));
  }
  if(name.includes('redstone')){
    if(name.endsWith('indicator'))return fill(dark)+panel(2,0,6,2,'822315')+panel(2,2,6,2,red);
    return fill(name.includes('unpowered')?'6f201a':red)+panel(6,0,4,3,name.includes('unpowered')?'83201b':'ff4027');
  }
  if(name.startsWith('adjustable_burner')){
    const c=name.endsWith('soulful')?'61e9e9':'ffa837';
    return fill(dark)+panel(0,0,8,8,ash)+k.grate(1,1,6,6,4,ink)+panel(0,8,8,8,ash)+
      ring(4,12,3.53,iron)+panel(8,0,8,8,ash)+ring(12,4,3.75,c)+
      repeat(3,j=>panel(8,8+j*2,8,2,shade(dark,8*j)))+panel(8,14.5,8,1.5,iron)+
      panel(9.5,9,6.5,1,c)+panel(9.5,11,6.5,.5,iron);
  }
  if(name.startsWith('custom_break'))return name.endsWith('propeller')?k.wood(oak):
    k.barrel(name.includes('gyro')?ash:oak,brass);
  if(name.endsWith('bearing_side'))return k.barrel(name.startsWith('gyro')?ash:oak,brass);
  if(name.endsWith('bearing_plate'))return (name.startsWith('wood')?k.wood(oak):fill(ash))+
    panel(0,0,8,8,dark)+ring(4,4,3.92,brass)+panel(8,0,8,8,ash)+ring(12,4,3.53,dark)+
    repeat(4,j=>panel(j*4,8,4,8,j%2?dark:brass));
  if(name.endsWith('bearing')){
    const gyro=name.startsWith('gyro'),c=gyro?ash:oak;
    return fill(c)+panel(0,0,6,4,c)+panel(0,0,6,1,brass)+panel(6,0,3,6,dark)+
      port(3,gyro?8.5:7,3,brass,dark)+ring(3,13,2.84,ash)+
      panel(6,8,2,8,brass)+panel(8,8,8,8,dark)+ring(12,12,3.86,brass)+
      repeat(3,j=>panel(8,j*2.52,8,2.5,j===1?brass:c));
  }
  if(name.startsWith('mounted')){
    const copper='c27152';
    return name.endsWith('1')?fill(copper)+repeat(2,j=>panel(0,7*j,7,7,copper)+k.gleam(1,7*j,5,6))+
      repeat(4,j=>panel(7+2*j,0,2,7,j===1?ink:'993a2a'))+panel(8,8,8,8,oak):
      fill(copper)+repeat(4,j=>panel(j*2,0,2,8,copper))+panel(0,8,7,7,copper)+
      port(9,12.5,2,dark,'85c3c7')+panel(8,0,8,3,'95281d')+panel(8,4,8,3,'982921')+panel(0,10.5,7,1.5,'8f3020');
  }
  if(name.includes('propeller')){
    const smart=name.startsWith('smart'),wood=name.endsWith('wood'),c=wood?oak:smart?brass:ash;
    return (wood?k.wood(oak):fill(c))+panel(8,0,8,8,c)+ring(12,4,3.83,dark)+
      panel(8,8,8,8,c)+port(12,12,3.84,brass,smart?'a5d35a':dark)+
      repeat(4,j=>panel(0,j*2,8,2,j===1?brass:c))+panel(0,8,4,1.5,c)+panel(0,13,8,2.5,dark);
  }
  if(name.endsWith('steam_anim'))return k.compose({opacity:.7,body:fill('c9eaf5')+
    repeat(5,j=>pen('M'+(2+3*j)+' 16q'+(2*Math.sin(i/n*k.tau+j))+' -5 0 -8t0 -8','f2fdff',1.82))});
  if(name.endsWith('vent_base'))return fill(dark)+panel(.5,.5,7,7,ash)+ring(4,4,3.35,brass)+
    k.grate(9,2,3.5,3.5,3,iron)+panel(9.5,9.5,5,5,ink);
  if(name.includes('vent_head')){
    const c=name.endsWith('brass')?brass:iron;
    return fill(dark)+repeat(4,j=>k.spin(j*90,8,8,panel(0,0,5,6,c)+panel(0,4,5,1,dark)+
      disk(2.5,2,.8,shade(c,-33),6)))+ring(8,8,4,c);
  }
  throw Error(name);
}
