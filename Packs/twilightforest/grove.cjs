'use strict';

function leaf(t,x,y,size,angle,color,shape='broad') {
  const styles={
    broad:[[0,0],[-13,-10],[-14,-26],[-3,-40],[14,-32],[15,-14]],
    spear:[[0,0],[-10,-16],[-5,-31],[2,-48],[10,-26],[8,-14]],
    oak:[[0,0],[-13,-7],[-16,-17],[-10,-18],[-13,-28],[-6,-27],[0,-39],[11,-31],
      [10,-20],[17,-18],[11,-6]]
  };
  const outline=styles[shape];
  const inset=outline.map(([u,v])=>[u*0.82,v*0.84-2]);
  const face=t.facets(outline,inset,t.shade(color,-23),27,color)+
    t.polygon([[0,-2],...inset.slice(1,shape==='oak'?7:4),[1,-16]],t.shade(color,22))+
    t.polygon([[-2,-3],[-1,-27],[2,-11],[1,-4]],t.shade(color,-32));
  return t.move(x,y,t.group('rotate('+angle+') scale('+size+')',face));
}
function rose(t,x,y,size,color) {
  const bud=t.disk(0,0,23,t.shade(color,-41),8,33)+
    t.cut([[20,6],[11,16],[-6,17],[-18,6],[-15,-10],[1,-18],[13,-11],
      [9,3],[-2,7],[-7,-1],[0,-5,0.37]],9,color,43);
  return t.move(x,y,t.group('scale('+size+')',bud));
}
function sapling(t,name) {
  const styles={
    twilight_oak:['684329','398938','oak',1],
    rainbow_oak:['67493b','81a552','oak',1],
    hollow_oak:['614330','498136','broad',1.2],
    darkwood:['3c271a','1f492e','oak',1.18],
    time:['412514','648739','oak',1.2],
    transformation:['526072','478caf','spear',1.12],
    canopy:['32271e','265222','broad',1.18],
    mangrove:['936b50','439133','spear',1.05],
    sorting:['755536','6a7833','broad',0.85],
    mining:['997d58','b8a548','broad',1.14]
  };
  const [bark,tint,shape,height]=styles[name];
  const w=name==='hollow_oak'?24:name==='time'?21:14;
  const y=128-68*height;
  const branch=(p,width)=>t.cut(p,width+3,t.shade(bark,-32))+t.cut(p,width,bark,23);
  let tree=branch([[64,133,1.47],[59,108],[67,86,0.93],[62,y,0.7],[69,y-17,0.42]],w);
  const roots=name==='mangrove'||name==='time';
  if(roots)tree+=branch([[65,93],[43,111],[37,134,0.43]],11)+branch([[62,99],[86,114],[91,131,0.6]],13);
  const fork=name==='mining'?y+10:y+25;
  tree+=branch([[63,fork],[42,fork-9],[31,fork-20,0.53]],9)+
    branch([[65,fork-9],[87,fork-17],[98,fork-29,0.42]],9);
  const palette=['2588ad','21b38e','63c5bd','77ba39','e19340','db3f34','784bb6'];
  const clump=[[33,fork-16,-65,0.77],[37,fork-14,-23,0.89],[60,y+4,-41,0.93],
    [64,y,10,0.92],[85,fork-18,14,0.86],[93,fork-24,58,0.76],[69,y+14,35,0.78]];
  if(name==='mining')for(const p of clump)p[2]*=1.38;
  if(name==='sorting')clump.push([60,100,-56,0.6]);
  if(name==='darkwood'||name==='transformation') {
    tree+=branch([[64,103],[53,94],[45,91,0.3]],6)+branch([[65,89],[76,85],[81,81,0.3]],6);
    clump.push([74,86,73,0.87],[50,94,-73,0.76]);
  }
  if(name==='hollow_oak')clump.push([34,60,-138,0.97],[92,48,156,0.88]);
  clump.forEach(([x,v,angle,r],i)=>{
    const shade=name==='time'?(i<4?'957243':'57ad27'):tint;
    const color=name==='rainbow_oak'?palette[i]:t.shade(shade,i%2?14:-3);
    tree+=leaf(t,x,v,r,angle,color,shape);
  });
  if(name==='canopy')tree+=t.polygon([[55,104],[66,100],[61,109]],'b49f6d');
  if(name==='hollow_oak')tree+=t.disk(62,98,9,'2f1c0d',6,-16);
  return tree;
}

