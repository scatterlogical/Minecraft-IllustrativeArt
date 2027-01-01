'use strict';

// Timber name, boards, bark, heartwood, track material, knot style.
const species={
  canopy:['canopy','583c25','37361d','82532c','canopy','Lodge'],
  darkwood:['dark','a55b31','392718','a76738','darkwood','Barn'],
  mangrove:['mangrove','d9ab79','886b51','e7c695','mangrove','Manor'],
  mine:['mining','b8a38c','b08853','d8c5ae','minewood','Manor'],
  sort:['sorting','563113','775832','84501e','sortingwood','Lodge'],
  time:['time','85512d','472719','9d6341','timewood','Lodge'],
  trans:['transformation','99865f','536475','bfa580','transwood','Manor'],
  twilight_oak:['twilight_oak','ae8759','604336','c39b6f','twilight_oak','Manor']
};

function plank(t,name,index) {
  // Banisters sample individual four-unit courses. Keep the board pitch and cut the scarf joints inside them.
  const color=species[name][1];
  let body=t.use('timber')({color,boards:4,seed:25,depth:18,groove:3,chipping:0.86,grain:2});
  for(let i=0;i<4;i++) {
    const x=14+(i*53+index*37+Math.floor(i/2)*26)%96;
    const y=i*32;
    if((i+index)%3!==1) {
      body+=t.polygon([[x,y],[x+2,y+3],[x-0.7,y+30],[x-3,y+30]],t.shade(color,-32))+
        t.polygon([[x+2,y+3],[x+5,y+4],[x+2,y+23],[x,y+28]],t.shade(color,18));
    } else {
      body+=t.polygon([[x-9,y+30],[x-1,y+17],[x+6,y+16],[x+3,y+22],[x+14,y+30]],t.shade(color,-12));
    }
  }
  return body;
}

function bole(t,name,stripped,end) {
  const [,boards,bark,heart]=species[name];
  if(end) {
    const rings=t.use('timber')({color:heart,endgrain:true,seed:42,turns:4.28,bend:0.92,depth:17});
    if(stripped)return t.fit(-14,-14,156,156,rings);
    return rings+t.edge(t.shade(bark,-4),8,17);
  }
  const pale=name==='canopy'||name==='mangrove';
  let body=t.use('timber')({color:stripped?boards:bark,bark:true,seed:pale?53:27,angle:90,
    depth:stripped?9:17,boards:stripped?8:5,bend:stripped?0.52:0.84,grain:stripped?0:2});
  if(stripped)return body;
  if(pale) {
    for(const [x,y] of [[19,28],[24,36],[75,66],[95,69],[52,97],[111,21],[38,113]]) {
      const stone=name==='mangrove';
      body+=t.move(x,y,t.polygon([[-10,3],[-6,-3],[6,-5],[4,-2],[11,3],[0,1]],stone?'a59a80':'8f8360'));
    }
  }
  if(name==='trans') {
    for(const x of [18,47,95])body+=t.cut([[x,-2],[x,13],[x+6,40],[x-3,65],[x,119],[x,131]],
      9,'9f7650',20,{edge:true});
  }
  return body;
}

