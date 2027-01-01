'use strict';

const castle='e2d9d1',maze='707c71',under='75573a',iron='39393f';
function ashlar(t,color,options={}) {
  return t.use('masonry')({color,mortar:t.shade(color,-47),bounded:true,depth:19,...options});
}
function castleBrick(t,wear,stairs) {
  if(wear==='worn_') {
    const worn=t.use('rock')({color:castle,depth:9});
    return worn+t.trim({color:castle,width:4,depth:8,edges:[true,false,true,false]})+
      t.polygon([[0,63],[40,62],[56,68],[91,61],[128,63],[128,67],[95,66],[61,71],[34,65],[0,67]],'cdbfb7',0.54);
  }
  // The stair riser always samples one of the same two courses as the full wall.
  const material=ashlar(t,castle,{depth:21,variation:6,weather:wear==='mossy_'?1:0,
    cracks:wear==='cracked_'?1:0,seed:stairs?9:2});
  return material.replaceAll('50633a','6d9370').replaceAll('536643','618770').replaceAll('475d30','749b80');
}
function column(t,bold,side) {
  const alabaster=t.use('rock')({color:castle,depth:8});
  if(bold) {
    if(side==='end')return alabaster+t.edge(castle,6,14)+t.inset(18,18,92,92,castle,6,15);
    const fluting=t.cut([[17,0],[17,128]],14,'faf3ed',20,{edge:true})+
      t.cut([[30,0],[30,128]],6,'d6cbc8',18,{edge:true});
    return alabaster+fluting+t.turn(180,fluting);
  }
  const bed=t.use('rock')({color:iron,depth:9});
  const tenon=t.facets([[0,0],[33,0],[44,23],[43,38],[21,45],[0,33]],
    [[5,5],[28,6],[37,24],[34,33],[21,37],[6,29]],castle,24);
  if(side==='end')return bed+[0,90,180,270].map(a=>t.turn(a,tenon)).join('');
  const flank=t.bevel(0,0,23,128,0,6,castle,20)+
    [0,64].map(y=>t.move(0,y,t.facets([[16,0],[26,11],[37,34],[28,45],[24,64],[15,64]],
      [[19,7],[22,13],[30,31],[24,43],[20,58],[19,58]],castle,23))).join('');
  return t.turn(side==='h'?90:0,bed+flank+t.turn(180,flank));
}
function labyrinth(t,kind) {
  const host=t.use('rock')({color:maze,depth:10});
  const frame=t.edge(maze,8,21);
  const relief=p=>t.cut(p,16,'4e5957',18,{edge:true})+t.cut(p,11,'8c9a85',26,{edge:true});
  if(kind==='border') {
    let squares=host;
    for(const x of [-32,32,96])for(const y of [-32,32,96])squares+=t.inset(x,y,64,64,'768574',8);
    return squares;
  }
  if(kind==='cut')return host+frame+t.trim({color:maze,width:15,depth:13,
    edges:[true,false,true,false],recess:true});
  if(kind==='mosaic') {
    const edging=t.disk(64,64,54,'566258',8,-24,7,Math.PI/8)+t.disk(64,64,42,'75816e',8,19,7,Math.PI/8);
    return host+edging+[0,90,180,270].map(a=>t.turn(a,relief([[0,23],[22,23],[23,0]]))).join('');
  }
  if(kind==='decorative') {
    const link=relief([[0,50],[24,50],[28,73],[44,77],[58,65],[58,53],[48,51]]);
    return ashlar(t,maze,{rows:4,columns:2,edge:4})+t.rectangle(0,31,128,66,'5f695d')+
      t.rectangle(0,30,128,7,'8a9986')+link+t.turn(180,link)+t.rectangle(0,91,128,6,'8a9986');
  }
  if(kind==='slime') {
    const lens=t.polygon([[12,33],[29,11],[58,10],[39,18],[22,47]],'e1efcc',0.62);
    return t.opacity(0.65,ashlar(t,maze,{columns:2,rows:4,edge:5}))+lens+
      t.opacity(0.42,t.edge('a5bda1',10,19));
  }
  return host;
}
function shield(t,inside) {
  const line=inside?'62934c':'ac3537';
  const join=p=>t.cut(p,14,t.shade(line,-49),18,{edge:true})+t.cut(p,9,line,31,{edge:true});
  const vein=join([[0,65],[37,65],[54,77],[53,98],[37,112],[0,112]]);
  const spark=t.disk(35,25,18,line,7,24)+t.disk(35,25,10,'706d69',6,-24);
  return t.use('rock')({color:'7a7574',depth:13})+vein+t.turn(180,vein)+spark+t.turn(180,spark)+
    join([[60,0],[61,24],[80,34],[97,26],[103,0]])+join([[61,128],[61,119],[93,109],[103,128]]);
}

function cinder(t,name) {
  const color='22313a';
  const line=p=>t.cut(p,10,'45565e',24,{edge:true});
  if(name==='log')return t.use('timber')({bark:true,color,depth:16,boards:7,grain:1,angle:90});
  if(name==='log_top')return t.use('timber')({endgrain:true,color,depth:15,turns:3.6})+t.disk(66,63,12,'0b131a');
  const side=line([[0,28],[24,28],[33,12],[15,8,0.3]]);
  const crack=line([[18,0],[18,18],[6,31],[21,61],[16,100],[28,110],[28,128]]);
  const bed=t.use('rock')({color,depth:12});
  const grate=t.rectangle(43,0,42,128,'665548')+t.rectangle(48,0,30,128,'3f4447')+
    t.rectangle(55,0,18,128,'777c87')+t.rectangle(55,40,18,23,'8e7a64');
  if(name==='top')return bed+t.edge('384851',6)+t.inset(20,20,88,88,'344850',6)+
    t.inset(42,42,44,44,'1c282b',5);
  if(name==='corner')return bed+grate+t.turn(90,grate)+[0,90,180,270].map(a=>t.turn(a,side)).join('');
  return bed+grate+crack+t.turn(180,crack);
}

