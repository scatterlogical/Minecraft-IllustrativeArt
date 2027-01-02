'use strict';
const masks=require('./masks.json');
const steel='6a6c73',charcoal='302f37',pale='a6a7a1',brass='cb8844',black='191b20';
const entries=[];
const ironTone='434448';
function add(name,size,scale,draw,opaque=false) {
  entries.push({key:'block/'+name,alpha:opaque?'opaque':'cutout',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx),mask=masks[name.split('/').pop()];
    let body=draw(k);
    if(mask&&name!=='boat_engine/boatenginetexture')body=k.crop(body,...mask);
    return {body:k.scale(scale,scale,body),w:size*scale,h:size*scale};
  }});
}
function exhaust({r,panel,repeat},phase) {
  const hot=phase?'ffad2d':'ee7215',peak=phase?'ffdd67':'ffb636';
  const pipe=(x,y)=>r(x,y,2,8,hot)+panel(x,y+(phase?1:4),2,3,peak,0.34);
  return pipe(43,11)+pipe(42,41)+repeat(3,i=>r(21+2*i+(i===2?1:0),35,i===1?2:1,2,i===1?peak:hot));
}
function engine(k,phase) {
  const {r,panel,repeat,bolt,disk,gleam}=k;
  const coat='646f6d',lit=phase>=0;
  const plate=(x,y,w,h,c)=>r(x,y,w,h,charcoal)+panel(x,y,w,h,c,0.63);
  const casework=r(0,0,64,64,black)+repeat(2,i=>plate(i*11,0,5,16,steel)+
    bolt(i*11+2.5,2.5,1.19,pale)+bolt(i*11+2.5,13.5,1.19,pale))+
    plate(5,0,6,16,black)+repeat(5,i=>plate(5,1+i*3,6,2,ironTone))+plate(0,16,16,16,steel)+
    repeat(4,i=>plate(1,17+i*3.5,14,3.45,'48484e'))+plate(5,23,6,6,'25252b')+
    plate(0,32,16,14,coat)+repeat(3,i=>plate(16,14*i,16,14,coat)+gleam(17,14*i+1,8,11,0.12))+
    plate(18,32,12,7,charcoal)+plate(19,33,10,5,black)+
    repeat(3,i=>plate(20.5+i*2.5,34,2,3,'4f5553'));
  const cowling=(x,y)=>plate(x+1.18,y+6.3,13.64,6.53,'43494a')+
    repeat(3,i=>panel(x+2,y+7+i*1.71,12,1.38,'747775',0.22))+
    bolt(x+2,y+2,0.94,pale)+bolt(x+14,y+2,0.94,pale)+
    k.p([[x+6,y+2],[x+11,y+2],[x+9,y+4.2],[x+5,y+4.2]],brass);
  const drive=cowling(0,32)+cowling(16,14)+repeat(2,i=>plate(32,10*i,10,10,coat)+bolt(37,5+10*i,2.28,steel)+
    plate(32,20+11*i,9,11,'46444b')+bolt(36.5,25.5+11*i,2.68,steel)+
    plate(41,20+10*i,6,10,steel)+plate(42,10*i,4,10,ironTone)+
    plate(12+2*i,46,2,10,steel)+plate(20+2*i,46,2,10,steel)+
    plate(20+10*i,42,10,4,'544339')+plate(i*3,46,3,12,steel))+
    plate(41,40,4,10,ironTone)+plate(45,40,3,12,steel)+plate(46,0,3,12,steel)+
    plate(16,42,4,10,ironTone)+plate(6,46,6,4,ironTone)+repeat(6,i=>plate(47,22+i*2,4,2,steel))+
    disk(49,17,2.33,brass,7)+bolt(49,20,1.44,pale);
  return k.crop(casework+drive+(lit?exhaust(k,phase):''),...masks.boatenginetexture);
}
add('boat_engine/boatenginetexture',64,4,k=>engine(k,-1));
for(const glow of [false,true])entries.push({
  key:'block/boat_engine/boat_engine_powered'+(glow?'_glow':''),alpha:'cutout',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    const body=k.repeat(2,i=>k.move(0,i*64,glow?exhaust(k,i):
      engine(k,i).replaceAll('cut','cut'+i+'f')));
    return {body:k.scale(4,4,body),w:256,h:512,mcmeta:{animation:{interpolate:false,frametime:6,frames:[0,1]}}};
  }
});
const dyes={
  black:'212125',blue:'375393',brown:'6b4b38',cyan:'1b8689',gray:'3a4448',green:'1d6935',light_blue:'3c98a9',
  light_gray:'80807b',lime:'529e27',magenta:'b75498',orange:'c37c36',pink:'d9899d',purple:'81458d',
  red:'902d36',white:'cacac7',yellow:'c09736'
};
for(const [dye,c] of Object.entries(dyes))add('sail/side_'+dye,16,8,({fill,r,panel,repeat,shade,p})=>
  fill('ffffff')+r(0,0,16,4,c)+r(0,0,16,0.45,shade(c,24))+r(0,3.42,16,0.58,shade(c,-23))+
  r(0,1.1,16,1.57,'936437')+r(0,1.18,16,0.33,'c7975c')+
  [3,5,10,12].map(x=>panel(x,0,1,4,'c6b599',0.19)+
    p([[x,2.82],[x+1,1.45],[x+1,2],[x,3.26]],'97663e')).join(''),true);
