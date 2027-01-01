'use strict';
// The lit Athanor has one untinted door layer and two east/west grill layers with dye index zero.
const iron='3c363c',blood='72262f';
function vents(t,frame=-1) {
  let panel='';
  for(let i=0;i<5;i++) {
    const x=24+16*i;
    if(frame<0)panel+=t.bevel(x-2,44,12,40,2,2,'15121a',-31);
    else {
      const tone=[0,-34,-73,-96,-56,-22][(frame+i)%6];
      panel+=t.rectangle(x,48,8,32,t.shade('ffffff',tone))+
        t.polygon([[x,73],[x+6,55],[x+8,80],[x,80]],t.shade('ffffff',tone+28));
    }
  }
  return panel;
}
function window(t,frame=-1) {
  if(frame===-1)return t.bevel(52,61,40,30,5,3,'181419',-18)+t.strap(53,72,38,8,iron,18);
  let body='';
  const fire=['ffda66','f3ad38','de6621','a7261a'];
  for(let band=0;band<2;band++) {
    const y=band?80:64;
    for(let j=0;j<4;j++) {
      const tone=fire[(4+j+frame+band*2)%4];
      body+=t.rectangle(56+j*8,y,8,8,tone);
    }
  }
  return body;
}
function furnace(t) {
  const {bevel,rectangle,strap,bolt,move,place,ink,disk,tube}=t;
  const shell=t.use('cut')({color:iron,width:9,depth:14})+t.corners('766b65',5,12);
  const base=strap(7,103,114,17,blood,26);
  const door=shell+bevel(25,22,80,82,14,6,'241f24',-22)+bevel(32,30,66,67,9,5,iron,24)+
    strap(21,40,24,10,'635959',23)+strap(21,74,24,10,'635959',23)+window(t)+base+
    bolt(19,111,4,'ecb568')+bolt(109,111,4,'ecb568');
  const grill=shell+bevel(12,36,102,56,8,6,'2b252c',-21)+vents(t)+base+
    strap(18,20,90,11,'584e51',19);
  const back=shell+strap(14,19,99,17,'615955',22)+bevel(18,46,94,17,5,4,'251f28',-21)+
    strap(13,71,102,11,'5e5252',22)+bevel(48,80,32,40,4,5,blood,21)+t.jewel(64,97,10,'f0bd69');
  const pot=place(256,128,96,96,t.use('cut')({color:'5b514e',width:14,depth:28})+
    bevel(12,12,104,104,9,9,blood,-29)+disk(48,51,22,'c89448',10,20)+disk(48,51,14,blood,8,-18))+
    t.strapFace(256,224,96,24,iron,26);
  const chimney=tube(384,128,32,120,iron,22)+strap(384,136,32,10,'655455',26)+
    strap(384,190,32,9,'655455',26)+rectangle(416,128,32,32,iron)+disk(432,144,14,'17141d',8,-22);
  const underside=t.use('rock')({color:'2c282b',openPlanes:true,depth:11});
  const face=(x,y,body)=>place(x,y,128,128,body);
  return t.atlas(64,face(0,0,door)+face(128,0,back)+face(256,0,grill)+face(0,128,shell)+face(128,128,underside)+
    pot+chimney+rectangle(448,128,16,16,iron)+bevel(448,128,16,16,2,3,iron,26));
}
function lantern(t,demon,frame) {
  const {rectangle,tube,ink,bevel,disk,jewel,star,shade}=t;
  const cold=demon?'30444d':'383f54',hot=demon?'6be3f3':'fa5d44';
  const tone=shade(hot,[0,22,-11][frame]);
  const link=(y,h)=>{
    const shape='M92 '+(y+4)+'h16v'+(h-8)+'h-16Z';
    return ink(shape,shade(cold,-21),8)+ink(shape,shade(cold,13),4);
  };
  let body=rectangle(0,16,48,104,cold)+rectangle(8,0,32,16,cold)+tube(8,0,32,16,cold,25)+
    bevel(0,16,48,56,5,5,cold,22)+bevel(6,22,36,44,5,4,tone,43)+
    jewel(24,44,17,shade(tone,39),6)+star(21,40,10+frame,'fff8df')+
    ink('M6 23L42 66M42 23L6 66',shade(cold,-15),4)+ink('M7 22L43 65M41 22L5 65',cold,2)+
    disk(24,45,4,'c59056',5,22)+bevel(0,72,48,48,5,5,cold,24)+disk(24,96,15,cold,8,-22)+
    link(8,32)+link(48,48);
  // PureBDcraft replaces template_lantern and template_hanging_lantern and moves the upper cap.
  if(!demon)body+=rectangle(96,96,32,32,cold)+bevel(96,96,32,32,4,3,cold,23)+disk(112,112,9,cold,7,-20);
  return body;
}
function tank(t) {
  const {rectangle,polygon,bevel,tube,strapFace,disk}=t;
  const alloy='584d4c';
  const frame=tube(0,0,8,104,alloy,16)+tube(72,0,8,104,alloy,16)+strapFace(8,0,64,8,alloy,17)+
    tube(8,16,8,88,alloy,21)+tube(64,16,8,88,alloy,21)+strapFace(16,16,48,16,alloy,19)+
    strapFace(16,96,48,8,alloy,18)+strapFace(0,104,80,8,alloy,21);
  const glass=polygon([[19,52],[34,35],[40,35],[22,59]],'fff8ea')+
    polygon([[32,53],[47,39],[48,43],[36,56]],'daeefa')+polygon([[41,85],[62,63],[60,70],[45,87]],'fff5ec');
  return t.atlas(32,frame+glass+rectangle(0,112,80,80,alloy)+bevel(0,112,80,80,7,5,alloy,23)+
    bevel(8,120,64,64,6,6,'a59482',26)+bevel(16,128,48,48,5,5,blood,-32)+disk(40,152,17,'310f18',9,-21)+
    rectangle(80,0,80,80,'211a21')+bevel(80,0,80,80,4,6,'2e282a',21)+strapFace(80,80,48,16,blood,22));
}
// Historical loose faces. A single 64-unit sheet now supplies all placed Athanors.
function historical(t,crown,lit,front) {
  const {bevel,strap,move}=t;
  const heat=lit?(crown==='66543e'?'fdd955':'f74c55'):'341e27';
  let body=t.use('cut')({color:iron,width:7})+t.place(0,0,128,61,t.use('cut')({color:crown,width:11}))+
    strap(0,56,128,11,'4d4344',21);
  for(const x of front?[20,35,85,100]:[])body+=bevel(x,74,10,47,3,2,lit?heat:'16121a',-17);
  const y=front?95:62;
  return body+t.disk(64,y,15,'27242b',7,-22)+t.jewel(64,y,10,heat);
}
module.exports=add=>{
  add('athanor',furnace,'cutout');
  for(const door of [false,true])add('athanor_'+(door?'door':'grill')+'_glow',t=>
    t.sequence(door?4:6,{frametime:3,interpolate:true},i=>door?window(t,i):vents(t,i)),'cutout');
  add('athanor_bottom',t=>t.use('cut')({color:'363236',depth:14,width:5}));
  for(const [name,color] of Object.entries({raw:'753038',invictus:'67202b',ruina:'893242',
    vindicta:'805456',nihilum:'66543e'})) {
    add('athanor_top_'+name,t=>t.use('cut')({color,width:7}));
    for(const front of [false,true])for(const lit of [false,true]) {
      add('athanor_'+(front?'front_':'side_')+name+(lit?'_lit':''),t=>historical(t,color,lit,front));
    }
  }
  for(const demon of [false,true])add((demon?'demon':'blood')+'_lantern',
    t=>t.sequence(3,{frametime:8},i=>lantern(t,demon,i)),'cutout');
  add('blood_tank',tank,'cutout');
};
