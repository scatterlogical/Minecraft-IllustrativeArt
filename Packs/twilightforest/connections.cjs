'use strict';

// ConnectionLogic maps a quadrant of one of five faces, never an entire connected sprite.
// In a front view, its first direction is up/down. Those neighbours remove the horizontal hems.
function connected(t,draw) {
  return t.sheet([[draw('middle'),draw('upright')],[draw('across'),draw('notch')]]);
}
function border(t,mode,offset,band,corner='') {
  if(mode==='middle')return '';
  const a=offset,b=128-a;
  const l=mode==='base'?a:0,r=128-l;
  let body='';
  if(mode==='notch') {
    for(let i=0;i<4;i++)body+=t.turn(i*90,band([[0,a],[a,a],[a,0]]));
    return body;
  }
  if(mode==='base')return band([[a,64],[a,a],[b,a],[b,b],[a,b],[a,64]])+
    [0,90,180,270].map(angle=>t.turn(angle,corner)).join('');
  for(const x of [a,b])body+=mode==='upright'?band([[x,l],[x,r]]):band([[l,x],[r,x]]);
  return body;
}
function textile(t,mode,fur) {
  const color=fur?'a9b6be':'a8242b';
  const pile=t.use('textile')({color,depth:fur?19:16,density:fur?3:4,bend:fur?1.1:0.77});
  if(fur) {
    let folds='';
    for(const [x,y] of [[23,48],[63,16],[98,79],[54,111]]) {
      folds+=t.wrap(x,y,t.polygon([[-7,-4],[2,2],[14,-6],[3,8],[0,4],[-4,6]],'d4e0e5',0.58),20);
    }
    return pile+folds+border(t,mode,3,p=>t.stroke(p,6,'899ca7',0.44));
  }
  const bead=t.jewel(21,21,8,'ffcc4f')+t.polygon([[8,7],[14,9],[11,15],[7,12]],'ffdf85')+
    t.cut([[35,19],[36,32],[26,40,0.26]],5,'e29637');
  const wire=p=>t.stroke(p,11,'7b1d1d')+t.stroke(p,8,'d38c32')+t.stroke(p,4,'ffde77');
  let trim=border(t,mode,21,wire,bead);
  if(mode!=='middle'&&mode!=='notch')for(const x of [48,80])for(const y of [21,107]) {
    if(mode!=='upright')trim+=t.jewel(x,y,5.6,'ffca58');
    if(mode!=='across')trim+=t.jewel(y,x,5.6,'ffca58');
  }
  return pile+trim;
}
function glass(t,mode) {
  const glint=t.polygon([[20,52],[25,36],[47,18],[51,19],[43,33]],'ffffff',0.64)+
    t.polygon([[31,55],[41,39],[51,35],[42,48]],'ffffff',0.7)+
    t.polygon([[88,109],[95,96],[110,83],[107,94],[93,108]],'ffffff',0.56);
  return t.fill('e9e9e9',0.31)+glint+
    border(t,mode,4,p=>t.stroke(p,8,'f8f8f8',0.54)+t.stroke(p,3,'ffffff',0.72));
}
function stone(t,mode) {
  const rock=t.use('rock')({color:'e2d9d3',depth:10});
  const rims=p=>t.stroke(p,9,'c1b2b4')+t.stroke(p,6,'f7f1eb');
  return rock+border(t,mode,5,rims);
}
function metal(t,mode,inner) {
  const edge=p=>t.stroke(p,8,'382c27')+t.stroke(p,3,'56453b');
  if(!inner)return border(t,mode,4,edge)||t.fill('ffffff',0);
  // The fiery frame is a window through to the luminous pattern behind the inner crust.
  const crust=t.use('rock')({color:'180f13',depth:9})+
    t.polygon([[0,88],[44,111],[96,102],[128,67],[128,128],[0,128]],'51332b',0.32);
  if(mode==='notch')return t.mask('M0 0H8V8H0ZM120 0H128V8H120ZM0 120H8V128H0ZM120 120H128V128H120Z',crust,true);
  const x=mode==='base'||mode==='upright'?8:0,y=mode==='base'||mode==='across'?8:0;
  return t.clip(x,y,128-2*x,128-2*y,crust);
}
function rune(t) {
  const arm=[[128,24],[92,24],[79,25],[66,40],[68,73],[91,81],[101,68],[95,55],[85,57,0.32]];
  const hook=[[65,39],[46,26],[24,35],[23,63],[41,73],[50,61],[43,48,0.37]];
  const spur=[[24,128],[24,98],[51,92],[66,108],[90,106],[101,122,0.22]];
  const ink=p=>t.cut(p,15,'ffffff',7,{edge:true});
  let body='';
  for(let i=0;i<4;i++)body+=t.rotate(i*90,128,128,ink(arm)+ink(hook)+ink(spur));
  return {body,w:256};
}
function glyph(t,index) {
  const mark=(...paths)=>paths.map(p=>t.cut(p,8,'ffffff',4)).join('');
  const dot=(x,y)=>t.polygon(t.regular(x,y,6,5,0.15),'ffffff');
  const loop=(x,y)=>t.cut([[x,y-13],[x+14,y-2],[x+6,y+11],[x-9,y+9],[x-12,y-4]],7,'ffffff',5,{closed:true});
  switch(index) {
    case 0:return dot(66,36)+mark([[43,49,0.4],[74,48],[79,63],[66,79]])+dot(59,87);
    case 1:return mark([[55,45],[52,69],[57,84,0.4]],[[77,54,0.45],[75,64],[78,73]]);
    case 2:return loop(50,52)+loop(82,79)+mark([[48,60],[52,79],[72,81]],[[60,48],[77,50],[82,67]]);
    case 3:return [0,90,180,270].map(a=>t.turn(a,mark([[42,56],[46,43],[58,41,0.36]]))).join('')+
      mark([[60,56],[61,67],[70,69,0.33]]);
    case 4:return mark([[29,90,0.5],[32,79],[30,70]],[[47,46],[56,44],[67,46,0.3]],[[81,68],[84,78],[80,90,0.5]]);
    case 5:return mark([[28,51,0.4],[31,62],[27,72]])+loop(64,64);
    case 6:return mark([[41,44],[62,42],[87,45]],[[39,60],[68,58],[88,62]],[[54,58],[51,85,0.5]],
      [[73,61],[77,86,0.5]]);
    case 7:return dot(51,35)+dot(71,35)+mark([[38,52],[64,54],[82,51]],[[41,78],[58,76],[81,80]]);
  }
}
function frames(t,large) {
  const ridge=p=>t.stroke(p,16,'cbbdbd')+t.stroke(p,9,'f7f1eb');
  if(!large)return {w:256,body:ridge([[64,0],[64,256]])+ridge([[0,64],[256,64]])};
  return {w:512,body:ridge([[192,0],[192,128]])+ridge([[320,0],[320,128]])+
    ridge([[128,64],[384,64]])+ridge([[448,128],[448,64],[512,64]])+
    ridge([[64,303],[64,192],[320,192],[320,448],[64,448],[64,303]])+
    ridge([[384,192],[448,192],[448,320],[384,320]])+ridge([[448,384],[448,448],[512,448]])};
}

