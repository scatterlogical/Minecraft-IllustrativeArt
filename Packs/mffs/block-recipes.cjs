'use strict';
const regions=require('./regions.json');
const entries=[];
function add(key,alpha,draw) {
  entries.push({key,alpha,composition:true,draw(ctx){return draw(ctx.use('seasonal')(ctx));}});
}
const steel='525456',rim='1e2127',light='909599',blue='399eff',red='be3f43',mint='6ffbdd';
const casing=k=>k.fill(rim)+k.panel(.45,.45,15.1,15.1,steel,.92)+k.repeat(4,i=>k.spin(90*i,8,8,
  k.bauble(1.61,1.61,.57,light)));
add('block/machine_block','opaque',k=>k.atlas(casing(k)));
function ward(k,phase,color,nx=1,ny=1) {
  const {repeat,pen,tau}=k;
  const pulse=.5+.5*Math.sin(phase*tau);
  const cells=repeat(4*ny+1,j=>repeat(nx*2+2,i=>k.move(8*i-8+j%2*4,4*j,
    pen('M-4 -1L0 -3 4 -1V1',color,.99,.22)+pen('M-4 -1L0 -3 4 -1V1',color,.35,.51+.24*pulse))));
  return k.r(0,0,16*nx,16*ny,color,.11)+cells+repeat(nx*ny*8,j=>k.move(16*((j>>3)%nx),16*Math.floor(j/(8*nx)),
    ((i)=>
    k.r(i*5%13,1+i*2,2.6,.28,color,.13+.12*Math.sin(phase*tau+i)))(j%8)));
}
add('block/force_field','translucent',k=>k.animate(24,{frametime:1},i=>ward(k,i/24,'eaeaea')));
add('model/force_cube','translucent',k=>({...k.atlas(ward(k,0,'43e7ff',4,2),64),h:256}));
add('fluid/fortron','translucent',k=>k.animate(48,{frametime:1},i=>
  k.tile('fluid',{color:'307caf',glow:'68dbff',phase:i/48,opacity:.867,bubbles:7,bands:4})));
add('model/holo_screen','translucent',k=>k.animate(9,{frametime:2},i=>
  k.r(.45,.45,15.1,15.1,'5cf6ca',.31)+k.pen('M1 5V1H5M11 1H15V5M15 11V15H11M5 15H1V11',mint,.41)+
  k.repeat(4,j=>k.move(8,8,k.scale(1-j*.21,1-j*.19,
    k.pen('M-5 3L-4.7 -1 -3.4 -4 0 -5.4 3 -4.2 4.6 -2 4 2 2 5','dffff9',.47,.9))))+
  k.pen('M4 13L6 11 8 8M7 13L9 10','dffff9',.44)+
  k.r(1,1+i*1.57,14,.9,'efffff',.76)));
for(const on of [false,true]) {
  const end=on?'_active':'';
  add('block/interdiction_matrix_side'+end,'opaque',k=>k.atlas(casing(k)+k.repeat(2,j=>
    k.move(2+j*8,9,k.panel(0,0,4,5,rim,.49)+k.repeat(3,i=>k.panel(.4+i*1.2,.5,.81,4,on?red:'16171a',.16))))+
    k.panel(4,3,8,4,'3a4045',.43)+k.repeat(3,i=>k.panel(5+i*2,4,1,2,on?'fea04f':'5d6266',.22))));
  add('block/interdiction_matrix_vertical'+end,'opaque',k=>k.atlas(casing(k)+k.panel(3,3,10,10,rim,.58)+
    k.panel(4,4,8,8,on?'144da1':'38393e',.72)+k.bauble(8,8,3.5,on?'22d9ff':'313237',on)));
  for(const [machine,parts] of Object.entries(regions))add('model/'+machine+(on?'_on':'_off'),'mapped',k=>{
    const {panel,bauble,repeat,move,r}=k;
    const energy=on?blue:red;
    function part(kind,w,h) {
      const size=Math.min(w,h),cx=w/2,cy=h/2;
      const frame=c=>r(0,0,w,h,rim)+panel(0,0,w,h,c,Math.min(size*.19,.7));
      if(kind==='light')return r(0,0,w,h,on?mint:red);
      if(kind==='core')return frame(rim)+repeat(4,i=>k.spin(i*90,6,6,
        k.pen('M6 6V3H2V0',energy,.8)))+bauble(6,6,3.11,energy,on);
      if(kind==='screen')return h===10?frame('1c504e')+repeat(5,i=>panel(1.3,1.5+i*1.53,4+i*3%4,.62,mint,.11)):
        frame('273436');
      if(kind==='lense')return h===8?frame(rim)+bauble(cx,cy,3.8,on?mint:'3d6571',on):frame(light);
      if(kind==='rotor')return w===4?frame(rim)+panel(.8,.63,2.4,h-1.26,energy,.45):frame(light);
      if(size<3)return frame(kind==='corner'?light:steel);
      if(kind==='corner'&&h>w)return frame(steel)+panel(.7,.6,w-1.4,h-1.2,rim,.51)+
        repeat(3,i=>panel(1.26,h*(.12+i*.28),w-2.52,h*.2,energy,.37));
      if(kind==='corner'||kind.endsWith('out')||kind==='lwall')
        return frame(steel)+panel(w*.24,h*.15,w*.52,h*.7,rim,.35)+bauble(cx,cy,size*.21,energy,on);
      if(size>=10&&machine==='fortron_capacitor')return frame(steel)+repeat(4,i=>
        k.spin(i*90,cx,cy,k.pen('M12 12V6H6V0',energy,.84)+bauble(6,6,1.14,light)))+
        k.disk(cx,cy,6,rim,8)+k.disk(cx,cy,4.5,steel,8)+bauble(cx,cy,2.41,energy,on);
      if(size>=10)return frame(steel)+panel(1,1,w-2,h-2,rim,.58)+panel(1.63,1.63,w-3.26,h-3.26,'40454b',.56)+
        repeat(4,i=>move(i%2?w-2.65:2.65,i>1?h-2.65:2.65,bauble(0,0,.73,light)))+
        k.disk(cx,cy,size*.32,rim,8)+k.disk(cx,cy,size*.26,steel,8)+bauble(cx,cy,size*.14,energy,on);
      return frame(steel);
    }
    const body=parts.map(([kind,x,y,w,h])=>move(x,y,part(kind,w,h))).join('');
    return {...k.atlas(body,128),h:512};
  });
}
module.exports=entries;
