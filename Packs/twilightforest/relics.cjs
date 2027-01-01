'use strict';

function knightmetal(t) {
  // The 27 raised cuboids sample disjoint four-unit squares, surrounding a fourteen-unit inner cube.
  let cage=t.bevel(8,8,112,112,0,6,'94a081');
  for(const p of [32,80]) {
    cage+=t.bevel(p,8,16,112,0,4,'c7d6b5',25)+t.bevel(8,p,112,16,0,4,'c7d6b5',25);
  }
  for(const x of [0,48,96])for(const y of [0,48,96])cage+=t.bevel(x,y,32,32,0,5,'605e59',27)+
    t.bevel(x+6,y+6,20,20,2,3,'939190',21);
  return cage;
}
function ironwood(t,x=0,y=0) {
  const bed=t.use('timber')({color:'584e45',bark:true,depth:16,angle:90,boards:5});
  const veins=[[0,60],[25,60],[48,39],[78,40],[96,58],[87,77],[63,72],[72,57,0.12]];
  const vein=t.cut(veins,21,'8a8172',39,{edge:true});
  const branch=t.cut([[40,0],[40,12],[59,34],[62,39,0.5]],17,'7c7162',32,{edge:true})+
    t.cut([[40,128],[40,111],[22+x*3,80],[26,60]],17,'817463',32,{edge:true})+
    t.cut([[128,60],[110,60],[87,92],[59,100],[46,78,0.32]],18,'827865',31,{edge:true});
  const bud=t.move(x*4,-y*3,t.cut([[30,87],[39,93],[47,94,0.16]],11,'85903b')+
    t.cut([[87,38],[101,29],[107,34,0.27]],14,'9a9c4d'));
  return bed+branch+vein+bud;
}
function hot(t) {
  let body=t.rectangle(0,0,256,256,'ef7715');
  for(const [x,y] of [[128,0],[256,128],[0,128],[128,256]]) {
    const gold=['ff9c1c','ffbd37','ffdc54','ffed89','ffffc2','fffff0'];
    for(let i=0;i<6;i++)body+=t.polygon(t.regular(x,y,122-i*20,9,0.26+i*0.05),gold[i]);
  }
  return {body,w:256};
}
function carminite(t,overlay) {
  const nodes=[[105,94],[84,110],[54,111],[25,94],[16,65],[26,34],[46,18],[80,19],[99,42],
    [92,69],[73,84],[52,76],[49,56],[67,47],[76,56],[65,65,0.1]];
  const stroke=t.ribbon(nodes,12);
  const glow=t.carved(stroke,'f82c25',38)+t.polygon([[30,37],[49,25],[40,36],[23,55]],'ff9e80');
  if(overlay)return glow;
  return t.use('rock')({color:'620200',depth:13})+t.edge('70070a',6,18)+
    t.stroke(nodes,27,'fb0b0b',0.18)+t.stroke(nodes,21,'e11512',0.41)+glow;
}

function candelabra(t) {
  const curl=p=>t.cut(p,9,'474651',26,{edge:true});
  const path=[[65,39],[53,16],[37,7],[17,11],[9,25],[19,37],[30,30],[25,22,0.33]];
  const boss=(x,y)=>t.bevel(x-12,y,24,7,2,2,'514e5b',22);
  const arm=curl(path);
  const front=arm+t.group('translate(128) scale(-1 1)',arm)+curl([[64,0],[64,48]])+
    boss(24,0)+boss(64,0)+boss(104,0)+t.disk(64,34,8,'686573',6,26);
  const end=curl([[24,48],[24,65],[31,71],[39,66,0.27]])+
    curl([[24,96],[24,83],[8,74],[7,57],[21,53],[30,61,0.4]])+boss(24,48);
  return t.clip(0,0,128,48,front)+t.clip(0,48,48,48,end)+t.bevel(0,96,32,32,0,5,'42424c',21);
}
function window(t) {
  const color='4f3826';
  // All pane edge quads use the centre two texels of the window, including the unconnected post.
  let body=t.edge(color,12,24)+t.bevel(56,0,16,128,0,3,color)+t.bevel(0,56,128,16,0,3,color);
  for(const x of [16,76])for(const y of [16,76])body+=t.move(x,y,
    t.polygon([[0,22],[6,9],[19,3],[15,11]],'f3fbff')+t.polygon([[17,33],[25,22],[29,21],[27,29]],'d5eff6'));
  return body;
}