function core(t,name,on) {
  const {disk,move,polygon,shade,jewel,stroke}=t;
  let body=bole(t,name,false,false);
  const muted=on?'393334':'555050';
  if(name==='mine')return body+disk(64,64,38,'4a4037',8,32,7)+jewel(64,64,29,on?'20c77d':'818183',6);
  if(name==='sort') {
    const lid=[[6,61],[36,38],[65,29],[97,36],[122,60],[103,80],[71,91],[32,82]];
    body+=polygon(lid,'3b2b18')+polygon([[11,61],[40,41],[64,36],[96,41],[115,60],[91,78],[61,85],[33,77]],
      on?'ede3c4':'a49989');
    if(on)return body+disk(64,60,24,muted,8,12)+disk(65,60,15,'221b16')+disk(56,49,6,'f8f3da');
    return body+stroke([[16,62],[44,68],[74,68],[108,59]],7,'635745');
  }
  if(name==='trans') {
    const heart=[[65,103],[37,83],[18,56],[24,37],[49,29],[64,42],[79,28],[103,32],[110,53],[98,77]];
    const inner=heart.map(([x,y])=>[64+0.8*(x-64),57+0.76*(y-57)]);
    const color=on?'41d1cb':'aca3a1';
    return body+move(1,5,polygon(heart,'21262b'))+t.facets(heart,inner,color,65,shade(color,22))+
      polygon([[30,52],[36,40],[46,41],[42,47],[35,58]],'ffffff',0.78);
  }
  body+=disk(64,64,46,on?'c5a14e':'77736c',12,32,7)+disk(64,64,36,on?'27417b':'514e50',12,-14,4);
  const face=[[33,58],[44,50],[54,53],[62,62],[65,79],[78,88],[93,82],[97,65],[100,69],
    [97,79],[86,91],[66,99],[48,95],[33,81],[29,68]];
  return body+polygon(face,on?'e8c558':'939087')+jewel(83,58,8,on?'f5d559':'898985')+
    polygon([[38,71],[49,76],[56,70],[53,80],[43,81]],on?'fff5db':'bbb5ac');
}

function slotted(t,color,height) {
  const count=height===256?5:4;
  // Corrected door models sample a full three units of the end rails on the top and bottom faces.
  const rail=height===256?24:22;
  let body=height===256?t.rectangle(0,0,128,rail,color)+t.rectangle(0,height-rail,128,rail,color):'';
  for(const x of [0,108])body+=t.bevel(x,0,20,height,1,3,color,24);
  for(const y of [0,height-rail])body+=t.strap(0,y,128,rail,color,22);
  for(let i=1;i<count;i++) {
    const x=i*108/count+4;
    body+=t.bevel(x,15,12,height*0.49,2,3,color)+t.bevel(x,0.51*height,12,height*0.49-15,2,3,color);
  }
  return body+t.strap(8,height/2-7,112,14,t.shade(color,5),25);
}

function clockwork(t,color,height) {
  const y=height/2;
  let body=t.fit(0,0,128,height,t.use('timber')({color,angle:90,boards:4,seed:52,groove:4}));
  body=t.mask('M0 0H128V'+height+'H0Z M64 '+(y-43)+'l31 10 12 29 -9 30 -29 17 -33 -10 -14 -32 11 -32Z',body);
  const ring=t.regular(64,y,41,12,0.16);
  body+=t.cut(ring,12,color,26,{closed:true});
  for(let i=0;i<8;i++) {
    const spoke=t.bevel(60,y-40,8,41,1,2,t.shade(color,12),24)+t.bevel(58,y-56,12,16,2,2,color,23);
    body+=t.rotate(45*i,64,y,spoke);
  }
  return body+t.disk(64,y,14,'4e3527')+t.bolt(64,y,9,'ac9059');
}

function transformDoor(t,color,height) {
  const doorway=height===256;
  const opening='M26 97V32L37 22H93L103 34V93L94 105H34Z';
  let body=t.fit(0,0,128,height,t.use('timber')({color,angle:90,boards:4,depth:15,groove:4}));
  if(doorway)body=t.mask('M0 0H128V256H0Z '+opening,body);
  else body+=t.mask(opening,t.use('glass')({color:'495586',opacity:0.87}));
  const upper=[[18,107],[21,17],[107,17],[107,93],[49,93],[49,58],[76,58]];
  body+=t.cut(upper,15,'c8b596',28);
  if(doorway)body+=t.inset(16,134,96,111,'686c91')+t.move(0,126,t.turn(180,t.cut(upper,13,'c8b596',28)));
  return body;
}

