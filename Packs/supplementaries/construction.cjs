'use strict';
const lumber={
  acacia:'ac6040',bamboo:'c4ac53',birch:'caad74',cherry:'d5a39a',crimson:'723050',dark_oak:'40291b',
  jungle:'a6724c',mangrove:'783333',oak:'976c3f',spruce:'664729',warped:'1e796e'
};
const other={
  forbidden_arcanus:{arcane_edelwood:'854b24',cherrywood:'c07c5f',edelwood:'553220',
    fungyss:'bcaeb5',mysterywood:'86502f'},
  iceandfire:{dreadwood:'29252b'},pokecube:{enigma:'a76439'}
};
function sign({atlas,band,crop,fit,timber,bolt,p,shade,r},name,c,wide) {
  const face=timber(c,2);
  if(!wide)return crop(fit(0,0,128,40,face)+band(0,0,16,0.68,shade(c,16))+
    band(0,4,16,1,shade(c,-11))+bolt(15,2.32,0.44,shade(c,25)),[0,0,16,5])+
    r(0,7,2,1,shade(c,-13))+band(2,6,2,3,c);
  let body=fit(0,1,272,40,face)+band(1,0,32,1,c)+band(0,7,6,3,c)+r(1,6,4,1,c)+r(1,10,4,1,c)+r(0,11,6,1,c);
  if(name==='arcane_edelwood'||name==='enigma') {
    const edge=name==='enigma'?'627bbb':'f2a939';
    for(const y of [1,5])body+=r(0,y,34,0.72,edge);
    for(const x of [5,14,20,29])body+=p([[x-1.9,1],[x,4.8],[x+1.9,1],[x,2.9]],edge);
  }
  return atlas(crop(body,[1,0,32,1],[0,1,34,5],[1,6,4,1],[0,7,6,3],[1,10,4,1],[0,11,6,1]),64,16);
}
function framing({band,spin,crop,bolt,r,line,p},style) {
  const c='79512f';
  const slat=band(-2,7,20,2,'765234')+p([[2,8.7],[5,8.2],[8,8.5],[11,8.1],[9,8.8]],'593921');
  const x=style==='cross_brace';
  let brace=x||style==='brace'?spin(-45,8,8,slat):'';
  if(x||style==='brace_f')brace+=spin(45,8,8,slat);
  if(x)brace+=bolt(8,8,0.59,'674027');
  if(brace)brace=crop(brace,[1.5,1.5,13,13]);
  for(const y of [0,14])brace+=r(0,y,16,2,c)+band(0,y,16,2,c);
  for(const x of [0,14])brace+=r(x,0,2,16,c)+band(x,0,2,16,c)+
    p([[x+0.53,3],[x+1.2,6.3],[x+0.92,10.6],[x+1.3,14.1],[x+0.69,12.4]],'5c3d29')+
    bolt(x+1,1,0.52,'926740')+bolt(x+1,15,0.54,'825330');
  return brace;
}
function door({stone,edge,crop,band,panel,tube,bolt,line,shade,r,repeat},kind,top,trap) {
  const gold=kind==='gold',c=gold?'e7ae2b':'483e42';
  const y=trap?5:6,h=trap?6:2;
  let body=stone(c,11,9)+edge(c,1.04,37);
  const offset=trap?2.1:top?3.74:1.04;
  body+=panel(1.79,offset,12.42,trap?11.8:11.2,shade(c,-18),1.02,0.74,-29);
  if(gold)body+=panel(2.71,offset+1,10.58,9.12,'d69914',1.26,0.92)+
    panel(4,offset+2.34,8,6.54,'e9af27',0.68,0.47)+line('M5 '+(offset+7.65)+'l4 -5','ffe68a',0.8,0.57);
  else if(top||trap) {
    body+=panel(3,y-1,10,h+2,'272228',0.71,0.64,-36)+tube(6,y,1,h,'6c6263',26)+
      tube(9,y,1,h,'6c6263',26);
    body=crop(body,[0,0,16,y],[0,y+h,16,16-y-h],[0,y,5,h],[6,y,1,h],[9,y,1,h],[11,y,5,h]);
  } else body+=repeat(2,i=>band(2,4.25+i*5.22,12,1.27,'383136')+
    bolt(4,4.9+i*5.22,0.52,'675d61')+bolt(12,4.9+i*5.22,0.52,'675d61'));
  if(!trap) {
    for(const y of [2,13])body+=band(0,y,2.18,1.21,shade(c,-42));
    if(top)body+=bolt(13.21,13.32,1.04,gold?'ffe167':'877978');
  }
  return body;
}
function barbican({tube,r,band,bolt},kind,top,old) {
  const c=kind==='iron'?'96938c':'edb62f';
  let body='';
  for(const x of [0,5,9,14]) {
    const y=top&&(x===0||x===14)?2:0;
    body+=tube(x,y,2,16-y,c,37);
    if(old)body+=band(x+(x===0||x===9?0:-1),y,3,1,c);
  }
  for(const x of [0,9])for(const y of [top?4:2,12])body+=r(x,y,7,2,c)+band(x,y,7,2,c)+
    bolt(x+1,y+1,0.6,kind==='iron'?'aca599':'fed444')+bolt(x+6,y+1,0.6,c);
  return body;
}
function masonry(k,color,rows,columns) {
  return k.tile('masonry',{color,rows,columns,joint:2,edge:4,mortar:k.shade(color,-39),depth:22,seed:29});
}
function brittlestone({stone,line,band,r},top,stage) {
  let body=stone('c6b99e',14,16);
  if(!top)body+=r(0,1.5,16,0.38,'a6987c')+r(0,13.42,16,0.33,'e5d7bf');
  const breaks=['M6.4 4.6L7 6.2 6.67 8 8.42 9.61 8 11.2','M6.4 4.65L4.1 3.3 4.45 1.8 3.3 0M6.7 8L3 6.9 0 7.64',
    'M8 11.1L9.4 13 9.2 14.6 10.5 16M8.44 9.62L12.1 8.92 13.28 6.3 16 5.14M9.4 13L6.3 13.5 5.25 15.1'];
  for(let i=0;i<=stage;i++)body+=line(breaks[i],'fce6c5',0.61)+line(breaks[i],'7d6b56',0.32);
  return body;
}
function raked({tile,line,repeat},corner) {
  let body=tile('granular',{color:'857b7c',stones:37,segmented:true,depth:13});
  for(let i=0;i<4;i++) {
    const path=r=>"M"+r+" 0V16";
    const x=2+4*i;
    // The unrotated bend is the south-east connection. Mirror the shoulders so quarter
    // turns can meet straight tracks from either side without moving the highlight.
    const bend=r=>'M'+(16-r)+' 16A'+r+' '+r+' 0 0 1 16 '+(16-r);
    const d=corner?bend:path;
    body+=line(d(x),'51474c',1.39,0.73);
    for(const side of [-1,1])body+=line(d(x+side*0.87),'bfb6b2',0.51,0.62);
  }
  return body;
}
module.exports=(add,cut)=>{
  for(const [name,c] of Object.entries({...lumber,'mowziesmobs/way_sign_painted_acacia':'c9844c'})) {
    cut('way_signs/'+(name.includes('/')?'':'way_sign_')+name,k=>sign(k,name,c,false));
  }
  for(const [mod,woods] of Object.entries(other))for(const [name,c] of Object.entries(woods)) {
    cut('way_signs/'+mod+'/way_sign_'+name,k=>sign(k,name,c,true));
  }
  add('cabin_siding_end',k=>k.repeat(4,i=>k.fit(i%2*8,Math.floor(i/2)*8,8,8,
    k.crop(k.use('timber')({color:'9b5736',endgrain:true,turns:2.5,seed:40+i}),[0,0,128,128]))));
  add('cabin_siding_side',k=>k.tile('timber',{color:'8d4c2f',bark:true,angle:90,boards:6,depth:25,grain:1}));
  for(const [face,wood] of Object.entries({side:'915f39',top:'785434',front:'8a5f3a',front_full:'7a5535'})) {
    add('notice_board_'+face,k=>k.timber(wood,face==='side'?4:3)+(face.startsWith('front')?
      k.band(0,0,2,16,'664629')+k.band(14,0,2,16,'664629'):'')+
      (face.endsWith('full')?k.panel(2,0,12,16,'e6dabc',0.16,0.27)+k.bolt(8,0.73,0.37,'884f3b'):''));
  }
  for(const side of ['back','side'])add('blackboard_'+side,k=>k.timber('59351f',4)+
    k.band(0,3,16,2,'6d452c')+k.band(0,11,16,2,'6d452c')+(side==='side'?k.band(0,0,2,16,'291c20'):''));
  add('blackboard_black',k=>k.stone('100f12',2,7));
  add('blackboard_white',k=>k.stone('f0efec',3,7));
  add('blackboard',k=>k.atlas(k.crop(k.stone('100f12',2,7),[0,0,16,16])+
    k.move(16,0,k.crop(k.stone('f0efec',3,7),[0,0,16,16])),32,16));
  cut('blackboard_grid',k=>k.edge('666769',1,4));
  cut('item_shelf',k=>k.crop(k.timber('987142',2),[0,0,16,3],[0,3,3,3]));
  cut('flag_post',k=>k.tube(0,0,2,16,'75542c',21)+k.band(0,2,2,1,'bfaa85')+k.band(2,0,2,2,'957543'));
  cut('gold_bars',k=>{
    const body=k.repeat(3,i=>k.tube(2+i*5,0,2,16,'e4ac1d',39))+
      k.band(2,2,7,2,'f5bc31')+k.band(7,12,7,2,'f5bc31')+
      k.band(0,7,4,2,'ffd13a')+k.band(12,7,4,2,'ffd13a');
    // The reference vanilla pack rotates iron_bars_post onto horizontal strips of its own
    // atlas. Bind the four upright faces to the central rod. The multipart supplies both ends.
    const bars='supplementaries:block/gold_bars';
    const faces={};
    for(const side of ['north','south','east','west'])faces[side]={texture:'#bars',uv:[7,0,9,16]};
    const post={render_type:'cutout',textures:{particle:bars,bars},elements:[{from:[7,0,7],to:[9,16,9],faces}]};
    return {...k.atlas(body),models:{gold_bars_post:post}};
  });
  for(const top of [true,false]) {
    for(const kind of ['gold','iron','gold_old']) {
      const [metal,old]=kind.split('_');
      cut(metal+'_gate_'+(top?'top':'bottom')+(old?'_old':''),k=>barbican(k,metal,top,old));
    }
    for(const kind of ['gold','netherite']) {
      const register=top&&kind==='netherite'?cut:add;
      register(kind+'_door_'+(top?'top':'bottom'),k=>door(k,kind,top,false));
      if(top)register(kind+'_trapdoor',k=>door(k,kind,false,true));
    }
    const name='brittlestone/brittlestone_'+(top?'top':'side');
    for(let stage=-1;stage<3;stage++)add(name+(stage===-1?'':'_break_'+stage),k=>brittlestone(k,top,stage));
  }
  add('daub',k=>k.stone('e6ddc5',7,19));
  for(const style of ['frame','brace','brace_f','cross_brace']) {
    add('daub_'+style,k=>k.stone('e6ddc5',7,19)+framing(k,style));
    cut('timber_'+style,k=>framing(k,style));
  }
  for(const [key,c] of Object.entries({ash:'81756b',gravel:'826d6a',lapis:'214388'})) {
    add(key+'_bricks',k=>masonry(k,c,4,2));
  }
  add('lapis_bricks_2',k=>masonry(k,'244973',4,3));
  add('lapis_bricks_top',k=>k.stone('234882',21));
  add('brittlestone/brittlestone_brick',k=>masonry(k,'bdae90',2,1));
  add('ash',k=>k.stone('807569',9,19));
  add('ashen_basalt',k=>k.stone('514958',16,14)+k.crop(k.stone('807569',9,19),
    'M0 0H16V6L14 4 13 6 12.1 5 11 9 9 6.4 6 7.4 4.8 4.2 3 7.9 2.7 6 0 6Z'));
  add('suspicious_gravel_bricks',k=>masonry(k,'826d6a',4,2)+
    k.p([[4,2],[5,4],[3.4,5.6],[7,5.3],[9,8.8],[8,5.9],[10,4.5],[6,4.3]],'443d3f',0.6));
  add('dirt_moist',k=>k.tile('soil',{color:'4f2a14',depth:14,count:13}));
  add('flint_block',k=>k.tile('rock',{color:'302a2c',count:11,openPlanes:false,roughness:0.21,depth:17}));
  add('soap_block',k=>k.stone('e6c9e3',10)+k.edge('e8cfe6',1.5,16)+k.gleam(3,1.7,5,7));
  add('slidy_block',k=>k.stone('848e84',10)+k.edge('737c79',0.98,21)+k.gleam(1.65,3,8,9));
  for(const second of [false,true]) {
    add((second?'blackstone':'stone')+'_tiles',k=>masonry(k,second?'28232b':'777576',2,2));
    add('raked_gravel'+(second?'_curved':''),k=>raked(k,second));
    add('checkerboard'+(second?'2':''),k=>k.repeat(4,i=>k.crop(k.stone(!!(i===1||i===2)===second?
      'ece8db':'2b2430',12,5),[i%2*8,Math.floor(i/2)*8,8,8])));
  }
  add('salt/salt_bricks',k=>masonry(k,'dbb6a4',4,2));
  add('salt/halite_top',k=>k.stone('dbbbb0',15,17));
  add('salt/halite',k=>k.tile('cut',{finish:'pillar',color:'dcb9a8',depth:17}));
  add('doormat',k=>k.tile('textile',{fabric:'carpet',color:'805934',accent:'ae855a',depth:11}));
};
