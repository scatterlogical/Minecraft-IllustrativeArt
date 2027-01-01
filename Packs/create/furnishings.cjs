'use strict';
const colors=['white','orange','magenta','light_blue','yellow','lime','pink','gray','light_gray','cyan',
  'purple','blue','brown','green','red','black'];
const extra={
  amber:'da903a',aqua:'4bb7bb',beige:'c8b691',coral:'d45b57',forest:'2d5037',ginger:'b65133',indigo:'553e85',
  maroon:'652f38',mint:'75bc99',navy:'2b3a66',olive:'767c3d',rose:'b75470',slate:'515766',tan:'a57b52',
  teal:'296664',verdant:'448148'
};

function table({use},key) {
  const {brass,copper,steel,black,iron,compose,dyes}=use('legacy/rolling-stock');
  const {rectangle,polygon,shade,turn}=use('core');
  const {bolt,strapFace:strap,tube}=use('hardware');
  const {fit,clip}=compose();
  const metal={brass,copper,andesite:steel}[key];
  let body='';
  if(metal) {
    const color=key==='andesite'?'805834':key==='brass'?'45322e':'504947';
    body+=fit(0,0,128,128,use('timber')({color,boards:4,angle:90}));
    for(let i=0;i<4;i++)body+=turn(i*90,strap(0,0,32,15,metal,24)+tube(0,12,14,21,metal,23)+
      bolt(11,11,6,shade(metal,12)));
    body+=strap(0,136,128,key==='brass'?32:24,metal,23)+strap(0,key==='andesite'?192:200,128,
      key==='andesite'?24:16,metal,22);
    if(key==='copper') {
      for(let x=0;x<128;x+=32) {
        body+=polygon([[x,155],[x+32,194],[x+32,206],[x,168]],metal)+
          polygon([[x,196],[x+32,155],[x+32,168],[x,206]],shade(metal,-16));
      }
      body+=tube(55,156,18,46,metal,22)+tube(160,64,8,32,metal,23)+tube(184,64,8,32,metal,24)+
        strap(160,64,32,8,metal,22)+strap(160,88,32,8,metal,28);
    } else if(key==='brass') {
      for(let x=0;x<128;x+=64)body+=polygon([[x,164],[x+64,164],[x+64,204],[x+57,204],
        [x+55,185],[x+44,171],[x+21,171],[x+9,184],[x+7,204],[x,204]],metal);
      body+=tube(144,72,8,32,metal,22)+tube(168,72,8,32,metal,24)+strap(144,72,32,8,metal,22)+
        strap(144,96,32,8,metal,22);
    } else body+=strap(0,168,128,10,metal,20)+tube(0,156,8,50,metal,22)+tube(120,156,8,50,metal,22);
  } else {
    const dye=dyes[key];
    let checks=use('textile')({color:'f0debe',fabric:'canvas',depth:7,density:6});
    for(let x=-8;x<128;x+=32)checks+=rectangle(x,0,16,128,dye,0.64)+rectangle(0,x,128,16,dye,0.64);
    body+=fit(0,0,128,128,checks)+strap(0,136,128,24,'98663c',29)+clip(0,160,128,56,fit(0,160,128,128,checks));
    for(let x=8;x<128;x+=16)body+=tube(x,214,8,18,dye,21);
    body+=tube(152,211,8,21,dye,21);
  }
  // The side fold begins at v=8.45/16, just above the top of the skirt.
  body+=rectangle(0,135,128,1,metal||'98663c');
  const edge=metal||dyes[key];
  for(const x of [144,176])body+=tube(x,144,16,72,edge,19)+tube(x+8,136,8,8,metal||'a57943',21);
  return {w:256,body:body+rectangle(0,248,128,8,shade(edge,-25))};
}

function seat({use},key,side) {
  const {dyes,brass,steel,compose}=use('legacy/rolling-stock');
  const {rectangle,bevel,shade,polygon}=use('core');
  const {strapFace:strap,bolt}=use('hardware');
  const color=extra[key]||dyes[key],{fit,board}=compose();
  if(side)return rectangle(0,64,128,64,shade(color,-24))+strap(0,64,128,32,color,23)+
    board(0,96,128,32,'a87843')+strap(0,97,17,31,steel,22)+strap(111,97,17,31,steel,22);
  let body=rectangle(0,0,128,128,shade(color,-22))+bevel(0,0,128,128,12,7,color,19);
  for(const x of [36,92])for(const y of [36,92]) {
    body+=polygon([[x-18,y-16],[x+2,y-2],[x+20,y-12],[x+3,y+3],[x-12,y+21],[x-4,y]],shade(color,-18))+
      polygon([[x-9,y+18],[x+4,y+4],[x+19,y+11],[x+3,y+9]],shade(color,18))+bolt(x,y,5,brass);
  }
  return body;
}

