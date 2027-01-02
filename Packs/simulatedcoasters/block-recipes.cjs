'use strict';
const entries=[],masks=require('./masks.json');
const steel='50505b',rim='22222b',iron='898993',silver='c2c0ba',oak='815030',glue='69b54c';
function add(key,paint,size=16,alpha='mapped') {
  entries.push({key:'block/'+key,alpha,composition:true,draw(ctx){
    const k=ctx.use('seasonal')(ctx);
    const drawing=paint(k);
    if(typeof drawing!=='string')return drawing;
    const mask=masks[key.split('/').pop()];
    return k.atlas(mask?k.crop(drawing,...mask):drawing,size);
  }});
}
const anchor=(name,fn)=>add('coaster_anchor/'+name,fn);
const cart=(name,fn,size)=>add('coaster_cart/'+name,fn,size);
const track=(name,fn,size=32)=>add('coaster_track/'+name,fn,size);
const plate=(k,x,y,w,h,c)=>k.r(x,y,w,h,rim)+k.panel(x,y,w,h,c,Math.min(.6,w/5,h/5));
const hub=(k,x,y,r,c)=>k.disk(x,y,r,rim,10)+k.disk(x,y,r*.84,c,10)+k.bauble(x,y,r*.42,silver);
const grille=(k,x,y,w,h)=>plate(k,x,y,w,h,steel)+k.repeat(4,i=>
  k.panel(x+w*(.11+.21*i),y+.88,w*.15,h-1.76,iron,.25));
const hatch=k=>grille(k,0,0,16,16)+k.repeat(4,i=>k.spin(i*90,8,8,k.bauble(1.62,1.62,.94,light)));
const light='aaaab1';
anchor('anchor_top',hatch);
anchor('anchor_side',k=>plate(k,0,8,16,8,steel)+plate(k,1,10,14,4,rim)+k.panel(2,11,12,2,iron,.36));
anchor('anchor_bottom',k=>plate(k,0,0,16,16,'414047')+k.gleam(1,1,14,14,.09));
anchor('anchor_shaft_casing_front',k=>plate(k,2,2,12,12,oak)+hub(k,8,8,5.6,steel)+k.disk(8,8,3.91,'161317',10));
anchor('anchor_shaft_casing_side',k=>k.crop(k.tile('timber',{color:oak,boards:4,angle:90}),[1,2,14,12]));
anchor('track_anchorpoint_nub',k=>plate(k,3,0,10,10,rim)+hub(k,8,5,4.2,steel)+plate(k,3,10,10,6,steel));
cart('bearing_top',k=>plate(k,0,0,16,16,iron)+hub(k,8,8,7.4,glue)+k.repeat(5,i=>
  k.spin(i*72,8,8,k.bauble(8,3,1.43,'93d655'))));
cart('bearing_side',k=>k.repeat(4,i=>plate(k,i*4,0,4,4,steel)+k.bauble(i*4+2,2,1.12,iron)));
cart('bearing_base_top',k=>hatch(k)+hub(k,8,8,4.8,steel));
cart('bearing_base_bottom',k=>plate(k,0,0,16,16,steel)+hub(k,8,8,5.6,'42424a'));
cart('bearing_base_side',k=>grille(k,0,7,16,9)+plate(k,0,12,16,2,iron));
cart('bearing_support',k=>k.r(0,0,32,32,rim)+plate(k,0,3,28,4,steel)+plate(k,5,20,18,3,steel)+
  k.repeat(2,i=>hub(k,4+20*i,4,3.3,steel)+hub(k,7+14*i,21,2.26,iron)),32);
cart('wheel',k=>k.fill(rim)+plate(k,0,0,14,3,steel)+hub(k,1.5,4.5,1.5,iron)+hub(k,4.5,13.5,1.5,steel)+
  plate(k,13,10,3,6,iron));