function canopy(t,name) {
  const [color,form,seed]={
    time:['939393','broad',53],transformation:['c5c5c5','spear',81],
    mining:['959595','oak',17],sorting:['b6b6b6','maple',35]
  }[name];
  const bed=t.use('foliage')({form,color,seed,density:4,variation:71,vein:true,size:1.08});
  // Branch layout and alpha stay fixed while individual leaf tips catch the light in sequence.
  return t.animated(16,(_,phase)=>{
    let layer=bed;
    const accents=[[15,45,-14],[84,74,52],[45,5,143],[42,93,-66],[112,114,44]];
    accents.forEach(([x,y,a],i)=>{
      const tone=Math.sin(phase+i*2.11)*42+14;
      const tip=leaf(t,0,0,0.74,a,t.shade(color,tone),form==='maple'?'oak':form);
      layer+=t.wrap(x,y,tip,45);
    });
    return layer;
  },{frametime:2});
}
function thorns(t,color,top) {
  const thorn=t.facets([[0,0],[19,-13],[32,-21],[22,1],[0,11]],
    [[1,2],[18,-9],[26,-16],[17,-1],[4,7]],t.shade(color,-38),24);
  if(top) {
    const rim=t.fit(24,24,80,80,t.use('timber')({color,endgrain:true,turns:3.4,depth:17}));
    return rim+[0,90,180,270].map(a=>t.turn(a,t.move(90,57,t.group('scale(0.66)',thorn)))).join('');
  }
  const bark=t.use('timber')({color,angle:90,bark:true,boards:6,depth:16});
  const spines=t.move(90,25,thorn)+t.move(90,100,thorn)+
    t.group('translate(128) scale(-1 1)',t.move(92,68,thorn));
  return t.clip(8,0,112,128,t.clip(24,0,80,128,bark)+spines);
}
function roots(t,name) {
  const color={root:'624218',liveroot_block:'796726',mangrove_root:'867765'}[name];
  const live=name==='liveroot_block';
  const bed=t.use('timber')({color,bark:true,angle:90,boards:6,depth:19});
  const vine=live?'b3ad2c':t.shade(color,34);
  const turns=t.cut([[36,0],[36,16],[52,31],[42,54],[25,68],[24,92],[36,108],[36,128]],14,vine,28,{edge:true});
  const split=t.cut([[42,59],[63,51],[88,63],[102,88,0.18]],9,vine,23);
  return bed+turns+split+t.turn(180,turns);
}
function clover(t) {
  let body='';
  for(const [x,y,r] of [[24,13,0.85],[67,19,0.98],[118,21,0.77],[10,60,0.93],[52,71,0.82],
    [92,62,1.14],[25,103,0.78],[74,105,0.87],[117,102,0.67]]) {
    let sprig='';
    for(const a of [0,115,240])sprig+=leaf(t,0,0,r*0.59,a,'71a338');
    body+=t.wrap(x,y,sprig,32);
  }
  return body;
}
function hedgerow(t) {
  return t.fill('1c3719')+t.use('foliage')({color:'38662b',density:6,size:0.94,form:'broad',variation:33});
}
function berries(t,name,fruit) {
  const [leaves,base,style]={
    blackberry:['59793b','401822','bramble'],blueberry:['87ac6a','456699','blue'],
    raspberry:['81ac47','c5163a','bramble'],blightberry:['a24b6a','29eb5a','bright'],
    duskberry:['431721','908787','dark'],maloberry:['638414','e3ae21','yellow'],
    skyberry:['6050b0','42dbea','blue'],stingberry:['963705','b3bf20','yellow'],
    copper:['914c25','cd5d39','ore'],iron:['a66e46','c9977a','ore'],gold:['84712a','ffca39','ore'],
    essence:['96ca40','3bed30','ore']
  }[name];
  const metal=style==='ore';
  const tint=metal?t.shade(leaves,-42):t.shade(leaves,-30);
  let body=t.use('foliage')({color:leaves,density:metal?5:4,size:0.95,form:metal?'spear':'broad',variation:58,
    seed:metal?171:62});
  const stems=t.cut([[20,0],[20,19],[37,38],[36,69],[19,84],[20,112],[20,128]],10,tint,26,{edge:true});
  body=stems+t.turn(180,stems)+body;
  const group=metal?[[28,52,20],[86,29,21],[74,91,22]]:[[34,30,14],[95,48,15],[54,96,15],[110,110,12]];
  for(const [x,y,r] of group) {
    body+=leaf(t,x-5,y-7,0.69,-52,t.shade(leaves,14),metal?'spear':'broad');
    body+=t.cut([[x-13,y-17],[x,y-9],[x,y+3,0.42]],5,tint);
  }
  function harvest(shade) {
    let ripe=body;
    for(const [x,y,r] of group) {
      if(style==='bramble') {
        for(const [a,b] of [[0,8],[-7,-3],[7,-3],[1,-7]])ripe+=t.jewel(x+a,y+b,r*0.72,shade,6);
      } else {
        ripe+=t.jewel(x,y,r,shade,metal?6:7);
        if(!metal)ripe+=t.polygon(t.regular(x-1,y-r*0.49,r*0.23,5),t.shade(shade,-60));
      }
    }
    return ripe;
  }
  if(!fruit)return body;
  if(name!=='essence')return harvest(base);
  const shifts=['37e92a','64e426','90df21','b7d822','dac738','c2de2e','97e925'];
  return t.animated(7,i=>harvest(shifts[i]),{frametime:2,frames:[0,1,2,3,4,5,6,5,4,3,2,1]});
}