function jar(t,part) {
  const side=part==='side',y=side?16:24,h=side?112:80;
  const glass=t.rectangle(24,y,80,h,'c3e6eb');
  const rim=t.mask('M32 '+(y+8)+'H96V'+(y+h-8)+'H32Z',glass,true)+
    t.rectangle(24,y,80,3,'f6fbff')+t.rectangle(24,y,3,h,'f3f6fa')+t.rectangle(97,y+h-32,7,32,'ddf8fc');
  const shine=t.polygon([[39,58],[42,40],[60,33],[53,43]],'f6fbff')+
    t.polygon([[48,63],[53,51],[62,47],[56,57]],'e3faff')+
    t.move(0,side?24:0,t.polygon([[75,92],[80,82],[90,75],[88,83]],'dbf3ff'));
  return part==='top'?rim:rim+shine;
}
function cork(t,dark) {
  const color=dark?'42301e':'9a7047';
  return t.fit(32,0,64,32,t.use('timber')({bark:true,color,depth:16,angle:90}))+
    t.fit(32,32,64,64,t.use('timber')({endgrain:true,color,depth:17,turns:3.3}));
}
function insect(t,beetle) {
  const legs=[[39,44],[49,53],[52,60],[66,66],[76,53],[93,39]];
  const body=t.cut(legs,5,'271c1b')+t.move(0,15,t.cut(legs,5,'563e28'))+
    t.disk(64,84,17,beetle?'699737':'d5fb23',7,28)+t.disk(64,55,16,'462f23',7,27);
  const wing=t.facets([[59,46],[63,71],[50,90],[40,65],[44,49]],
    [[55,49],[59,66],[51,81],[44,65],[47,55]],beetle?'81ac45':'493343',24);
  const eyes=t.jewel(50,40,7,beetle?'b5120e':'ed9226')+t.jewel(78,40,7,beetle?'b5120e':'ed9226');
  return body+wing+t.group('translate(128) scale(-1 1)',wing)+eyes;
}
function ladder(t) {
  let body=t.fill('666569');
  for(let i=0;i<4;i++) {
    const y=i*32;
    body+=t.bevel(0,y,128,16,0,3,'88888a',26)+t.bevel(0,y+16,128,16,0,3,'5e5c5a',18);
    for(const x of [18,108])body+=t.disk(x,y+8,4.8,'b2aca2',6,21);
  }
  return body;
}
function rope(t,knot) {
  const hemp='987134';
  if(knot)return t.bevel(48,48,32,32,0,5,hemp,27)+t.rectangle(60,48,7,32,'d1a351');
  let body=t.rectangle(48,0,32,128,'5a421f');
  for(let j=-1;j<=4;j++)body+=t.move(0,j*32,t.facets([[48,0],[80,18],[80,50],[48,32]],
    [[52,9],[72,19],[76,38],[53,28]],hemp,26)+t.polygon([[53,10],[62,15],[71,26],[53,17]],'be9448'));
  return body;
}
function cage(t,boss) {
  const color=boss?'293842':'292633';
  const band=(x,y,length)=>t.bevel(x,y,8,length,0,1.75,color,29);
  // The boss cage has corner posts. On the sinister cage only the projecting rail ends reach the next face.
  const side=boss?[0,16,40,80,104,120].map(x=>band(x,0,128)).join(''):
    [16,40,80,104].map(x=>band(x,16,96)).join('')+band(24,0,23)+band(96,0,23)+band(24,105,23)+band(96,105,23);
  let body=side+t.turn(90,side);
  const hinges=boss?[5,123]:[20,108];
  for(const x of hinges)for(const y of hinges)body+=t.bolt(x,y,4.6,'64737a');
  const iron=boss?'405860':'454255';
  const tusk=t.cut([[48,58],[38,51],[35,38,0.13]],12,iron,27);
  const head=t.disk(64,59,25,iron,8,26,6)+t.bevel(50,71,28,17,3,3,iron)+
    t.disk(53,60,8,'101324',6,-17)+t.disk(75,60,8,'101324',6,-17)+
    t.jewel(53,60,5,boss?'da1554':'b596ec')+t.jewel(75,60,5,boss?'da1554':'b596ec')+
    t.polygon([[60,74],[64,66],[69,74]],'121621')+t.rectangle(60,80,7,8,'161921');
  body+=(boss?tusk+t.group('translate(128) scale(-1 1)',tusk):'')+head;
  // The reference spawner parent never reads the mod's #all texture. Bind just these two cutout cages.
  const name=boss?'boss_spawner':'sinister_spawner';
  const textures={all:'twilightforest:block/'+name};
  const model={parent:'minecraft:block/cube_all',render_type:'minecraft:cutout',textures};
  return {body,models:{[name]:model}};
}