module.exports=add=>{
  const pair=(name,suffix,painter,alpha)=>{
    add(name,t=>painter(t,'base'),alpha);
    add(name+suffix,t=>connected(t,slot=>painter(t,slot)),alpha);
  };
  pair('arctic_fur_block','_ctm',(t,slot)=>textile(t,slot,true));
  pair('coronation_carpet','_ctm',(t,slot)=>textile(t,slot,false));
  pair('auroralized_glass','_ct',glass,'translucent');
  pair('thick_castle_brick','_ct',stone);
  pair('ironwood_frame','_ctm',(t,slot)=>metal(t,slot,false),'cutout');
  pair('fiery_block_inner','_ctm',(t,slot)=>metal(t,slot,true),'cutout');
  add('castle_brick_frame_edge2',t=>frames(t,false),'cutout');
  add('castle_brick_frame_edge_v2',t=>frames(t,true),'cutout');
  add('castle_door_rune_corners',rune,'cutout');
  add('castle_door_rune_ctm',t=>connected(t,mode=>
    border(t,mode,12,p=>t.stroke(p,8,'ffffff'))||t.fill('ffffff',0)),'cutout');
  for(const on of [false,true])add('castle_door'+(on?'_active':''),t=>{
    const color=on?'5babb9':'357787';
    return t.use('rock')({color,depth:9})+t.edge(color,8,24)+t.inset(16,16,96,96,color,6);
  });
  for(let i=0;i<8;i++)add('castleblock_magic_'+i,t=>glyph(t,i),'cutout');
};