module.exports={leaf,rose,register(add) {
  for(const type of ['twilight_oak','rainbow_oak','hollow_oak','darkwood','time','transformation','canopy',
    'mangrove','sorting','mining'])add(type+'_sapling',t=>sapling(t,type),'cutout');
  for(const type of ['sorting','time','mining','transformation'])add(type+'_leaves',t=>canopy(t,type),'cutout');
  add('darkwood_leaves',t=>t.fill('191818')+t.use('foliage')({color:'393939',density:6,variation:28}));
  for(const [name,color] of Object.entries({green:'466328',brown:'58331f',burnt:'726b70'})) {
    add(name+'_thorns_side',t=>thorns(t,color,false),'cutout');
    add(name+'_thorns_top',t=>thorns(t,color,true),'cutout');
  }
  add('thorn_rose',t=>[0,90,180,270].map(a=>t.turn(a,leaf(t,58,65,1.5,-44,'315323','spear'))).join('')+
    rose(t,64,64,2.07,'c63f50'),'cutout');
  for(const type of ['root','liveroot_block','mangrove_root'])add(type,t=>roots(t,type));
  add('cloverpatch',clover,'cutout');
  add('patch/clover',t=>t.fit(24,16,88,88,clover(t)),'cutout');
  const moss=t=>t.fill('286126')+t.use('foliage')({form:'broad',color:'377e3a',density:7,size:0.76});
  add('mosspatch',moss);
  add('patch/moss',t=>t.mask('M24 59L33 26L63 16L84 21L111 36L105 86L91 105L43 93Z',moss(t)),'cutout');
  add('hedge',hedgerow);
  add('hedge_rose',t=>hedgerow(t)+rose(t,35,34,0.89,'bd183a')+rose(t,94,77,0.97,'c41a41'));
  for(const name of ['blackberry','blueberry','raspberry','blightberry','duskberry','maloberry','skyberry',
    'stingberry','copper','iron','gold','essence']) {
    const suffix=name.endsWith('berry')?'_bush':'_oreberry';
    add(name+suffix,t=>berries(t,name,false),'cutout');
    add(name+suffix+'_ripe',t=>berries(t,name,true),'cutout');
  }
}};