function anchor(k,rope) {
  const {panel,repeat,r,p}=k;
  const metal=r(0,0,64,64,'383756')+repeat(4,i=>panel(i*6,0,5,64,'45476b',0.65))+
    panel(24,0,15,64,'44466c',1)+repeat(5,i=>panel(i*5,25,4,32,'303251'))+
    repeat(4,i=>panel(40+i*5,0,4,51,'404264',0.56));
  return metal+(rope?r(55,10,9,44,black)+repeat(12,i=>p([[55,10+i*3.5],[64,12+i*3.5],
    [64,14+i*3.5],[55,12+i*3.5]],'504950')):'');
}
add('anchor/anchor',64,4,k=>anchor(k,false),true);
add('anchor/anchor_rope',64,4,k=>anchor(k,true),true);
add('ring/ring',256,1,({r,panel,gleam,repeat})=>r(0,0,256,256,'99242c')+
  repeat(4,i=>panel(i*30,0,30,22,'bd3033',2.31)+gleam(i*30+2,2,18,16,0.16))+
  panel(100,22,14,22,'b02c35',1.6)+panel(104,0,14,22,'b02c35',1.6)+
  r(0,66,15,31,'cdcbc2')+panel(0,66,15,30,'f4f1dc',1.55)+panel(0,110,13,22,'9e232d',1.75)+
  panel(14,110,13,22,'ab2f30',1.75));
add('ring/winch',32,4,({r,panel,bolt,disk,repeat})=>r(0,0,32,32,charcoal)+panel(13,0,14,12,steel)+
  disk(20,6,5,black,10)+repeat(2,i=>panel(i*14,12,13,11,ironTone)+bolt(6+i*14,17,2,steel))+
  panel(0,25,10,5,ironTone)+repeat(3,i=>panel(10+4*i,25,4,7,steel))+panel(28,0,4,14,brass)+
  repeat(4,i=>panel(28,i*3.5,4,3.35,'a26532',0.52)));
add('oar',64,4,k=>k.r(0,0,64,64,'ae864c')+k.place(0,0,64,64,k.tile('timber',{
  seed:17,angle:90,color:'ba9055',boards:4,groove:1
}))+k.panel(56,19,4,45,'cba363',0.41)+k.panel(1,16,6,36,'cba363',0.53));
function rotor({r,panel,disk,gleam}) {
  let body=r(0,0,128,128,'664029');
  for(const [part,faces] of Object.entries(require('./rotor.json'))) {
    const c=part==='beak'?'e9ac58':part==='wattle'?'b04e36':/leg|foot|shaft/.test(part)?'573524':
      /wing|arrow|tail/.test(part)?'965334':'ba7141';
    for(const [x,y,w,h] of faces)body+=r(x,y,w,h,c)+panel(x,y,w,h,c,0.37)+
      (w>5&&h>4?gleam(x+1,y+0.6,w*0.61,h-1,0.14):'');
  }
  return body+disk(33.7,78.2,0.78,'291d18',7)+disk(44.4,78.2,0.78,'291d18',7);
}
add('wind_vane/wind_vane_rotor_vanilla_chicken',128,2,rotor,true);
add('wind_vane/wind_vane_base',128,2,({r,panel,repeat,gleam})=>r(0,0,128,128,'754730')+
  repeat(4,i=>panel(37+i*13,5,12,4,'a0653b')+gleam(38+i*13,5,7,4,0.14))+
  panel(74,9,10,18,'925439')+panel(48,49,34,8,'985c3b')+r(33,62,18,4,'df9c50')+
  panel(1,28,121,21,'8d5634',1.1),true);
module.exports=entries;
