'use strict';
const entries=[];
const add=(key,paint,alpha='opaque')=>entries.push({key:'block/'+key,composition:true,alpha,draw(ctx){
  const k=ctx.use('seasonal')(ctx);
  const art=paint(k);
  return typeof art==='string'?k.atlas(art):art;
}});
const copper='b66248',gold='ce954c',rim='251f28',steel='52505a',red='ff3d21',white='dcdee0';
const shell=(k,c)=>k.fill(rim)+k.panel(0,0,16,16,c,.72);
const bolts=(k,x,y,w,h)=>k.repeat(4,i=>k.bauble(x+(i%2)*w,y+(i>>1)*h,.68,gold));
for(const blue of [true,false])add('coaster_fin_'+(blue?'blue':'red'),k=>shell(k,gold)+
  k.panel(1,1,14,14,'704124',1)+k.panel(2,2,12,12,gold,.72)+k.panel(3,3,10,10,blue?'3360af':'ab2c24',.63)+
  k.panel(4,7,8,2,'ffcf7b',.29)+(blue?'':k.panel(7,4,2,8,'ffcf7b',.29))+bolts(k,2,2,12,12));
add('coaster_fin_frame',k=>({
  ...k.atlas(shell(k,'69462f')+k.panel(2,2,12,12,gold,.71)+bolts(k,2,2,12,12)),
  models:{coaster_fin:require('./fin.json')}
}));
add('coaster_fin_edge',k=>k.fill(steel)+k.panel(7,0,2,16,steel,.22)+
  k.panel(0,7,16,2,steel,.22)+k.bauble(8,8,.91,gold));
add('coaster_sensor_bottom',k=>shell(k,steel)+k.panel(3,3,10,10,rim,.58)+bolts(k,4,4,8,8));
add('coaster_sensor_top',k=>shell(k,gold)+k.panel(3,3,10,10,rim,.67)+k.bauble(8,8,1.96,red,true));
add('coaster_sensor_plate',k=>shell(k,steel)+k.panel(1,1,14,14,gold,.72)+k.disk(8,8,6,rim,8)+
  k.bauble(8,8,3.33,red,true));
add('coaster_sensor_side',k=>shell(k,steel)+k.panel(1,0,14,3,gold,.35)+k.panel(4,6,8,3,gold,.4)+
  k.bauble(9.4,5.33,1.21,red,true)+k.panel(5,10,6,2,rim,.37));
add('station_front',k=>shell(k,'785235')+k.panel(1,2,14,12,gold,.71)+k.panel(2,4,12,9,rim,.64)+
  k.repeat(2,i=>k.panel(4,6+3*i,8-i*2,1.3,'739194',.25))+k.bauble(11,10,1.04,red,true)+bolts(k,2,3,12,10));
add('fog_machine_side',k=>shell(k,copper)+k.panel(2,3,12,9,'873b28',.67)+
  k.repeat(3,i=>k.panel(3,4+i*2.47,10,1.44,copper,.31)));
add('fog_machine_front',k=>shell(k,copper)+k.panel(2,3,12,9,rim,.6)+k.repeat(3,i=>
  k.bauble(5+3*i,5,1.15,[red,'8de85f','ffd465'][i],true))+k.panel(5,7,6,4,steel,.71)+bolts(k,3,4,10,7));
add('fog_machine_tank',k=>shell(k,'8da9ad')+k.panel(1,1,14,2,'bde5eb',.29)+k.gleam(2,1,11,14));
add('fog_machine_nozzle',k=>shell(k,gold)+k.disk(8,7,6,'754430',9)+k.disk(8,7,4.7,gold,9)+
  k.disk(8,7,2.71,rim,9)+k.disk(8,7,1.91,'100f15',9));
add('fog_machine_heater',k=>shell(k,rim)+k.repeat(3,i=>k.panel(3+i*4,3,2,9,'b64920',.56)+
  k.repeat(4,j=>k.panel(3+i*4,4+j*2,2,.86,'ffb53c',.21))));
add('fog_machine_vent',k=>shell(k,steel)+k.repeat(4,i=>k.panel(1,2+i*3.4,14,2,rim,.45)));
add('fog_machine_gauge',k=>shell(k,gold)+k.disk(8,8,7,rim,12)+k.disk(8,8,6.35,'ffedcb',12)+
  k.repeat(9,i=>k.spin(i*30-120,8,8,k.panel(7.64,2.2,.72,1.72,rim,.15)))+
  k.pen('M8 8L11.5 5','c22922',.69)+k.bauble(8,8,.96,rim));
// Each record is a UV face from the full mesh, classified by part, face orientation and paint channel.
const finishes={harness:'292932',shell:'cdced2',frame:'97979a',pad:'26252f',stripe:'dddde2',fairing:'cbccd0',
  bar:'a4a5ad',seat:'656570',chassis:'8d8d94'};
for(const [key,size] of Object.entries({bm_inverted_cart:128,toutatis_cart:256,toutatis_cart_trim:512,
  toutatis_front:128}))add(key,k=>{
  const parts=require('./'+key+'.json');
  const paint=parts.map(([role,side,tint,x,y,w,h])=>{
    const c=k.shade(finishes[role],{u:15,d:-19,n:3,s:0,e:-6,w:-6}[side]);
    const under=k.r(x,y,w,h,c);
    const width=Math.min(w,h);
    if(width<3)return under;
    const lip=Math.min(width*.09,.8);
    if(role==='stripe')return under+k.panel(x,y,w,h,c,lip)+k.gleam(x,y,w,h,.13);
    const plate=k.panel(x,y,w,h,c,lip,role==='seat'?18:27);
    if(width<6||side==='d')return under+plate;
    const seam=role==='seat'||role==='shell'?k.panel(x+1,y+1,w-2,h-2,k.shade(c,10),lip):
      k.repeat(2,i=>k.bauble(x+1.23+i*(w-2.46),y+1.23,.66,k.shade(c,28)));
    return under+plate+seam;
  }).join('');
  return k.atlas(paint,size);
},'mapped');
add('toutatis_front_trim',k=>k.atlas(k.scale(2,2,
  k.fill('6b6b72')+k.repeat(4,i=>k.panel(0,i*4,16,4,'a4a4a8',.31))),32));
add('toutatis_front_detail',k=>shell(k,white)+k.gleam(1,1,14,14,.26));
function cart(full) {
  // Both 0.2.5 variants overshoot the upward floor face by 0.1875 model units.
  const {parts,display}=require('./cart-uv.json');
  const textures={0:'coasterfins:block/toutatis_cart',1:'coasterfins:block/toutatis_cart_floor',
    2:'coasterfins:block/toutatis_cart_trim',particle:'coasterfins:block/toutatis_cart'};
  const order=['north','east','south','west','up','down'];
  const elements=parts.filter(row=>full||row[0]).map(([,from,to,axis,angle,origin,...sides])=>{
    const faces=Object.fromEntries(sides.map(([id,tintindex,...uv],i)=>{
      if(id==='1'&&order[i]==='up'&&uv[1]===16.1875)uv[1]=16;
      return [order[i],{texture:'#'+id,tintindex,uv}];
    }));
    return {from,to,rotation:{axis,angle,origin},faces};
  });
  return {textures,elements,display};
}
add('toutatis_cart_floor',k=>({...k.atlas(k.fill('9a9a9d')+k.repeat(4,i=>k.panel(0,i*4,16,4,white,.33))),
  models:{toutatis_cart:cart(false),toutatis_cart_full:cart(true)}}));
module.exports=entries;
