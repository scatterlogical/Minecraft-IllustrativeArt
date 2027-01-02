'use strict';
const entries=[];
function add(key,paint,alpha='opaque'){
  entries.push({key:'block/'+key,composition:true,alpha,draw(ctx){
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(paint(k));
  }});
}
// Power is displayed in hexadecimal. Give B and D a spine and keep the slash on zero.
const digits=[
  'M6 3H10L11 4V12L10 13H6L5 12V4ZM5 11L11 5','M5 5L8 3V13M5 13H11',
  'M5 4L6 3H10L11 4V7L5 11V13H11','M5 3H10L11 4V7L9 8H6M9 8L11 9V12L10 13H5',
  'M5 3V8H11M10 3V13','M11 3H5V8H10L11 9V12L10 13H5',
  'M11 3H7L5 5V12L6 13H10L11 12V9L10 8H5','M5 3H11L7 13',
  'M6 3H10L11 4V7L10 8H6L5 9V12L6 13H10L11 12V9L10 8H6L5 7V4Z',
  'M5 13H9L11 11V4L10 3H6L5 4V7L6 8H11','M5 13V5L7 3H9L11 5V13M5 8H11',
  'M5 13V3H9L11 4V6L9 8H5M9 8L11 10V12L9 13H5','M11 5L10 3H6L5 4V12L6 13H10L11 11',
  'M5 3H9L11 5V11L9 13H5Z','M11 3H5V13H11M5 8H10','M11 3H5V13M5 8H10'
];
add('basic_gauge_inner',k=>k.r(0,0,16,16,'313538',.78),'translucent');
digits.forEach((d,i)=>add('basic_gauge_p'+i,k=>
  k.r(0,0,16,16,'1d272e',.4)+k.repeat(4,j=>k.spin(j*90,8,8,k.panel(0,0,16,1.14,'627174',.22)))+
  k.pen(d,'500f18',2.23)+k.pen(d,'df182a',1.68)+k.move(-.13,-.19,k.pen(d,'ff6151',.48)),'translucent'));
const dark='332e31',steel='767477',red='ad190b';
for(const face of ['off','on','bottom'])add('control_box_block_'+face,k=>{
  const on=face!=="bottom";
  return k.fill(dark)+k.panel(0,0,16,16,'524d4e',.47)+k.panel(3,3,10,10,steel,.83)+
    k.disk(8,8,4,'474347',10)+k.disk(8,8,3.06,dark,10)+k.bauble(8,8,2,on?'acd0ed':'211c1c',on)+
    (on?k.panel(6,6,1,1,face==="on"?"13672e":"751217",.15):"")+
    ['990e11','21518e','f8cc27','2cc777'].map((color,i)=>k.spin(i*90,8,8,k.panel(7,0,2,2,color,.26))).join('');
});
add('basic_lever',k=>k.tile('timber',{boards:2,color:'7d5530',angle:90,depth:14})+
  k.r(8,0,8,16,dark)+k.panel(8,0,8,16,'494649',.61)+k.gleam(9,1,6,14,.104));
add('relay_block',k=>k.stone('827c7d',12,7)+k.r(0,0,2,16,'794734')+
  k.panel(0,0,2,2,'fa1f12',.29)+k.panel(2,0,2,2,'590906',.28)+k.panel(0,2,2,6,'855634',.31));
add('relay_track',k=>k.stone('590500',9,6)+k.crop(k.stone('ce1c09',14,6),[8,0,8,16]));
add('track_particle',k=>k.stone(red,16,5));
add('track',k=>k.repeat(4,i=>k.spin(90*i,8,8,k.r(7,0,2,8,'a09a97')+k.r(7.32,0,1.28,8,'e3dfdf')+
  k.r(7.48,0,.36,8,'ffffff')))+k.panel(7,7,2,2,'f2e9e6',.24),'cutout');
add('track_connection',k=>{
  const pin=k.fill('bfbebc')+k.panel(6,6,4,4,'dad5d4',.42)+k.bauble(8,8,1.4,'f6eeee');
  return [[0,0,16,6],[0,10,16,6],[0,6,6,4],[10,6,6,4],[6,7,4,2],[7,6,2,1],[7,9,2,1]]
    .map(region=>k.crop(pin,region)).join('');
},'cutout');
module.exports=entries;