function entries(t,name,trapdoor) {
  const [,color,,,,style]=species[name];
  const trim=['twilight_oak','mine','trans'].includes(name)?'64503d':'413737';
  const height=trapdoor?128:256;
  let body;
  if(name==='sort')body=slotted(t,color,height);
  else if(name==='time')body=clockwork(t,color,height);
  else if(name==='trans')body=transformDoor(t,color,height);
  else if(!trapdoor) {
    const draw=t.use('extension/furniture').door;
    body=draw({style,color,trim,boards:5,depth:22,seed:31,handleX:112})[0][0];
    if(name==='mine')body+=t.move(0,7,t.disk(64,62,34,trim,8,25,6)+t.jewel(64,62,24,'afa194',6));
    if(name==='twilight_oak')body+=t.inset(32,36,64,65,color,6);
    if(name==='mangrove')for(const y of [0,119])body+=t.move(0,y,t.turn(45,t.inset(39,45,50,50,color)));
    return body;
  } else {
    body=plank(t,name,1)+t.edge(color,13);
    if(name==='mine')body+=t.disk(64,64,43,trim,8,27,5)+t.jewel(64,64,32,'aca298',6);
    if(name==='mangrove')body+=t.turn(45,t.inset(36,36,56,56,color));
    if(name==='darkwood')for(const turn of [45,-45])body+=t.turn(turn,t.strap(5,57,118,14,color,20));
  }
  for(const y of [13,height-14])body+=t.strap(0,y-6,17,12,trim,24)+t.bolt(10,y,4,'ab936b');
  return body+t.disk(trapdoor?64:115,trapdoor?113:145,8,trim,7,27)+
    t.bolt(trapdoor?64:115,trapdoor?113:145,5,'bb9a65');
}

function shelf(t,variant,slot) {
  const color=species.canopy[1],wood=t.shade(color,13);
  const dyes=['902f33','456133','9a6f43','425579','733b59','c38d36'];
  if(slot==='top'||slot==='side') {
    let body=plank(t,'canopy',0);
    for(const x of [3,45,87]) {
      if(slot==='side')body+=t.inset(x,5,39,118,wood);
      else for(const y of [3,45,87])body+=t.inset(x,y,39,39,color,4);
    }
    return body+t.edge(wood);
  }
  let body=t.fill('251709');
  const book=(x,y,w,h,hue,tilt=0)=>t.rotate(tilt,x,y,t.bevel(x,y-h,w,h,1,1.9,hue,22)+
    t.rectangle(x+1,y-h+5,w-2,2,'e1b877')+t.rectangle(x+1,y-8,w-2,3,'cd9e65'));
  for(let row=0;row<2;row++) {
    const y=58+61*row;
    // Respect the broad vanilla slots and the reference shelf's narrower 3.25/3.5/3.25 unit openings.
    if(slot) {
      for(let col=0;col<3;col++) {
        const x=[10,52,96][col],w=col===1?24:22;
        const base=54+64*row;
        if(slot==='occupied')body+=book(x,base,w,44-(col+row)%2*4,dyes[3*row+col],0);
        else body+=t.bevel(x,base-43,w,43,2,3,'301e12',13);
      }
    } else {
      for(let j=0;j<7;j++) {
        const index=j+7*row;
        if(variant&&index===5)continue;
        if(variant===3&&index>=9&&index<=11)continue;
        body+=book(7+16*j,y,14,32+(index*13+variant*7)%16,dyes[(index+variant)%6],j===6?-5:0);
      }
      if(row===0&&variant) {
        body+=t.rectangle(82,14,20,44,'251709');
        if(variant===1)body+=t.disk(91,42,14,'e1caa6',7,27)+t.rectangle(83,48,16,9,'c2ac89')+
          t.disk(85,40,4,'35281e')+t.disk(96,39,4,'35281e');
        else body+=t.tube(85,25,12,16,'aae4ea',21)+t.disk(91,45,13,'4994af',8,27)+t.bolt(90,26,6,'ae7b4a');
      }
      if(row===1&&variant===3)for(let j=0;j<3;j++)body+=t.strap(38,y-13-12*j,45,12,dyes[3+j],22);
    }
  }
  for(const y of [0,58,119])body+=t.strap(0,y,128,9,wood,19);
  return body+t.edge(color,6);
}

