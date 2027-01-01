'use strict';
// Cuboid nets from the OBJ texture coordinates. [left,top,width,height,depth] are in the original UV units.
// An east, north, west, south strip sits immediately under the two adjacent caps.
function loom(t,units) {
  const {bevel,move,group,rectangle,polygon,shade,strap,bolt,disk,jewel,tube,star,ink}=t;
  let body='';
  const iron='48434a',basalt='373236',blood='923248',vitreous='e04b61',timber='7e5233',gold='ce9653';
  function face(x,y,w,h,color,finish) {
    const r=Math.min(w,h);
    const cx=w/2,cy=h/2;
    const edge=Math.min(4,r*.17);
    const stone=shade(color,-29);
    const ground=rectangle(0,0,w,h,stone);
    const trim=bevel(0,0,w,h,edge,edge,color,25);
    let piece=ground+trim;
    if(finish==='rung')piece=ground+strap(0,0,w,h,color,26);
    if(finish==='post'||finish==='vein') {
      piece=tube(0,0,w,h,color,26);
      if(finish==='vein')piece+=rectangle(w*.36,0,w*.27,h,'51131f')+
        polygon([[cx-1,3],[cx+1,5],[cx+1,h*.7],[cx-1,h*.56]],'af3940');
    }
    if(finish==='wood'||finish==='steps') {
      piece=tube(0,0,w,h,color,14)+
        polygon([[w*.24,0],[w*.44,h*.42],[w*.29,h*.78],[w*.28,h*.46]],'ad7c4b',.61);
      if(finish==='steps') {
        piece+=bevel(w*.23,h*.12,w*.54,h*.76,4,4,shade(timber,-22),-19);
        for(let i=0;i<5;i++)piece+=strap(w*.29,h*(.19+.13*i),w*.42,h*.087,timber,20);
      }
    }
    if(finish==='stone'||finish==='well'||finish==='ash'||finish==='floor') {
      piece=t.place(0,0,w,h,t.use('cut')({color,width:9,depth:16}));
    }
    if(finish==='well'||finish==='ash') {
      piece+=disk(cx,cy,r*.37,stone,10,-23)+disk(cx,cy,r*.27,finish==='ash'?'5e311c':'16111c',9,-16);
      if(finish==='ash')piece+=disk(cx,cy,r*.17,'792720',8,17)+star(cx-4,cy,r*.06,'f6a13d');
    }
    if(finish==='floor')for(const sign of [-1,1]) {
      piece+=disk(cx+sign*w*.25,cy,r*.28,shade(color,-11),8,-21)+
        bevel(cx+sign*w*.25-r*.15,cy-r*.15,r*.3,r*.3,4,3,shade(color,-14),18);
    }
    if(finish==='beacon')piece+=disk(cx,cy,r*.33,'291e26',9,-20)+jewel(cx,cy,r*.18,'99b1b9');
    if(finish==='pinned')for(const x of [w*.17,w*.83])piece+=bolt(x,cy,r*.22,shade(color,16));
    if(finish==='gem'||finish==='prism') {
      piece=ground+bevel(0,0,w,h,.08*r,.18*r,color,47)+
        polygon([[r*.17,r*.19],[w*.8,r*.17],[w*.37,h*.34],[r*.17,h*.7]],'fffbef',.76);
      if(finish==='prism')piece+=polygon([[w*.41,h*.9],[w*.6,h*.1],[w*.85,h*.16],[w*.85,h*.74]],'aefff5',.72);
    }
    if(finish==='seal') {
      piece+=disk(cx,cy,r*.39,shade(color,16),9,-24)+disk(cx,cy,r*.32,shade(color,-22),9,22)+
        jewel(cx,cy,r*.16,vitreous);
    }
    if(finish==='vent')piece+=bevel(w*.31,h*.23,w*.38,h*.54,5,4,stone,-26)+
      bevel(w*.4,h*.32,w*.2,h*.31,4,2,color,19);
    if(finish==='clasp')piece=ground+bevel(0,0,w,h,3,3,color,28)+bolt(cx,cy,r*.25,shade(gold,32));
    body+=move(x,y,piece);
  }
  function translucent(opacity,draw) {
    const previous=body;
    body='';
    draw();
    body=previous+t.compose({body,opacity});
  }
  function net([x,y,w,h,d],color,side,cap,underside=cap,end=side) {
    face((x+d)*8,y*8,w*8,d*8,color,cap);
    face((x+d+w)*8,y*8,w*8,d*8,color,underside);
    const v=(y+d)*8;
    for(const offset of [0,d+w]) {
      face((x+offset)*8,v,d*8,h*8,color,end);
      face((x+d+offset)*8,v,w*8,h*8,color,side);
    }
  }
  function plate(x,y,w,h,color,finish) {
    face(x*8,y*8,w*8,h*8,color,finish);
  }
  const paint=(x,y,shape)=>{body+=move(x*8,y*8,shape);};
  const cloth=(x,y,w,h,drawing)=>{
    const base=rectangle(0,0,w,h,'6d1223')+rectangle(0,3,w,h-7,'982733')+rectangle(0,h-6,w,2,'e6ac61');
    paint(x,y,base+ink(drawing,'ffe4ab',3));
  };
  function finish() {
    return {w:512,body:group('scale('+(64/units)+')',body)};
  }
  return {net,plate,translucent,paint,cloth,finish,iron,basalt,blood,vitreous,timber,gold};
}
function demons(t,spire) {
  const {net,finish,iron,basalt,blood,vitreous}=loom(t,64);
  net([16,51,12,1,12],basalt,'rung','stone');
  net([24,39,10,1,10],vitreous,'rung','gem');
  net([0,0,4,2,4],iron,'rung','stone');
  net([0,7,3,6,3],basalt,'post','stone');
  for(const x of [23,44])net([x,0,9,6,1],blood,'vent',null,null,'post');
  net([0,17,1,6,9],blood,'post',null,null,'vent');
  if(spire) {
    net([28,21,9,7,9],'dc667c','gem','seal','seal');
    net([0,33,7,3,7],blood,'pinned','seal');
    net([0,48,3,2,3],blood,'gem','seal');
    net([0,54,1,2,1],blood,'post');
    net([0,58,2,4,2],iron,'post');
    net([56,8,3,4,1],blood,'gem');
    net([45,8,3,2,2],blood,'rung');
    net([24,8,2,2,3],blood,'post');
    net([35,8,1,4,3],blood,'post');
  } else {
    net([28,25,9,4,9],'dc667c','gem','seal','seal');
    for(const x of [35,50])net([x,8,5,7,2],blood,'vent','rung',null,'post');
    net([22,16,2,7,5],blood,'post',null,null,'vent');
    net([56,18,3,4,1],blood,'gem');
    net([19,30,1,4,3],blood,'post');
  }
  return finish();
}
function crystallarium(t) {
  const {net,finish,iron,basalt,blood,vitreous}=loom(t,64);
  for(const y of [0,5])net([38,y,10,2,2],iron,'rung');
  for(const y of [16,21])net([36,y,12,2,2],iron,'rung');
  net([0,0,12,2,12],iron,'rung','stone');
  net([0,15,2,2,12],iron,'clasp','rung','rung','rung');
  net([24,26,10,2,10],iron,'rung','stone');
  net([0,30,5,1,5],vitreous,'rung','gem');
  net([0,37,2,2,10],basalt,'rung');
  // Four nested cap UVs fall entirely within the hot stone slab. Keep the shared surface continuous.
  net([24,39,10,1,10],vitreous,'rung','gem');
  net([0,50,3,11,3],basalt,'post');
  net([15,51,5,2,1],blood,'rung');
  net([16,51,12,1,12],basalt,'rung','stone');
  net([60,53,1,1,1],blood,'gem');
  net([15,55,1,2,5],blood,'post',null,null,'rung');
  net([56,56,2,4,2],blood,'post','gem');
  return finish();
}
function forge(t) {
  const {net,finish,iron,basalt,blood}=loom(t,128);
  net([34,0,24,12,2],iron,'beacon','rung','rung','post');
  net([76,0,2,12,24],iron,'post',null,null,'vent');
  net([0,0,8,4,8],basalt,'rung','stone');
  net([0,14,6,12,6],iron,'vein');
  net([26,18,2,4,6],blood,'gem');
  net([26,30,6,4,2],blood,'gem');
  net([0,34,4,6,4],'c75465','gem');
  net([2,36,2,2,2],'fa8494','gem');
  net([0,46,6,2,6],blood,'rung','gem');
  net([0,56,4,2,4],basalt,'rung');
  net([32,92,24,12,24],iron,'rung','well','stone');
  return finish();
}
function incense(t) {
  const {net,finish,timber}=loom(t,128);
  net([0,0,8,6,8],'451d1b','wood');
  net([6,0,28,2,28],timber,'rung','ash','stone');
  net([0,32,14,30,2],timber,'steps',null,null,'wood');
  net([34,32,2,30,14],timber,'wood');
  net([0,66,6,30,6],timber,'wood');
  net([26,78,10,2,10],timber,'rung','ash','seal');
  net([26,94,4,2,4],timber,'rung');
  net([26,94,2,2,2],timber,'wood');
  net([2,102,6,2,24],timber,'rung','wood');
  net([64,114,6,2,12],timber,'rung','wood');
  return finish();
}
function router(t,type) {
  const {net,paint,translucent,finish,iron,basalt}=loom(t,128);
  const master=type==='master';
  const tone={input:'d3a573',output:'81c9cf',master:'aae681','':'85bd5e'}[type];
  const w=master?10:8;
  translucent(125/255,()=>net([0,0,w,w,w],'a6afc5','gem','gem'));
  net([0,22,w-4,w-4,w-4],tone,'gem','gem');
  if(master) {
    for(const x of [0,4,6,10])net([x,46,2,12,2],iron,'post');
    for(const x of [2,10])for(let y=49;y<60;y+=3)paint(x,y,t.jewel(8,6,7,tone));
    net([2,46,16,2,16],basalt,'rung','well','stone');
    net([68,52,8,4,8],iron,'rung','stone');
    net([102,56,4,4,4],iron,'rung');
    net([120,58,2,4,2],iron,'post');
  } else {
    net([0,46,2,12,2],iron,'post');
    net([0,50,12,2,12],basalt,'rung','well','stone');
    for(const y of [50,58])net([92,y,2,2,4],iron,'rung');
    for(const y of [54,60])net([78,y,4,2,2],iron,'rung');
    net([50,58,4,2,4],iron,'rung');
    net([68,60,2,2,2],iron,'post');
  }
  const r=master?64:48;
  for(const [u,v] of [[0,-.83],[0,.83],[.83,0],[-.83,0]]) {
    paint(master?26:18,master?54:56,t.jewel(r*u,r*v,master?8:7,tone));
  }
  return finish();
}
function table(t) {
  const {net,plate,cloth,paint,finish,translucent,iron,basalt,blood}=loom(t,128);
  net([0,0,32,2,16],iron,'rung','floor','floor');
  net([0,19,32,4,16],iron,'rung','floor','floor');
  net([0,19,1,2,1],basalt,'post');
  net([7,22,1,1,3],basalt,'post');
  net([0,28,5,1,1],basalt,'rung');
  net([0,40,6,10,6],'503b39','post');
  net([81,19,1,5,8],blood,'post');
  for(const y of [21,33])net([100,y,1,2,8],blood,'rung');
  const scroll='M4 13L14 4 24 11 19 20 12 15M57 12L50 20 39 15 45 6 51 11';
  cloth(81,27,64,40,scroll);
  cloth(90,27,64,40,scroll);
  cloth(16,23,256,56,'M14 14V35M28 8V28M46 18V38M69 35L75 16 93 13 100 30 86 35 74 28M99 26L136 24 '+
    '151 35 164 21 160 14 153 17M179 8V28M195 18V39M216 14V36M236 16V29');
  const glass='b3c6d7';
  const flask=draw=>translucent(98/255,draw);
  flask(()=>net([0,60,28,2,2],glass,'rung'));
  net([0,65,27,1,1],'f3de94','rung');
  for(const [x,y,h,color] of [[0,69,4,'d58c2b'],[0,80,5,'c85c32'],[0,96,6,'b12754'],[23,96,6,'66be58']]) {
    flask(()=>net([x,y,3,h,3],glass,'post'));
    plate(x+3,y,3,3,'46332b','rung');
    plate(x,y+3,12,1,'44302b','rung');
    const dose=x===23?37:13;
    net([dose,y+2,2,h-1,2],color,'gem','gem');
    if(x===23) {
      for(const [i,tone] of ['b32739','da9b3e','7db738','319855','7f479d'].entries()) {
        paint(dose+i*1.6,y+4,t.rectangle(0,0,12.8,40,tone,.68));
      }
    }
  }
  flask(()=>{
    for(const y of [106,109,112])net([0,y,3,1,1],glass,'rung');
    net([0,116,3,1,3],glass,'rung');
    net([0,122,3,3,3],glass,'gem');
  });
  net([13,122,2,2,2],'75b7bd','gem');
  plate(6,0,6,6,'cfa36c','rung');
  paint(6,0,t.ink('M5 35L10 11 24 13 37 8 42 35M24 13V40','ffeda3',4));
  return finish();
}
module.exports=add=>{
  add('crystallarium_maleficum',crystallarium,'cutout');
  add('spira_infernalis',t=>demons(t,true),'cutout');
  add('vas_maleficum',t=>demons(t,false),'cutout');
  add('hellfireforge',forge,'cutout');
  add('incense_altar',incense,'cutout');
  add('tabula_vitae',table,'cutout');
  for(const type of ['input','master','output',''])add('model'+type+'routingnode',t=>router(t,type),'cutout');
};
