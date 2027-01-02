'use strict';
const entries=[];
function add(name,paint,alpha='opaque'){
  entries.push({key:'block/'+name,alpha,composition:true,draw(ctx){
    const k=ctx.use('seasonal')(ctx),drawing=paint(k);
    return typeof drawing==='string'?k.atlas(drawing):drawing;
  }});
}
const steel='858589',light='c1c2be',ink='22232c',black='101017',chalk='fffce9';
function casework(k,c,grip=steel){
  const {fill,panel,repeat,spin,bauble}=k;
  return fill('41414b')+panel(0,0,16,16,grip,.54)+panel(2,2,12,12,ink,.48,-38)+
    panel(2.6,2.6,10.8,10.8,c,.36,-19)+repeat(4,i=>spin(i*90,8,8,
      panel(.15,.15,3.12,3.12,grip,.35)+bauble(1.66,1.63,.89,light)+panel(4,.1,8,1.78,grip,.3)));
}
const marks={
  chemical:'M6.2 3.8h3.6M7 4v3l-3 4 1 1h6l1-1-3-4V4M5.8 9.4l2.6-.45 2.2.45',
  energy:'M10 3.5L5.6 8 10.3 7.55 6.45 12.48',
  fluid:'M8 3.6L11.4 8 11.3 10.25 9 12 6.3 11.8 4.46 9.73 5 7.5Z',
  item:'M4.3 6L8 4 11.8 5.9 11.8 10.13 8 12 4.3 10Z M4.3 6L8 8 11.8 5.9M8 8V12',
  redstone:'M5.5 12V4.3H9.8L11 5.55 10.7 7.6 9 8.25H5.5M8.2 8.2L11 12',
  unknown:'M5.5 6L6.3 4.6 9.4 4.3 10.7 5.75 10.4 7.2 7.8 8.7V9.65M7.8 10.8V12.2'
};
for(const [key,d] of Object.entries(marks))add('buffer_'+key,k=>
  casework(k,'68686a','a4a39e')+k.move(.23,.34,k.pen(d,'464549',1.35))+
  k.pen(d,key==='redstone'?'d02d21':chalk,key==='item'?.78:1.08));
function hole(k,x,y,r,c='62636a'){
  return k.panel(x-r,y-r,2*r,2*r,c,.36)+k.panel(x-r*.67,y-r*.67,r*1.34,r*1.34,black,.29,-33);
}
for(const prefix of ['','tunnelled_','tough_']){
  const tunnel=prefix==='tunnelled_',tough=prefix==='tough_';
  function cable(k){
    const {fill,panel,repeat,spin}=k;
    return fill('15131e')+panel(0,0,16,16,'282737',.59)+
      repeat(5,i=>panel(2.5+i*2.25,1.5,1.99,13,'363449',.39))+
      repeat(2,i=>spin(180*i,8,8,panel(0,1.9,16,1.38,'201e2e',.26)))+
      (tunnel?hole(k,8,8,3.18,'39364f'):'')+
      (tough?repeat(2,i=>spin(90*i,8,8,k.pen('M1 1L15 15','13111e',2.3)+
        k.pen('M1 1L15 15','413f56',1.3))):'');
  }
  add(prefix+'cable',cable);
  add(prefix+'fancy_cable',k=>k.place(8,0,8,8,cable(k))+
    k.r(0,0,5,6,'13121f')+k.repeat(3,i=>k.panel(0,i*2,5,1.8,tough?'39384d':'292839',.32))+
    k.panel(0,0,1.13,6,tough?'51516b':'232230',.22),'cutout');
  if(tough)continue;
  const port=t=>tunnel?hole(t,8,8,2.5):'';
  add(prefix+'manager_top',k=>casework(k,black)+k.gleam(3,3,8,10,.065)+port(k));
  add(prefix+'manager_bot',k=>casework(k,'a7a8aa')+k.gleam(3,3,8,10,.18)+port(k));
  const code=[['1','3','2 4','2 3'],['3 1','4 1 1','','      2'],
    ['2 1 1 1','3','2 4','5 1'],['1 3 2',' 2','2 3','1 6']];
  add(prefix+'manager_side',k=>k.animate(4,{frametime:3},frame=>{
    let face=casework(k,black);
    code[frame].forEach((line,row)=>{
      let x=3.68;
      for(const token of line){
        if(token!==' '){
          face+=k.panel(x,4+2.42*row,Number(token)*1.11,.96,'d20f23',.17)+
            k.r(x+.12,4.17+2.42*row,Number(token)*1.11-.25,.27,'ff7866');
          x+=Number(token)*1.11;
        }else x+=.82;
      }
    });
    return face+port(k);
  }));
}
add('printing_press_base',k=>casework(k,'9e9ea0')+k.gleam(3,3,10,10,.13));
add('printing_press_top',k=>k.fill(steel)+k.panel(0,0,16,16,'b2b1ad',.64)+
  k.panel(1,1,14,14,'eeede7',.58)+k.gleam(1.7,1.7,10,12.6,.76)+k.gleam(8.2,5,6,9,.69));
add('test_barrel_tank',k=>k.fill(steel)+k.repeat(6,i=>k.panel(i*16/6,0,16/6,16,'96969a',.27)));
for(const on of [true,false])add('water_intake_'+(on?'active':'inactive'),k=>
  casework(k,on?'286ec5':'548e9f')+k.gleam(3,3,7,10,.25)+k.gleam(8,6,5,7,.21)+
  k.pen('M3 8L5 7.43 9 8.38 11.5 7.4 13 7.8',on?'93e6ff':'7ebfcb',.51));
module.exports=entries;