function tower(t,state) {
  const color=state==='encased'?'b99656':'95552d';
  let body=t.use('timber')({seed:39,color,angle:90,boards:4,depth:19,groove:3});
  if(state==='encased')return body+t.edge('d2b878',15,26)+t.inset(15,15,98,98,'bf9a5d',7);
  if(state==='infested') {
    for(const [x,y,r] of [[35,48,13],[49,31,5],[83,88,9],[94,92,4],[70,35,3]]) {
      body+=t.disk(x,y,r,'512916',6,-32,2)+t.disk(x,y,r*0.7,'331808',5,-16);
    }
  }
  if(state==='mossy')for(const x of [1,35,97]) {
    const shape=[[x-4,0],[x+6,0],[x+15,18],[x+6,14],[x+1,48],[x-1,22],[x-9,16]];
    body+=t.wrap(0,0,t.polygon(shape,'6d7832',0.85));
  }
  if(state.startsWith('cracked')) {
    const cut=t.cut([[0,74],[32,69],[29,56],[59,47],[67,22],[63,16],[65,0]],5,'633724',-26);
    body+=state.endsWith('alt')?t.turn(180,cut):cut;
  }
  return body;
}

module.exports=function forestry(add) {
  for(const [name,[log,color,,,track]] of Object.entries(species)) {
    for(const stripped of [true,false])for(const end of [true,false]) {
      add((stripped?'stripped_':'')+log+'_log'+(end?'_top':''),t=>bole(t,name,stripped,end));
    }
    if(['time','mine','trans','sort'].includes(name))for(const on of [true,false]) {
      add(log+'_log_core'+(on?'_on':''),t=>core(t,name,on));
    }
    for(let i=0;i<4;i++)add('wood/planks_'+name+'_'+i,t=>plank(t,name,i));
    const cutout=name==='sort'||name==='time';
    for(const upper of [true,false]) {
      add('wood/door/'+name+(upper?'_upper':'_lower'),t=>t.move(0,upper?0:-128,entries(t,name,false)),
        cutout||name==='trans'&&upper?'cutout':'opaque');
    }
    add('wood/trapdoor/'+name+'_trapdoor',t=>entries(t,name,true),cutout?'cutout':'opaque');
    for(const form of ['standard_track','standard_track_mip','standard_track_crossing','portal_track',
      'portal_track_mip']) {
      add('track/'+track+'/'+form+'_'+track,t=>{
        const sheet=t.use('legacy/tracks')(color,form,track);
        if(form==='portal_track') {
          // The portal sheet also carries a luminous rail profile at the far edge.
          const light='<defs><linearGradient id="rail-light" x2="0" y2="1">'+
            '<stop offset="0.36" stop-color="#fffaff"/><stop offset="1" stop-color="#696578"/>'+
            '</linearGradient></defs><rect x="248" y="168" width="8" height="88" fill="url(#rail-light)"/>';
          sheet.body+=light;
        }
        return sheet;
      },form.endsWith('crossing')?'opaque':'cutout');
    }
  }
  add('wood/door/sort_side',t=>t.tube(0,0,24,128,'492616',22)+t.tube(32,0,24,128,'674226',22),'cutout');
  for(let i=0;i<4;i++)add('wood/bookshelf_canopy'+(i?'_'+i:''),t=>shelf(t,i));
  for(const part of ['empty','occupied','side','top'])add('wood/chiseled_canopy_bookshelf_'+part,t=>shelf(t,0,part));
  for(const state of ['','encased','infested','mossy','cracked','cracked_alt']) {
    add(state==='cracked_alt'?'cracked_towerwood_alt':(state?state+'_':'')+'towerwood',t=>tower(t,state));
  }
};
