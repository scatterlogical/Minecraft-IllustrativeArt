'use strict';

function aurora(t,variant) {
  const frames=Array.from({length:30},(_,i)=>15-Math.abs(15-(i+2*variant)%30));
  // The sixteen block variants have the same artwork and different offsets in the ping-pong cycle.
  return t.animated(16,i=>{
    const color=t.shade('e5e5e5',-i*4.6);
    const glint=t.shade(color,11);
    return t.fill(color)+t.edge(color,7,16)+
      t.polygon([[7,44],[21,13],[82,8],[44,31],[17,73]],glint,0.51)+
      t.polygon([[10,118],[116,68],[118,84],[95,117]],t.shade(color,-8),0.82)+
      t.polygon([[87,102],[91,78],[120,35],[118,58]],glint);
  },{frametime:4,interpolate:true,frames});
}
function runes(t,kind) {
  const maze=kind==='field';
  const base=maze?'ffffff':'e8e8e8';
  const fold=maze?'bdbdbd':'cacaca';
  const carve=points=>t.cut(points,9,fold,maze?0:12,{edge:true});
  const coil=carve([[0,64],[11,64],[24,56],[19,32],[32,19],[55,21],[64,39],[51,50],[39,44],[39,34,0.44]]);
  const vein=carve([[65,0],[65,12],[86,25],[87,47],[109,56],[116,64],[128,64]]);
  if(kind==='pillar') {
    const flute=t.rectangle(52,0,18,128,fold)+t.rectangle(59,0,9,128,'f7f7f7')+
      carve([[13,0],[13,18],[35,24],[40,42],[23,52],[12,48],[12,36,0.36]])+
      carve([[13,128],[13,111],[31,94],[33,76],[18,68],[8,78],[17,85,0.22]]);
    return t.fill(base)+flute+t.turn(180,flute);
  }
  if(kind==='crown')return t.fill(base)+[0,90,180,270].map(a=>t.turn(a,coil)).join('')+t.edge(base,5,14);
  if(kind==='slab') {
    const border=t.rectangle(0,55,128,9,fold)+t.rectangle(0,0,128,6,'f7f7f7');
    const half=carve([[0,34],[14,34],[30,17],[51,19],[59,37],[43,45],[36,34,0.47]])+
      carve([[128,34],[114,34],[100,46],[80,39],[74,22],[88,14],[96,22,0.24]])+border;
    return t.fill(base)+half+t.move(0,64,half);
  }
  const etch=coil+vein;
  return etch+t.turn(180,etch)+t.polygon(t.regular(64,64,8,5),'ffffff');
}

function field(t,color,opacity,slot='all') {
  const glow=t.fill(color,opacity)+t.opacity(0.105,runes(t,'field'));
  if(slot==='all')return glow;
  if(slot==='core')return t.clip(56,56,16,16,glow);
  return t.sheet([[glow,t.clip(56,0,16,128,glow)],[t.clip(0,56,128,16,glow),
    t.mask('M0 56H56V0H72V56H128V72H72V128H56V72H0Z',glow)]]);
}

