// Mechanical tools shared by standalone CNC equipment and their factory rows.
'use strict';
const {polygon,move,group}=require('../core.cjs');
const {tube,strap,disk,bolt}=require('../hardware.cjs');
const {radial,prism}=require('./flux.cjs');
const {window,lens,screen,roller}=require('./machining.cjs');
const {dark,iron,steel,teal,carbon,copper}=require('./multiblock.cjs');

function ram(x,y,w,h,on,progress,side=false) {
  const t=on?Math.min(1,Math.max(0,progress)):0;
  const n=y+Math.min(0.46*h,0.6*h-9)*t;
  return window(x,y,w,h)+tube(x+w*0.39,y+4,w*0.22,n-y+8,steel,32)+
    strap(x+8,n+9,w-16,h*0.15,side?steel:iron,28)+
    strap(x+8,y+h*0.75,w-16,h*0.15,iron,28);
}
function lathe(x,y,w,h,on,progress) {
  const t=on?progress:0;
  return window(x,y,w,h)+tube(x+0.35*w,y+8,0.3*w,h-16,copper,26)+
    strap(x+6,y+6,w-12,11,steel,25)+strap(x+6,y+h-16,w-12,10,steel,25)+
    polygon([[x+w-7,y+17+t*(h-49)],[x+w*0.55,y+26+t*(h-49)],[x+w-7,y+31+t*(h-49)]],'c9c8ce');
}
function rollStand(x,y,w,h,phase) {
  const pitch=(w-13)/2;
  return window(x,y,w,h)+roller(x+6,y+7,pitch,h-14,phase)+roller(x+7+pitch,y+7,pitch,h-14,-phase);
}
function spindle(kind,on,position) {
  let body=screen(1,5,47,50,on);
  if(kind==='lathing')body+=lathe(51,2,49,70,on,position);
  if(kind==='rolling_mill')body+=rollStand(51,2,49,70,position);
  if(kind==='stamping')body+=ram(51,2,49,70,on,position);
  return body;
}

function shredder(x,y,w,h,phase) {
  const pitch=(w-16)/7;
  let body=window(x,y,w,h);
  for(let i=0;i<7;i++) {
    const u=x+8+pitch*i;
    const offset=(phase+i)%2?6:0;
    body+=tube(u,y+8+offset,pitch-3,h*0.5-9,iron,24)+tube(u,y+h*0.5+6-offset,pitch-3,h*0.5-13,steel,28);
  }
  return body;
}

function blower(x,y,r,phase,on) {
  const spokes=radial(polygon([[59,63],[43,38],[47,12],[65,7],[84,10],[72,34],[67,61]],steel)+
    polygon([[59,63],[43,38],[47,12],[65,7],[57,28]],iron));
  const blades=group('rotate('+(phase*90)+' 64 64)',spokes);
  return move(x,y,group('scale('+r/64+')',move(-64,-64,
    disk(64,64,63,dark,12,-30)+blades+bolt(64,64,15,on?teal:iron))));
}
function gauge(x,y,r,color,angle) {
  return move(x,y,group('scale('+r/24+')',disk(0,0,23,steel,10,26)+disk(0,0,19,'afa89a',10,-28)+
    polygon([[-15,-5],[-12,-11],[1,-15],[12,-11],[15,-5],[8,-7],[0,-10],[-9,-7]],'635440')+
    group('rotate('+angle+')',polygon([[-3,4],[0,-17],[2,3]],color))+bolt(0,0,4,carbon)));
}
function twins(x,y,width,height,liquid) {
  let body='';
  for(const u of [x,x+width/2]) {
    const w=width/2-2;
    body+=window(u,y,w,height);
    if(liquid)body+=polygon([[u+6,y+height-6],[u+6,y+height*0.6],[u+w*0.54,y+height*0.53],
      [u+w-6,y+height*0.61],[u+w-6,y+height-6]],liquid);
    else body+=prism(u+w/2,y+height*0.55,Math.min(w,height)*0.23,'5a647e');
    body+=lens(u+6,y+6,w-12,height-12);
  }
  return body;
}
module.exports={ram,lathe,rollStand,spindle,shredder,blower,gauge,twins};