track('track_anchorpoint_connection',k=>grille(k,2,3,12,10),16);
track('track_anchorpoint_connection_side',k=>plate(k,3,1,10,6,steel)+k.panel(4,3,8,2,iron,.4),16);
for(const lift of [false,true])track('track_anchorpoint_girder'+(lift?'_chainlift':''),k=>
  plate(k,0,0,8,16,steel)+k.panel(2,0,4,16,lift?oak:iron,.5)+plate(k,8,8,8,8,iron)+hub(k,12,12,3.8,rim)+
  (lift?k.crop(k.tile('timber',{color:oak,boards:4,angle:90}),[8,0,8,8]):''),16);
track('andesite_cut_polished',k=>k.tile('rock',{color:'96969e',depth:16,seed:79})+
  k.pen('M.32 .32H15.68V15.68H.32Z','666672',.64),16);
for(const dyed of [false,true])track('middle_beam'+(dyed?'_dyed':''),k=>{
  const c=dyed?'cacaca':steel;
  return k.repeat(2,i=>plate(k,i*11,0,10,8,c)+hub(k,5+i*11,4,2.7,dyed?'eeeeee':iron)+
    plate(k,0,9+6*i,8,5,c)+plate(k,8,9+6*i,10,5,c));
});
for(const type of ['standard','standard_dyed','portal']) {
  const dyed=type.endsWith('dyed'),portal=type==='portal';
  const c=dyed?'d7d7d7':portal?'ad79ee':steel,edge=portal?'f6d0ff':dyed?'ffffff':iron;
  const key=dyed?'standard_track_dyed':type+'_track';
  track(key,k=>{
    const rail=(x,y)=>plate(k,x,y,8,4,c)+k.r(x,y+.61,8,.83,edge);
    return k.repeat(2,i=>plate(k,11*i,0,11,2,c)+plate(k,0,2+4*i,11,4,c)+
      plate(k,12+4*i,3,3,2,edge)+k.bauble(2+7*i,4,1,edge))+
      rail(0,12)+rail(0,17)+rail(7,23)+plate(k,22,4,3,4,edge);
  });
}
track('standard_track_crossing',k=>k.r(0,0,32,32,'969398')+k.repeat(4,i=>
  k.spin(90*i,16,16,plate(k,1,1,30,3,steel)+k.bauble(3,3,1.4,iron)))+grille(k,5,5,22,22));
track('portal_track_mip',k=>k.repeat(4,i=>plate(k,0,8*i,32,8,'b185ce')+k.r(0,i*8+2,32,2,'e8c3f4')));
add('balloon/red_balloon',k=>k.r(0,0,32,32,'be2233')+k.repeat(3,i=>{
  const x=i===1?14:0,y=i===2?14:0;
  return plate(k,x,y,14,14,i===1?'c52331':'ec3341')+k.gleam(x+2,y+1,6,6,.17);
})+plate(k,15,21,6,6,'952534'),32);
add('chain_lift/chain_connection',k=>plate(k,0,0,16,16,'403f44')+plate(k,3,11,10,5,rim));
add('chain_lift/chain',k=>{
  const d='M4 1L6 2V6L5 8H3L2 7V2Z';
  const body=k.pen('M4 6V10',rim,2.13)+k.pen(d,'181820',2.4)+k.pen(d,steel,1.43)+
    k.pen('M2 6V2L4 1',iron,.57);
  return {...k.atlas(body,8),h:80};
});
add('merging_glue/merging_glue',k=>k.repeat(7,i=>k.bauble(4+i*7%9,4+i*4%9,2.62,glue)));
add('merging_glue/strand',k=>k.pen('M0 8L4 7.6 10 8.6 14 8 16 8',glue,2.61)+k.bauble(6,8,2.17,glue));
add('rivet/rivet',k=>k.fill(steel)+hub(k,5,5,5,steel)+plate(k,0,10,10,2,rim)+plate(k,12,4,4,6,iron));
module.exports=entries;
