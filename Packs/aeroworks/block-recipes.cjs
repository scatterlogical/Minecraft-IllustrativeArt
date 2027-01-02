'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    return ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
  }
}));
function paint(name,k){
  const {panel,fill,repeat,brass,iron,ink,shade,port,ring,disk,bauble,pen}=k;
  const part=name.split('/').pop(),copper='aa5546',leather='553726',dark='3d393b',red='d23526';
  const c=name.includes('copper')?copper:brass;
  if(name.startsWith('controls/wheel/')){
    const grip=part==='wheel'?leather:part==='copper'?copper:k.use('workshop-dyes')[part];
    return fill(dark)+panel(0,0,5,3,iron)+panel(0,3,2,5,dark)+panel(8,0,6,5,grip)+
      repeat(3,j=>panel(8+j*2,0,2,5,shade(grip,j*8-12),.18));
  }
  if(name.includes('button/copper/base')){
    const buttons=Number(part.slice(-1)),s=buttons===3?6:8;
    return fill(c)+panel(0,0,s,s,c)+panel(s,0,s,s,shade(c,-24))+panel(0,s,s-2,s-2,ink)+
      repeat(buttons*buttons,j=>disk((j%buttons+.5)*s/buttons,(Math.floor(j/buttons)+.5)*s/buttons,s/buttons*.31,
        dark,8));
  }
  if(name.endsWith('/button')||name.endsWith('/buttons'))return fill(dark)+panel(0,0,2,2,c)+
    panel(0,2,2,2,red)+panel(2,0,5,4,dark)+port(3.5,8.5,3.45,iron,ink);
  if(part==='control_stand')return fill(dark)+repeat(3,j=>panel(0,j*2,8,2,leather)+
    panel(8,2.25+j*2,2,1.5,iron)+panel(10,2.5+j*2,2,1.5,leather))+
    repeat(3,j=>panel(0,8+j*2,11,2,dark)+panel(0,8+j*2,11,.33,brass))+
    panel(0,0,2,3,copper,.09)+panel(.25,.25,1.5,2.25,dark,.09)+
    repeat(3,j=>panel(.3,.27+j*.33,1.4,.32,iron,.05)+panel(.29,1.29+.4*j,1.42,.38,dark,.06))+
    panel(.26,8,1.24,1.75,copper,.09)+panel(.45,8.25,.87,1.2,dark,.09)+panel(8,.25,2,1.75,copper,.14);
  if(part==='controldesk')return k.wood('724125',0,8)+panel(0,0,4,3.5,dark)+panel(5.5,0,4.5,3.5,leather)+
    panel(0,6.5,16,1.5,brass)+repeat(4,j=>panel(4*j,8,4,3.25,leather)+panel(4*j,8,4,.42,brass))+
    panel(0,12,16,1,brass)+panel(5.5,0,2.5,3.5,leather)+panel(8,.5,1,3.5,brass,.14)+
    repeat(4,j=>panel(.5,8+.81*j,3,.8,shade(leather,9*j),.1)+panel(5.5,.85*j,2.5,.8,leather,.09));
  if(name.includes('/joystick/'))return part==='copper'?fill(copper)+panel(0,0,6,6,copper)+
    port(3,3,2.63,dark,leather)+panel(0,6,6,3,copper)+panel(0,9,6,6,dark):
    fill(dark)+panel(0,0,1,5,leather)+ring(4.5,1.5,1.5,iron)+panel(7,0,2,2,brass);
  if(name.endsWith('/arm')||part==='copper_arm')return fill(dark)+repeat(2,j=>
    panel(0,6*j,6,6,iron)+port(3,3+j*6,2,c,dark))+panel(6,0,2,6,c);
  if(name.includes('/lever/')||name.endsWith('yoke/copper/base'))return fill(dark)+
    panel(0,0,4,5,c)+panel(4,0,4,5,c)+panel(1.3,.7,1.4,3.6,ink)+panel(5,1,2,3,dark);
  if(name.includes('/pedal/'))return fill(dark)+k.grate(0,0,3,5,4,part==='copper'?c:iron)+panel(4,0,2,5,c);
  if(name.includes('/throttle/')&&part.startsWith('handle_')){
    const grip={r:'c64b45',b:'4272bc',g:'338656',o:'ec943b',a:'dda740'}[part.slice(-1)];
    return fill(grip)+panel(0,0,1,2,grip,.13)+panel(1,0,1,1,grip,.11)+
      repeat(4,j=>panel(j%2*4,4+2*(j>>1),4,2,grip,.31));
  }
  if(part.includes('quadrant')){
    if(part.endsWith('front'))return fill(dark)+repeat(3,j=>panel(0,j*1.5,10,1,c));
    if(part.endsWith('side'))return fill(dark)+panel(3,5,4,2,iron)+panel(0,7,10,3,c);
    return fill(dark)+panel(0,5.5,11,5,c)+panel(0,11,11,5,c)+panel(1,10,9,5,c)+
      repeat(6,j=>panel(1+j*1.5,6,.42,1.3,ink))+panel(1,8,9,1.26,ink);
  }
  if(name.includes('/yoke/'))return fill(dark)+panel(2,0,3,3,c)+panel(8,0,2,5,leather)+
    panel(10,0,4,7,c)+port(12,4,2,c,ink)+port(12,10,2,c,leather);
  if(part==='redstone_panel')return fill('711c17')+panel(0,0,8,1,red)+panel(0,1,8,1,'8c251d');
  if(part==='flywheel')return fill(ink)+panel(0,0,16,1.5,brass)+ring(4,6,4,dark)+
    ring(12,5,3.5,iron)+repeat(4,j=>panel(j*2,10,2,4,dark));
  if(name==='gyroscope/block')return k.compose({opacity:.88,body:fill(dark)+
    repeat(2,j=>panel(0,4.5*j,8,4.5,iron)+panel(1,4.5*j+1,6,2.5,ink)+
      pen('M1 '+(2+j*4.5)+'h6',brass,.45))});
  if(part==='antenna')return fill(leather)+panel(3,0,1,7,dark)+panel(3,0,1,1,brass);
  if(part==='block')return fill(leather)+panel(0,0,8,8,brass)+ring(4,4,3.32,leather)+
    panel(8,8,8,8,brass)+panel(0,8,8,8,leather);
  if(part==='handle')return fill(dark)+panel(14,6,2,10,brass)+panel(3,10,2,6,leather)+disk(12,12,1,iron,6);
  if(part==='handle_stand')return k.wood(leather)+repeat(4,j=>panel(j*4,4,4,4,leather)+panel(j*4,4,4,.7,brass));
  if(part==='indicator_empty')return fill('ede8ee')+panel(0,0,2,2,'fcfcfa',.17);
  if(part==='indicators')return fill(dark)+[red,'428adc','52ad4a','c358b6'].map((d,j)=>
    bauble(j===3?4:1,j===3?1:j*3+1,1,d)).join('');
  if(part.endsWith('_servo')){
    const step=part.startsWith('stepper');
    return k.wood('7d4a2c')+k.rim(brass,2)+panel(3,3,10,10,leather)+
      (step?port(8,8,4,brass,ink):panel(3,6,10,4,brass)+panel(4,7,8,2,'802020'))+k.screws(leather);
  }
  throw Error(name);
}