function fire(t,variant,phase) {
  const wind=phase+variant*1.51;
  function wick(x,w,h,dance,highlight) {
    const sway=Math.cos(dance)*w*0.86;
    const flicker=Math.sin(dance*2+0.3)*w*0.6;
    const tongue=[
      [-1,0],[-0.9,0.23],[-0.63,0.43],[-0.64,0.56],[-0.34,0.74],[-0.22,0.86],
      [-0.25,1],[0.1,0.86],[0.32,0.74],[0.64,0.56],[0.53,0.43],[0.9,0.23],[1,0]
    ];
    const shape=(radius,height,lift)=>tongue.map(([a,b])=>[
      x+w*radius*a+(b*height)**2*sway+flicker*Math.sin(b*height*6)*b*height*0.69+lift,130-b*height*h]);
    return t.polygon(shape(1,1,0),'6737c0')+t.polygon(shape(0.83,0.89,0),'9055ef')+
      t.polygon(shape(0.65,0.74,-2),'be91ff')+t.polygon(shape(0.45,0.52,1),highlight);
  }
  let body='';
  for(let i=0;i<8;i++) {
    const j=(i*3+variant)%8;
    const drift=wind+i*2.58;
    const h=(i<4?87:41)+Math.sin(drift)*16+8*Math.cos(drift*3);
    const x=(j%4)*32+16;
    const w=i<4?27:23;
    body+=t.wrap(x,0,wick(0,w,h,drift,i<4?'f1dfff':'ffffff'),63);
  }
  for(let i=0;i<9;i++) {
    const age=(phase/(2*Math.PI)+i*0.362)%1;
    const x=(i*47+11+variant*23+7*Math.sin(wind*2+i))%128,y=78-age*77;
    const r=Math.sin(age*Math.PI)*5;
    body+=t.wrap(x,y,t.polygon([[-r,0],[0,-1.9*r],[r,0],[0,r]],i%2?'a76df1':'ebccff'),10);
  }
  return body;
}

function barrier(t,phase) {
  let body='';
  for(let i=0;i<4;i++) {
    const climb=(phase/Math.PI/2+i/4)%1;
    const h=climb*128;
    const wave=(j,k)=>Math.sin(j*Math.PI/4+phase*2+k)*9+Math.cos(j*Math.PI/2+phase)*4;
    const rim=Array.from({length:11},(_,j)=>[(j-1)*16,wave(j-1,i)+h]);
    const ribbon=t.stroke(rim,32,'700834',0.32)+t.stroke(rim,21,'bc1243',0.43)+t.stroke(rim,6,'e31898',0.59);
    for(const y of [0,-128,128])body+=t.move(0,y,ribbon);
  }
  for(let i=0;i<8;i++) {
    const x=(17+i*41+10*Math.sin(phase+i))%128;
    const y=128*((phase/Math.PI/2+i/8)%1);
    const r=3.5+2.2*Math.sin(phase*2+i);
    body+=t.wrap(x,y,t.polygon([[-r,0],[0,-r*2],[r,0],[0,r*2]],'ff57c3'),13);
  }
  return body;
}

module.exports=add=>{
  for(let i=0;i<16;i++)add('aurora_block_'+i,t=>aurora(t,i));
  add('aurora_pillar',t=>runes(t,'pillar'));
  add('aurora_pillar_top',t=>runes(t,'crown'));
  add('aurora_slab_side',t=>runes(t,'slab'));
  const colors={blue:['0ddeff',0.5],green:['89e701',0.5],orange:['ff5b02',0.3],pink:['fa057e',0.4],
    purple:['5c1074',0.4]};
  for(const [key,[color,a]] of Object.entries(colors)) {
    const primary=(key==='purple'?'violet':key)+'_force_field';
    for(const k of [primary,'forcefield_'+key])add(k,t=>field(t,color,a),'translucent');
  }
  add('forcefield_white',t=>field(t,'ffffff',0.4),'translucent');
  add('forcefield_tint',t=>field(t,'ffffff',0.4,'core'),'translucent');
  add('forcefield_tint_ct',t=>field(t,'ffffff',0.4,'ct'),'translucent');
  add('forcefield_top',t=>t.fill('ffffff',0),'blank');
  for(let i=0;i<2;i++) {
    const playback=i?{}:{frames:Array.from({length:32},(_,j)=>(j+16)%32)};
    add('ominous_fire_'+i,t=>t.animated(32,(_,angle)=>fire(t,i,angle),playback),'cutout');
  }
  add('portal_barrier',t=>t.animated(32,(_,angle)=>barrier(t,angle),{frametime:2,interpolate:true}),'translucent');
  add('portal_gradient',()=>'<defs><linearGradient id="tide" x2="0" y2="1"><stop stop-color="#4b625d"/>'+
    '<stop offset="0.25" stop-color="#425453"/><stop offset="0.79" stop-color="#26253e"/></linearGradient></defs>'+
    '<rect width="128" height="128" fill="url(#tide)"/>');
};