function cloud(t,color,thin) {
  let mist=t.fill(color);
  for(const [x,y,r] of [[29,43,34],[55,35,38],[96,31,33],[108,75,29],[24,105,44],[65,100,32]]) {
    const halo=t.regular(0,0,r,9,0.15);
    mist+=t.wrap(x,y,t.facets(halo,halo.map(([u,v])=>[u*0.67,v*0.65]),color,10),r+6);
  }
  return thin?t.opacity(0.5,mist):mist;
}
function soilLights(t) {
  return [[16,35],[74,16],[108,53],[59,73],[28,105],[101,116]].map(([x,y])=>
    t.polygon(t.regular(x,y,12,6),'76992b',0.29)+t.jewel(x,y,5,'c2f237')).join('');
}
function overhang(t,snow) {
  const color=snow?'e4fbff':'3a792d';
  let body=t.rectangle(8,104,112,7,t.shade(color,16));
  for(const [x,w,h] of [[8,21,24],[28,30,17],[54,17,20],[69,17,11],[85,30,22],[106,14,14]]) {
    const a=[[x,107],[x+w,107],[x+w*0.88,113],[x+w*0.53,104+h],[x+w*0.2,106+h*0.6]];
    body+=t.facets(a,a.map(([u,v])=>[u+1,(v-104)*0.75+104]),color,24);
  }
  return t.clip(8,104,112,24,body);
}
function troll(t,bright) {
  const facets=[[19,19,7],[97,14,8],[63,38,7],[112,50,5],[39,63,6],[83,68,8],[10,80,8],
    [64,93,7],[101,107,9],[32,114,5]];
  const ground=t.use('rock')({color:bright?'796f77':'484448',depth:11});
  return ground+facets.map(([x,y,r])=>bright?t.jewel(x,y,r,'caabff'):t.disk(x,y,r,'393049',5,-20)).join('');
}

module.exports=add=>{
  for(const type of ['','cracked_','worn_','mossy_'])for(const stairs of [false,true]) {
    add(type+'castle_brick'+(stairs?'_stairs':''),t=>castleBrick(t,type,stairs));
  }
  for(const side of ['end','side','h']) {
    if(side!=='h')add('bold_castle_brick_pillar_'+side,t=>column(t,true,side));
    add('encased_castle_brick_pillar_'+side,t=>column(t,false,side));
  }
  add('castleblock_tile',t=>ashlar(t,castle,{rows:2,columns:2,stagger:0}));
  add('bold_castle_brick_tile',t=>ashlar(t,castle,{rows:2,columns:2,stagger:0,edge:12,depth:24}));
  add('castle_roof_tile',t=>ashlar(t,iron,{rows:2,columns:2,edge:5,depth:13,mortar:'1f2025'}));
  add('wrought_iron',t=>t.use('rock')({color:iron,depth:8,seed:8,count:7}));
  add('mazestone',t=>labyrinth(t,'base'));
  add('maze_slime_block',t=>labyrinth(t,'slime'),'translucent');
  add('mazestone_border',t=>labyrinth(t,'border'));
  add('mazestone_mosaic',t=>labyrinth(t,'mosaic'));
  add('cut_mazestone',t=>labyrinth(t,'cut'));
  add('decorative_mazestone',t=>labyrinth(t,'decorative'));
  add('mazestone_large_brick',t=>ashlar(t,maze));
  for(const type of ['','mossy_','cracked_']) {
    const age={weather:type==='mossy_'?0.93:0,cracks:type==='cracked_'?0.73:0};
    add(type+'mazestone'+(type?'':'_brick'),t=>ashlar(t,maze,{...age,rows:4,columns:2,edge:4,corner:4}));
    add(type+'underbrick',t=>ashlar(t,under,{...age,rows:4,columns:2,edge:4,corner:3,mortar:'7b7762'}));
  }
  add('underbrick_floor',t=>t.use('rock')({color:under,depth:12})+t.edge('80745f',9,20));
  add('shield_inside',t=>shield(t,true));
  add('shield_outside',t=>shield(t,false));
  add('weathered_deadrock',t=>t.use('rock')({color:'767a79',depth:14,seed:77}));
  add('deadrock',t=>t.use('rock')({color:'626664',count:14,depth:19,seed:77}));
  add('cracked_deadrock',t=>t.use('rock')({color:'6c706e',count:14,depth:19,seed:77,openPlanes:false,
    bevel:0.14,roughness:0.16,gap:0.06}));
  for(const k of ['corner','log','log_top','side','top'])add('cinder_'+k,t=>cinder(t,k));
  add('untitled',t=>cinder(t,'side'));
  add('trollsteinn',t=>troll(t,false));
  add('trollsteinn_light',t=>troll(t,true));
  add('uberous_soil',t=>t.use('soil')({color:'50280f',count:18,depth:16,roots:2})+t.opacity(0.4,soilLights(t)));
  add('uberous_soil_glow',soilLights,'cutout');
  add('moss_overhang',t=>overhang(t,false),'cutout');
  add('snow_overhang',t=>overhang(t,true),'cutout');
  for(const [key,color] of Object.entries({fluffy:'e7e9ee',snowy:'b7b9c2',rainy:'85868b',wispy:'edeff6'})) {
    add(key+'_cloud',t=>cloud(t,color,key==='wispy'),key==='wispy'?'translucent':'opaque');
  }
};