function food(t,layer) {
  const jam='983429',icing='ebd7ca';
  if(layer==='sprinkle')return [[24,29],[81,23],[63,46],[39,73],[81,87],[32,105],[99,54],[92,98],[55,85]]
    .map(([x,y],i)=>t.rotate(i*42,x,y,t.bevel(x-4,y-7,8,14,3,2,'db1710',31))).join('');
  if(layer==='top'||layer==='bottom') {
    const edge=t.bevel(8,8,112,112,0,7,icing,17);
    return edge+t.fit(16,16,96,96,t.use('rock')({color:layer==='top'?icing:jam,depth:12}));
  }
  if(layer==='inner')return t.rectangle(8,64,112,64,jam)+t.rectangle(8,64,112,9,icing)+
    t.polygon([[8,93],[34,90],[39,95],[77,93],[120,95],[120,103],[54,105],[8,101]],'5c110e');
  return t.bevel(8,64,112,64,0,6,'d3b29a',17)+t.rectangle(8,68,112,31,icing)+
    t.polygon([[8,93],[120,91],[119,104],[92,101],[83,114],[75,104],[37,101],[28,110],[18,104],[8,104]],icing);
}

function uncrafting(t,side,glow) {
  const light=(x,y)=>t.polygon(t.regular(x,y,16,7),'9cd447',0.21)+t.jewel(x,y,7,'bffb59');
  const eyes=light(49,62)+light(79,62);
  if(side) {
    if(glow)return eyes;
    return t.use('timber')({color:'946542',angle:90,boards:4,groove:3})+
      t.bevel(33,0,62,52,4,6,'94211b')+t.inset(24,25,80,80,'271916')+
      t.disk(64,59,30,'adabab',8,28,6,Math.PI/8)+t.bevel(45,75,38,16,4,3,'adabab')+
      t.disk(49,62,11,'292621',5,-18)+t.disk(79,62,11,'292621',5,-18)+
      t.polygon([[62,70],[68,77],[57,77]],'493a35')+t.opacity(0.53,eyes);
  }
  const lights=[0,90,180,270].map(a=>t.turn(a,light(22,22)+light(50,50))).join('');
  if(glow)return lights;
  let wood=t.use('timber')({color:'71482b',angle:90,boards:4,groove:4})+
    t.bevel(6,6,116,116,19,9,'9d1d18',33);
  for(const x of [26,52,78])for(const y of [26,52,78])wood+=t.bevel(x,y,24,24,4,4,'871116',-22);
  return wood+t.opacity(0.59,lights);
}
function jet(t,side) {
  const rock=t.use('rock')({color:side?'656565':'999999',depth:22});
  if(side)return rock+t.rectangle(0,68,128,60,'111111',0.31)+
    t.polygon([[0,89],[20,93],[61,111],[100,86],[128,89],[128,128],[0,128]],'222222',0.34);
  return rock+t.disk(64,64,33,'525252',9,-34,8)+t.disk(64,64,23,'303030',8,-22,4);
}

module.exports=add=>{
  add('knightmetal_block',knightmetal,'cutout');
  add('ironwood_block',t=>ironwood(t)+t.edge('514134',8));
  add('ironwood_pattern',t=>t.sheet([0,1,2].map(y=>[0,1,2].map(x=>ironwood(t,x,y)))));
  add('steeleaf_block',t=>t.fill('213519')+t.use('foliage')({color:'508446',density:5,variation:36}));
  add('fiery_pattern',hot);
  add('fiery_block',t=>t.fit(0,0,128,128,t.group('scale(0.5)',hot(t).body))+t.inset(8,8,112,112,'190f10'));
  add('carminite_block',t=>carminite(t,false));
  add('carminite_block_overlay',t=>carminite(t,true),'cutout');
  add('canopy_window',window,'cutout');
  add('candelabra',candelabra,'cutout');
  add('ladder_iron',ladder);
  add('rope',t=>rope(t,false),'cutout');
  add('rope_knot',t=>rope(t,true),'cutout');
  add('boss_spawner',t=>cage(t,true),'cutout');
  add('sinister_spawner',t=>cage(t,false),'cutout');
  for(const type of ['top','bottom','side'])add('jar_'+type,t=>jar(t,type),'cutout');
  for(const bug of ['firefly','cicada']) {
    add(bug+'_jar_cork',t=>cork(t,bug==='cicada'),'cutout');
    add(bug,t=>insect(t,bug==='cicada'),'cutout');
  }
  add('moonworm',t=>t.cut([[39,58,0.3],[46,45],[69,43],[82,55],[86,68],[77,83]],19,'b6e71f',35)+
    t.jewel(75,81,9,'e5ff63'),'cutout');
  for(const part of ['side','inner','top','bottom','sprinkle']) {
    add('experiment115/experiment115_'+part,t=>food(t,part),'cutout');
  }
  add('uncrafting_top',t=>uncrafting(t,false,false));
  add('uncrafting_side',t=>uncrafting(t,true,false));
  add('uncrafting_glow',t=>uncrafting(t,false,true),'cutout');
  add('uncrafting_glow_side',t=>uncrafting(t,true,true),'cutout');
  add('uncrafting_particle',t=>uncrafting(t,false,false)+uncrafting(t,false,true));
  add('firejet_side',t=>jet(t,true));
  add('firejet_top',t=>jet(t,false));
};
