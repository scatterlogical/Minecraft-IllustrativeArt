'use strict';
const masks=require('./masks.json'),entries=[];
const cream='f4d6a6',copper='af5531',dark='3c2021',amber='ff9d30',iron='777680',shadow='39363f';
function add(name,draw,n=32) {
  entries.push({key:'block/'+name,alpha:masks[name]?'cutout':'opaque',composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    const art=k.r(0,0,n,n,dark)+draw(k);
    return k.atlas(masks[name]?k.crop(art,...masks[name]):art,n);
  }});
}
function consoleDesk(k,tape) {
  const {panel,bolt,bauble,repeat,gleam,r,disk}=k;
  const lid=(x,y,w,h)=>panel(x,y,w,h,cream,0.62)+gleam(x+1,y+1,w*0.55,h-2,0.22)+
    repeat(2,i=>bolt(x+1.25+i*(w-2.5),y+1.32,0.7,copper));
  const vents=(x,y)=>repeat(4,i=>panel(x+i*1.83,y,1,5,dark));
  const reels=x=>panel(x,34,12,4,shadow)+repeat(2,i=>disk(x+3+i*6,36,1.68,iron,8)+bolt(x+3+i*6,36,1,amber));
  return r(0,0,64,64,copper)+lid(0,2,14,10)+panel(0,12,14,11,'703526')+
    panel(1,13,12,8,dark)+r(2,14,10,6,'321c20')+gleam(2,14,7,6,0.1)+
    repeat(3,i=>r(3,15+i*1.45,6-i*1.48,0.65,amber))+bauble(11.61,21.96,0.85,amber,true)+
    lid(14,12,10,11)+vents(15.83,15)+panel(24,12,14,11,'81402c')+vents(28,15)+
    panel(14,0,14,6,cream)+repeat(3,j=>repeat(7,i=>panel(15+i*1.74,0.6+j*1.64,1.49,1.38,j===2?copper:dark)))+
    lid(42,0,14,10)+panel(43,1,12,8,shadow)+r(44,2,10,6,'231922')+gleam(44,2,6,6,0.09)+
    panel(12,23,14,4,cream)+panel(13,24,12,2,dark)+panel(12,27,14,4,'873c25')+
    panel(30,26,14,4,copper)+repeat(4,i=>bauble(32+i*3,28,1,amber))+panel(57,0,7,3,copper)+
    (tape?reels(0)+reels(14)+panel(0,32,12,2,iron):'');
}
for(const tape of [false,true])add('workbench'+(tape?'_with_tape':''),k=>consoleDesk(k,tape),64);
function projector(k,on,card) {
  const {panel,bolt,r,bauble,repeat,gleam}=k;
  const vents=x=>repeat(4,i=>panel(x+0.69+1.8*i,1,1.1,6,shadow));
  const slab=x=>panel(x,14,16,8,iron)+gleam(x+1,15,7,6,0.1)+
    repeat(2,i=>bolt(x+1.27+i*13.46,15.27,0.87,shadow));
  return r(0,0,32,32,iron)+panel(0,0,8,8,iron)+vents(0)+panel(24,0,8,8,iron)+vents(24)+
    panel(10,0,8,8,copper)+r(11,1,6,6,on?'306121':'182b22')+
    (on?k.p([[11.6,3.5],[14,1.6],[16.4,3.5],[16.4,5],[14,3.25],[11.6,5]],'acfc57')+
      r(12.4,5.42,3.2,0.64,'87bf37'):'')+gleam(11.25,1.23,3,5.43,0.12)+
    slab(0)+panel(1.5,15,6,6,copper)+bolt(4.5,18,2,'cb7635')+slab(16)+
    repeat(4,i=>panel(19+3*i,16,1.7,4,i%2?shadow:copper))+
    panel(0,12,10,2,'be9658')+repeat(2,i=>panel(i*16,24,16,8,'5e5d63'))+
    (card?panel(18,5,6,3,cream)+r(18,6,6,0.71,dark)+r(19,6,1,0.71,amber):'');
}
for(const on of [false,true])for(const card of [false,true]) {
  add('timedoor_projector_'+(on?'on':'off')+(card?'_with_card':''),k=>projector(k,on,card));
}
for(const name of ['chronomark','timedoor_marker','timedoor_marker_gray'])add(name,k=>{
  const {r,panel,bolt,repeat,spin}=k;
  if(name.endsWith('gray'))return r(0,0,32,32,'c4c4c4')+panel(1,19,8,8,'f8f8f8')+
    panel(2,20,6,6,'777777')+bolt(5,23,2.54,'f4f4f4');
  const chrono=name==='chronomark',base=chrono?'88432e':'54535c',rim=chrono?cream:'9797a0';
  const plate=y=>panel(16,y,16,16,base)+repeat(4,i=>spin(i*90,24,y+8,
    panel(16,y,5.61,5.61,chrono?'bd7149':'716e76')+bolt(18.54,y+2.54,1.55,rim)));
  return r(0,0,32,32,base)+plate(0)+plate(16)+panel(0,0,6,6,rim)+panel(0,18,10,10,rim)+
    panel(0,28,10,2,base)+panel(0,30,16,2,base)+repeat(2,i=>panel(i*6,6,6,4,base));
});
function clock(k,i,side) {
  const {panel,bauble,repeat,spin,bolt}=k;
  const level=Math.min(i,6-i);
  const window=repeat(3,j=>{
    const y=10.1-3.38*j,live=j<level;
    return panel(3.3,y,9.4,2.98,live?'ed771e':'562820')+
      (live?k.gleam(i>3?7:4,y+0.29,4,2.34,0.29):'');
  });
  return k.fill(copper)+panel(0,0,16,16,cream,0.7)+panel(1.3,1.3,13.4,13.4,copper)+
    panel(2.55,2.55,10.9,10.9,dark)+repeat(4,j=>spin(j*90,8,8,bolt(1.72,1.72,1.04,cream)))+
    (side?window:bauble(8,8,4.12,'9d4820'));
}
add('metronome_end',k=>clock(k,0,false),16);
add('metronome',k=>k.move(17,1,clock(k,0,false))+k.move(17,17,clock(k,2,true))+k.panel(12,22,4,10,copper));
entries.push({key:'block/metronome_side',alpha:'opaque',composition:true,draw(ctx) {
  const k=ctx.use('seasonal')(ctx);
  return k.animate(6,{interpolate:true,frametime:4},i=>clock(k,i,true));
}});
module.exports=entries;