function mailbox({use},key,state) {
  const {rectangle,shade,bevel}=use('core');
  const {rolled,compose,dyes,brass,black,bearing}=use('legacy/rolling-stock');
  const {tube,bolt,strapFace:strap}=use('hardware');
  const {fit}=compose(),color=dyes[key];
  function press(x,y,w,h,fill=color) {
    return fit(x,y,w,h,rolled(shade(fill,-15)))+bevel(x+2,y+2,w-4,h-4,8,5,fill,21);
  }
  let body=tube(0,16,8,64,color,20)+press(16,16,96,112);
  if(state==='open')return body+bevel(24,23,80,98,9,6,black,-24)+rectangle(29,30,70,86,'18141b');
  if(state==='closed')return body+bearing(64,45,13,brass)+rectangle(60,45,8,15,'282332');
  for(const x of [30,98])for(const y of [32,111])body+=bolt(x,y,5,brass);
  body+=press(128,16,128,112)+strap(8,136,112,16,black,17)+press(0,160,128,96)+press(128,160,128,96,black);
  for(const x of [25,91])body+=tube(x,160,12,96,black,21)+tube(x+128,16,12,112,black,21);
  body+=bearing(64,208,19,black)+bevel(151,166,82,84,12,9,shade(color,-22),-21)+bearing(192,208,27,black);
  return {w:256,body:body+rectangle(128,128,40,16,color)+rectangle(128,144,32,8,color)+rectangle(128,152,24,8,color)};
}

function toolbox({use},key) {
  const {brass,black,dyes,compose}=use('legacy/rolling-stock');
  const {rectangle,bevel,shade}=use('core');
  const {strapFace:strap,bolt,tube}=use('hardware');
  const color=shade(dyes[key],-18),lining=shade(color,-29);
  const {board}=compose();
  const leather=(x,y,w,h)=>rectangle(x,y,w,h,lining)+bevel(x,y,w,h,4,4,color,17);
  let body=leather(0,0,112,24)+leather(112,0,112,24)+leather(0,24,112,8)+leather(0,32,8,32)+
    leather(104,32,8,32)+leather(0,64,112,8)+leather(112,24,112,48);
  for(const x of [120,200])body+=tube(x,6,16,35,brass,34)+bolt(x+8,23,6,brass);
  body+=strap(0,72,96,16,brass,26)+leather(96,72,64,24)+leather(160,72,64,112)+
    board(0,88,96,48,'8a5837')+board(0,136,96,48,'75492e')+leather(96,96,64,48)+
    strap(96,144,48,16,brass,28)+tube(144,144,16,24,brass,26)+strap(96,168,64,16,brass,28);
  for(const y of [104,152])body+=bolt(192,y,9,brass);
  for(const x of [0,112])body+=rectangle(x,184,112,64,lining)+bevel(x+3,188,106,56,7,7,lining,-18);
  return {w:256,body};
}

module.exports=function furnishings(add) {
  add('seat/bottom',({use})=>use('timber')({color:'a7814f',boards:3})+
    use('legacy/rolling-stock').surround(0,'705438',8,false));
  for(const color of [...colors,...Object.keys(extra)])add('seat/top_'+color,ctx=>seat(ctx,color));
  for(const color of colors) {
    add('seat/side_'+color,ctx=>seat(ctx,color,true),'cutout');
    for(const state of ['','open','closed']) {
      add('post_box/post_box_'+color+(state?'_'+state:''),ctx=>mailbox(ctx,color,state),'cutout');
    }
    add('toolbox/'+color,ctx=>toolbox(ctx,color),'cutout');
    add('sail/canvas_'+color,({use})=>{
      const {dyes}=use('legacy/rolling-stock');
      const {turn,rectangle,shade}=use('core');
      const canvas=dyes[color];
      let body=use('textile')({fabric:'canvas',color:canvas,density:4});
      for(let i=0;i<4;i++) {
        let seam=rectangle(0,0,128,6,shade(canvas,-17));
        for(const x of [13,29,95,111])seam+=rectangle(x,0,4,13,'c9aa79');
        body+=turn(i*90,seam);
      }
      return body;
    });
  }
  add('sail/frame',({use})=>{
    const {compose,surround}=use('legacy/rolling-stock');
    const {board}=compose();
    const {turn,rectangle}=use('core');
    const joints=[0,90,180,270].map(a=>turn(a,rectangle(0,0,24,24,'745537'))).join('');
    return joints+surround(0,'a07742',18,false)+board(24,24,80,48,'b38b54')+board(0,72,128,32,'a9844e');
  },'cutout');
  for(const key of [...colors,'andesite','copper','brass'])add('table_cloth/'+key,ctx=>table(ctx,key),'cutout');
  add('table_cloth/price_tag',({use})=>{
    const {strapFace:strap,bolt}=use('hardware');
    const {bevel}=use('core');
    let body='';
    for(const x of [0,72]) {
      body+=bevel(x+8,0,32,80,5,5,'e0b764')+strap(x,0,48,11,'858576',22)+
        use('core').rectangle(x,11,48,21,'deb36c')+strap(x,64,48,16,'858576',22)+
        bolt(x+24,x?49:31,7,'96662c');
    }
    return body;
  },'cutout');
  for(const key of [...colors,'copper'])add('valve_handle/valve_handle_'+key,({use})=>{
    const {dyes,steel,copper,bearing}=use('legacy/rolling-stock');
    const {tube,strap}=use('hardware');
    const color=dyes[key]||copper;
    return strap(0,0,48,64,color,25)+tube(56,0,16,48,steel,24)+strap(80,0,48,64,color,25)+
      tube(8,72,32,56,steel,22)+bearing(24,87,14,steel)+strap(8,112,32,16,color,21);
  },'cutout');
};
