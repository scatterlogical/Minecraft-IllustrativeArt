// L_Ender's Cataclysm 3.33. A block is 128 units. The renderer maps below use eight units per model pixel.
'use strict';
const recipes=[];
module.exports=recipes;
function add(name,draw,checks={}) {
  recipes.push({key:'block/'+name,alpha:'opaque',draw,...checks});
}
const cut=(key,draw,checks={})=>add(key,draw,{alpha:'cutout',...checks});
const repeats={repeat:['x','y']};
const band=(c,color,options={})=>c.use('masonry')({color,bounded:true,mortar:c.use('core').shade(color,-43),
  seed:34,depth:21,joint:2,edge:7,corner:7,...options});
const tiles=(c,color,mortar)=>band(c,color,{rows:2,columns:2,stagger:0,mortar});
const sea='b7cdcc',sand='ead79e',end='e6e6a3',obsidian='261c35',violet='926695',voidInk='7131d9';
const marble=c=>c.tile('stone',{color:sea,depth:11,seed:19,count:9,stretch:1.6});
add('azure_seastone',marble,repeats);
add('azure_seastone_bricks',c=>band(c,sea,{depth:17,edge:6}),repeats);

// Acropolis structure NBT numbers each carved group along its bottom row first.
for(const name of ['cindaria','clawdian','hippocamtus','urchinkin','wisdom','sea','thunder',
  'underworld','harvest','smithing']) {
  add('azure_seastone_ink_mural/'+name,c=>marble(c)+c.use('pilot/marine').plaque(name,1,0,true));
}
for(const [name,n] of [['cindaria',2],['clawdian',2],['hippocamtus',2],['urchinkin',1],['scylla',3]]) {
  for(let i=0;i<n*n;i++) {
    add('curved_seastone/'+name+(n===1?'':'_'+(i+1)),c=>marble(c)+c.use('pilot/marine').plaque(name,n,i));
  }
}

add('azure_seastone_tiles',c=>{
  const {polygon,shade}=c.use('core');
  let body=marble(c);
  for(const d of [5,24,43]) {
    const arch=[[d,128],[d,47+d/2],[26+d*0.72,15+d],[64,3+d],[102-d*0.72,15+d],[128-d,47+d/2],
      [128-d,128],[122-d,128],[122-d,48+d/2],[99-d*0.72,21+d],[64,10+d],[29+d*0.72,21+d],[d+6,48+d/2],[d+6,128]];
    body+=polygon(arch,shade(sea,-32))+polygon(arch.map(([x,y])=>[x,y+4]),shade(sea,16));
  }
  return body;
});
add('chiseled_azure_seastone',c=>{
  const {spiral,move}=c.use('core');
  let body=band(c,sea,{rows:1,stagger:0});
  for(const x of [32,94]) {
    body+=move(0,4,spiral(x,64,31,38,1.95,6,'d9eceb'))+spiral(x,64,31,38,1.95,6,'7e9a9c');
  }
  return body;
});
function cap(c,color,carved,iron=false) {
  const {disk}=c.use('hardware'),{bevel,shade,spiral,move}=c.use('core');
  let body=bevel(0,0,128,128,0,7,color);
  const sides=iron?8:5;
  for(const [r,d] of [[58,19],[45,-24],[32,21]])body+=disk(64,64,r,shade(color,d>0?-9:10),sides,d,7,-0.34);
  if(carved)body+=move(0,3,spiral(64,64,22,21,1.9,5,shade(color,29)))+spiral(64,64,22,21,1.9,5,shade(color,-43));
  return body;
}
for(const [name,color,style] of [
  ['azure_seastone',sea,'plain'],['blackstone','2b232a','X_column'],['stone','777476','plain'],
  ['end_stone',end,'plain'],['chiseled_stone_brick','858184','curly'],['obsidian',obsidian,'plain'],
  ['purpur_tile',violet,'carved']
]) {
  add(name+'_pillar_top',c=>style==='carved'||name==='obsidian'?
    tiles(c,color,c.use('core').shade(color,-32)):cap(c,color,style==='curly'));
  add(name+'_pillar',c=>{
    const {bevel,spiral,move,shade}=c.use('core');
    const shaft=c.use('decor/column')(color,style,2);
    if(style==='curly')return shaft+bevel(31,-8,66,144,3,5,color)+move(0,3,spiral(64,60,26,43,2,5,shade(color,24)))+
      spiral(64,60,26,43,2,5,shade(color,-31));
    if(style==='carved')return shaft+bevel(32,-8,64,144,0,4,color)+
      bevel(37,4,54,58,6,5,color,-32)+bevel(37,67,54,57,6,5,color,-32);
    return shaft;
  },{repeat:['y']});
}
add('chiseled_azure_seastone_pillar_top',c=>cap(c,sea,true));
for(const [suffix,part] of [['',1],['_mid',2],['_reverse',3]]) {
  add('chiseled_azure_seastone_pillar'+suffix,c=>c.use('decor/column')(sea,'curly',part));
}

for(const [name,color] of [['azure_seastone',sea],['end_stone',end],['obsidian',obsidian],['sandstone',sand]]) {
  add('polished_'+name,c=>{
    const {rectangle,bevel,shade}=c.use('core');
    const base=c.tile('stone',{color,depth:10,stretch:1.6});
    if(name==='sandstone'||name==='azure_seastone')return base+
      rectangle(0,0,128,4,shade(color,-5))+rectangle(0,124,128,4,shade(color,-12));
    return base+bevel(0,-3,128,15,1,3,color)+bevel(0,116,128,15,1,3,color);
  },repeats);
}
for(const [name,color] of [['obsidian_bricks',obsidian],['end_stone_bricks',end],['purpur_block',violet]]) {
  add('chiseled_'+name,c=>cap(c,color,true));
}
add('chorus_stem',c=>c.tile('oak',{bark:true,angle:90,boards:8,grain:3,bend:1.4,color:'885d88'}),repeats);
add('chorus_planks',c=>{
  const {move}=c.use('core');
  const board=c.tile('oak',{color:'724773',boards:4,depth:19});
  return move(0,16,board)+move(0,-112,board);
},repeats);
add('chorus_trapdoor',c=>{
  const {bevel,spiral,move}=c.use('core');
  let body=c.tile('oak',{color:'845777',boards:4});
  for(const x of [5,107])body+=bevel(x,3,16,122,3,4,'562d58');
  return body+bevel(28,19,72,88,8,5,'70416d',-35)+bevel(35,26,58,74,9,6,'91638d')+
    move(0,4,spiral(65,63,22,30,2.1,5,'ad86b1'))+spiral(65,63,22,30,2.1,5,'57395c');
});
add('dungeon_block',c=>tiles(c,'424144','17151c'),repeats);
add('stone_tiles',c=>band(c,'787479',{rows:4,columns:2,edge:4,corner:4}),repeats);
add('obsidian_bricks',c=>band(c,obsidian,{mortar:'100c16',depth:13}),repeats);
add('purpur_tiles',c=>tiles(c,violet,'603d60'),repeats);
add('void_purpur_tiles',c=>tiles(c,'845990','4c1e80'),repeats);

function courses(c,icy,wall,gateRow=0) {
  const {shade,polygon,turn,rectangle}=c.use('core');
  const color=icy?'817c80':end,glaze=icy?'d1e6eb':voidInk;
  let body=band(c,color,{depth:17,corner:13,mortar:icy?'69656d':'582685',edge:9,seed:34+gateRow});
  const base=shade(glaze,-21);
  const trim=shade(glaze,21);
  const frost=(left,reach,tip)=>{
    const right=Math.min(120,left+reach);
    const lip=polygon([[0,0],[128,0],[128,4],[right+6,6],[right,10],[right-4,tip],[right-8,11],
      [right-19,9],[left+9,14],[left+5,18],[left+1,9],[left-6,6],[0,4]],base);
    return lip+polygon([[0,0],[128,0],[128,4],[right+4,6],[right-3,9],[right-4,tip-8],[right-7,9],
      [right-26,7],[left+4,13],[left-5,5],[0,4]],glaze)+
      polygon([[left-3,3],[left+17,4],[right+1,3],[right-14,6],[left+5,9]],trim);
  };
  const lower=frost(47-gateRow*5%39,41,34-gateRow%3*4);
  const upper=frost(9+gateRow*13%52,57,22+gateRow%3*6);
  if(wall) {
    body+=c.use('core').move(0,64,lower)+rectangle(0,125,128,3,glaze);
  } else {
    body+=rectangle(0,61,128,6,glaze)+turn(180,lower);
  }
  return body+upper;
}
for(const top of [true,false])for(const icy of [true,false]) {
  const key=(icy?'frosted_stone_bricks':'void_infused_end_stone_bricks')+(top?'_top':'');
  add(key,c=>courses(c,icy,!top),repeats);
}

for(const [name,color] of [['ancient_metal','ad7036'],['cursium','229980'],['black_steel','343441'],
  ['ignitium','aa3511'],['witherite','424957']]) {
  add(name+'_block',c=>{
    const {polygon,bevel,turn,shade}=c.use('core');
    if(name==='ancient_metal')return cap(c,color,true,true);
    let body=c.tile('steel',{color,depth:31,rim:13,corner:12,studs:0,shine:0.09});
    if(name==='cursium')for(const x of [16,67]) {
      body+=bevel(x,15,45,96,6,6,'46d4b4')+bevel(x+9,26,27,75,4,5,'1e846a',-29);
    }
    if(name==='black_steel')for(let i=0;i<3;i++)body+=c.use('hardware').strap(15,20+i*30,98,27,color,21);
    if(name==='witherite')for(const a of [0,90,180,270]) {
      body+=turn(a,polygon([[64,54],[85,23],[128,0],[102,34]],'fa592a')+
        polygon([[64,54],[102,34],[89,50]],'af1c27')+polygon([[61,44],[58,14],[70,29],[73,49]],shade(color,38)));
    }
    if(name==='ignitium')body+=turn(45,bevel(47,13,34,102,13,5,'fe7917')+bevel(53,24,22,81,9,5,'ffdd39'));
    return body;
  });
}
add('enderite_block',c=>{
  const rock=c.tile('stone',{color:'1b1228',gap:0.12,rounded:0.19,depth:23,variation:15});
  const {prism}=c.use('pilot/flux');
  let crystals='';
  for(const [x,y,r] of [[18,81,5],[31,90,8],[97,53,11],[87,32,5],[45,23,6],[76,101,5]]) {
    crystals+=prism(x,y,r,'872893',5);
  }
  return rock+crystals;
},repeats);
for(const key of ['void_crystal','void_stone'])add(key,c=>{
  const {spiral,move}=c.use('core');
  const facets=c.tile('stone',{color:key==='void_crystal'?'6c25be':'31145e',depth:38,
    gap:0.085,rounded:0.13,stretch:key==='void_crystal'?0.55:1.1});
  return key==='void_crystal'?facets:facets+move(0,4,spiral(66,62,50,50,2,6,'210746'))+spiral(66,62,50,50,2,6,'552097');
},repeats);
add('void_lantern_block',c=>{
  const {disk}=c.use('hardware');
  const body=tiles(c,'461383','310e6d')+disk(64,64,58,'7220ca',7,32,5)+
    disk(64,64,51,'921dfa',7,-36,9)+c.use('pilot/flux').prism(64,64,43,'b583ff');
  return {body,mcmeta:{animation:{frametime:5}}};
},{animation:{frametime:5},frameCount:1});

// The faint cuts double as the trap's inactive state. The host blocks do not move when the rune lights.
function trap(name,draw,regions=[[0,0,16,16]]) {
  add(name+'_off',c=>draw(c,false));
  add(name+'_on',c=>draw(c,true),{state:{other:'block/'+name+'_off',regions}});
}
for(const [key,color,mortar] of [
  ['end_stone_teleport_trap_bricks',end,'b7af7a'],['obsidian_explosion_trap_bricks',obsidian,'100c16'],
  ['purpur_void_rune_trap_block',violet,'603d60']
]) {
  trap(key,(c,on)=>{
    const {turn,move,spiral,shade,polygon}=c.use('core');
    const purple=color===violet;
    const glow=on?'e33490':shade(color,-16),shine=on?'ff8eda':shade(color,14);
    let body=purple?tiles(c,color,mortar):band(c,color,{mortar,depth:color===obsidian?13:21});
    if(purple)for(const a of [0,90,180,270]) {
      body+=turn(a,move(0,2,spiral(33,34,19,21,1.84,5,shine))+spiral(33,34,19,21,1.84,5,glow));
    }
    else for(const [x,y] of [[34,34],[91,34],[31,92],[96,91]]) {
      const mark=tone=>polygon([[-16,-9],[8,-14],[14,3],[10,16],[3,-6],[-9,-4],[-14,3]],tone);
      body+=move(x,y,move(0,3,mark(shine))+mark(glow));
    }
    return body;
  });
}

const desert=c=>c.tile('sandstone',{color:sand,depth:11});
add('sandstone_falling_trap',c=>desert(c)+c.use('core').polygon([[0,44],[42,53],[71,49],[90,59],[128,53],
  [91,66],[68,55],[57,71],[55,93],[51,69],[60,55],[41,58]],'af965d',0.74));
trap('sandstone_ignite_trap_top',(c,on)=>{
  const {turn,polygon,bevel}=c.use('core');
  let body=desert(c)+bevel(9,9,110,110,10,6,'ddc585',-24);
  for(const a of [0,90,180,270]) {
    body+=turn(a,polygon([[29,54],[24,42],[35,24],[53,25],[47,41]],on?'c17717':'aa9254')+
      polygon([[31,48],[33,34],[44,29],[43,37]],on?'ffc438':'c4a569'));
  }
  return body+c.use('hardware').disk(64,64,14,'a1844d',6,-23);
},[[2,2,14,14]]);
for(const face of ['front','left','right'])for(const on of [false,true]) {
  const name='sandstone_poison_dart_trap_';
  const key=enabled=>name+(face==='front'?'front_':'')+(enabled?'on':'off')+(face==='front'?'':'_'+face);
  add(key(on),c=>{
    const {bevel,polygon,rectangle,group}=c.use('core');
    let body=desert(c)+rectangle(0,13,128,7,'cab373');
    if(face==='front') {
      for(const x of [14,78]) {
        body+=bevel(x,30,37,19,5,4,on?'6d541e':'a28b4e',-24);
        body+=polygon([[x+4,34],[x+34,33],[x+28,41],[x+7,44]],on?'3e2f12':'6e5d34');
      }
      if(!on) {
        body+=rectangle(0,77,128,6,'907343');
        for(const x of [19,48,76,104])body+=bevel(x-3,64,7,32,3,2,'aa8c51',-16);
      } else body+=rectangle(0,64,128,32,'6c5526')+bevel(13,55,102,50,12,8,'422f0e',-26);
    } else {
      // The north face's right edge meets UV zero on the west side (#right_side).
      const lip=on?polygon([[0,64],[30,64],[43,72],[42,87],[28,96],[0,96]],'6c5526')+
        polygon([[4,70],[29,71],[34,82],[21,89],[5,90]],'493817'):
        rectangle(0,77,49,6,'907343')+bevel(18,66,7,28,2,2,'aa8c51',-16);
      body+=face==='right'?lip:group('translate(128 0) scale(-1 1)',lip);
    }
    return body;
  },on?{state:{other:'block/'+key(false),regions:[face==='front'?[0,3,16,14]:
    face==='left'?[9,7,16,13]:[0,7,7,13]]}}:{});
}

// Ten crossed planes. The first and last contours share the stock 16, 12, 8 and 3 unit necks.
function icicle(c,shape,up) {
  const {polygon,group}=c.use('core');
  const [x,y,end,h]={
    base:[0,16,112,128],middle:[16,16,112,128],frustum:[16,32,96,128],
    tip_merge:[32,48,72,128],tip:[32,57,58,88]
  }[shape];
  const start=128-x,mid=0.5*(x+y),point=shape==='tip';
  const band=(p,q,r,tint)=>polygon([[p,0],[q,0],[r[0],h*0.43],[r[1],h*0.81],[r[2],h],
    [r[3],h],[r[4],h*0.81],[r[5],h*0.43]],tint);
  const split=(a,b,s)=>a+(b-a)*s;
  const points=[0,0.16,0.53,0.74,1].map((s,i)=>[split(x,start,s),
    split(mid,128-mid,s)+[0,-4,6,-1,0][i],split(y,end,s)+(point?(i*3-6):[0,-2,5,4,0][i]),split(y,end,s)]);
  let art=polygon([[x,0],[start,0],[128-mid,h*0.43],[end+(point?6:0),h*0.81],[end,h],[y,h],
    [y-(point?6:0),h*0.81],[mid,h*0.43]],'a4c7ea');
  for(let i=0;i<4;i++) {
    const [a,b,d,e]=points[i],[j,k,m,n]=points[i+1];
    art+=band(a,j,[k,m,n,e,d,b],['f6ffff','c9e2fa','94bbe6','789fcc'][i]);
  }
  art+=polygon([[x+12,11],[x+26,20],[points[2][1],h*0.42],[mid+9,h*0.72],[mid+14,h*0.48]],'faffff',0.86);
  return up?group('translate(0 128) scale(1 -1)',art):art;
}
for(const direction of ['up','down'])for(const stage of ['base','frustum','middle','tip','tip_merge']) {
  cut('pointed_icicle_'+direction+'_'+stage,c=>icicle(c,stage,direction==='up'));
}

// Neither spare spear model is present in this jar. Keep the narrow eight-unit tip and shaft at their original UVs.
cut('poison_spear_block',c=>{
  const {polygon,bevel}=c.use('core');
  let body='';
  for(let i=0;i<4;i++) {
    const x=i*16;
    body+=bevel(x,21,16,123,0,3,'947637')+polygon([[x,26],[x+9,8],[x+16,23],[x+16,52],[x,43]],'bcc036')+
      polygon([[x,26],[x+9,8],[x+4,31],[x,44]],'85a833')+bevel(x,76,16,9,1,2,'695224');
  }
  return {body,w:256,h:256};
});
for(let age=0;age<4;age++)add('melting_netherrack_'+age,c=>{
  const {polygon}=c.use('core');
  let body=c.tile('stone',{color:'7d3733',seed:38,depth:19,count:13,rounded:0.08,gap:0.062});
  const veins=[
    [[32,21],[35,14],[43,18],[46,26]],
    [[101,64],[109,59],[115,69],[106,70]],
    [[64,92],[54,110],[50,98],[52,94]],
    [[39,17],[56,31],[81,26],[91,35],[73,32],[54,37],[40,24]],
    [[56,105],[81,83],[106,65],[103,74],[82,91],[54,111]],
    [[106,65],[87,42],[81,26],[98,44],[108,61]],
    [[41,23],[24,46],[40,69],[61,71],[32,77],[17,46],[37,17]],
    [[55,102],[55,75],[37,69],[51,69],[63,61],[61,79]],
    [[56,31],[65,47],[54,69],[61,68],[70,46],[60,32]],
    [[67,47],[84,52],[93,44],[85,58],[62,51]],
    [[51,100],[23,90],[32,70],[14,92],[56,111]],
    [[79,86],[67,69],[61,68],[70,92],[90,108],[97,106]]
  ];
  for(let i=0;i<3*(age+1);i++)body+=polygon(veins[i],i%3===0?'fe982a':'ee711d');
  return body;
},repeats);

// Java renderer maps. Each entry below binds UV islands, never a screen-space pose of the block.
function sculpture(key,paint,size=128) {
  cut(key,c=>{
    const art=c.use('pilot/monument'),map=art.atlas(size);
    paint(c,map,art);
    return map.finish();
  });
}
const flamePath='altar_of_fire/';
for(let i=0;i<8;i++) {
  // RendererAltar_of_Fire uses a standalone texture. CMItemstackRenderer uses a two-plane overlay.
  cut(flamePath+'altar_fire_'+i,c=>c.use('pilot/monument').fire(i));
  sculpture(flamePath+'altarfire_'+i,(c,{place},{fire})=>{
    place(65,30,16,16,fire(i));
    place(49,67,16,16,fire(i));
  });
}

sculpture(flamePath+'altar_of_fire',(c,{box,place},{bar,banded,hanging})=>{
  const {rectangle,bevel}=c.use('core');
  const basalt='382127',bronze='9f4325';
  box(0,46,16,4,16,banded(basalt,bronze,'ffb531'));
  box(0,25,16,4,16,banded('24191f','55302e'));
  box(53,13,12,4,12,banded('271925',bronze,'ff9219'));
  box(0,0,16,8,16,(w,h,i)=>{
    if(i<2)return '';
    let fence=rectangle(0,13,w,8,'4b3943')+rectangle(0,42,w,8,'301f26');
    for(const x of [0,20,101,121])fence+=bevel(x,0,7,h,1,1.4,'47333c');
    return fence;
  });
  place(49,0,8,11,hanging(64,88,'9f3436','e89131','f66e24'));
  place(66,56,8,10,hanging(64,80,'9f3436','e89131','f66e24'));
  for(const [u,v,d] of [[66,0,4],[0,67,4],[0,7,3],[0,0,3]])box(u,v,d,3,d,bar(basalt));
});

sculpture('altar_of_amethyst',(c,{box,place},{bar,banded,hanging})=>{
  const {polygon}=c.use('core');
  const {prism}=c.use('pilot/flux');
  box(48,16,16,3,16,banded('2b272d','57535b'));
  box(0,32,16,3,16,banded('323037','636169','b374cc'));
  box(0,51,12,10,12,(w,h,i)=>{
    let art=bar('2c292f')(w,h);
    if(i>1)for(let x=5;x<w-8;x+=17)art+=c.use('hardware').tube(x,0,10,h,'403c41',18);
    return art;
  });
  // Banner faces on the inflated outer cube have air on either side.
  for(let x=3;x<64;x+=16)place(x,16,10,15,hanging(80,120,'ac2841','e9a748','c385fa'));
  place(16,0,16,16,hanging(128,128,'9d2739','ebb54e','d43856'));
  for(const [v,s,h] of [[0,4,10],[39,3,4],[32,3,4]]) {
    box(0,v,s,h,s,(w,h,i)=>i<2?bar('d9b7ff')(w,h)+prism(w/2,h/2,w*0.45,'c284ef'):
      bar('a26bc9')(w,h)+polygon([[1,0],[w*0.8,0],[w*0.5,h*0.56],[3,h*0.9]],'efcaff'));
  }
});

sculpture('altar_of_abyss',(c,{box},{bar,banded,rosette})=>{
  const {polygon,bevel,spiral}=c.use('core');
  const {prism}=c.use('pilot/flux');
  const ash='858181',ink='20182c',violet='7325e5';
  box(0,20,16,3,16,banded('66656c',ash,violet));
  box(0,0,16,3,16,banded(ash,'a9a4a7',violet));
  box(0,40,12,5,12,banded('696173','3a3449',violet));
  for(const [u,v] of [[73,16],[59,70],[42,69],[13,58]])box(u,v,4,2,4,(w,h,i)=>{
    if(i<2)return bar('804df1')(w,h);
    return bar('5e2dcc')(w,h)+polygon([[0,3],[14,2],[22,10],[6,12]],'a473fe')+
      polygon([[13,3],[28,3],[22,10]],'814be9');
  });
  for(const bounds of [[0,75,4,4,2],[30,74,4,4,2],[17,74,2,6,4],[72,73,2,6,4],
    [0,58,2,8,8],[41,52,2,8,8],[65,32,8,8,2],[62,59,8,8,2]]) {
    box(...bounds,(w,h,i)=>i>=2&&w>=32&&h>=32?rosette(w,h,'645666'):bar('696371')(w,h));
  }
  const skull=(w,h,i)=>{
    let skin=bar(ink)(w,h);
    if(i===3||i===5)skin+=bevel(w*0.12,h*0.18,w*0.76,h*0.64,6,5,'341c51',-28)+
      spiral(w*0.5,h*0.48,w*0.33,h*0.31,1.7,5,violet);
    return skin;
  };
  box(49,0,12,9,6,skull);
  box(37,40,8,4,7,skull);
  box(49,20,10,8,3,(w,h,i)=>i===3?bar(ink)(w,h)+prism(w/2,h/2,28,violet):bar(ink)(w,h));
  box(68,43,6,4,4,(w,h,i)=>i===1||i===5?'':bar(ink)(w,h));
  // The upper and lower jaw teeth occupy opposite strips. The rest of those planes stay open.
  for(const [u,v,w,h,d,side] of [[0,20,2,7,4,4],[0,0,2,7,4,2],[54,52,8,2,4,2],
    [43,76,1,6,3,2],[0,40,1,6,3,4],[21,65,6,4,4,2]]) {
    box(u,v,w,h,d,(a,b,i)=>{
      if(w===1&&i===0)return bar('e5e1fb')(a,b);
      if(![0,side].includes(i)&&!(w>2&&i===4))return '';
      let teeth='';
      for(let x=1;x<a;x+=13) {
        const tip=Math.min(18,b);
        teeth+=polygon([[x,0],[x+11,0],[x+7,tip]],'e5e1fb')+
          polygon([[x+6,0],[x+11,0],[x+7,tip]],'bdb1e4');
      }
      return teeth;
    });
  }
});

sculpture('altar_of_void',(c,{box},{bar,banded})=>{
  const {polygon,rectangle,group}=c.use('core');
  const gold='dea847',basalt='1b172e';
  box(0,21,14,4,14,banded(basalt,'6636a0'));
  box(0,0,16,4,16,banded('261b44',gold,'ffda76'));
  box(0,40,12,6,12,banded('291d43','7838cc','9d5dee'));
  for(const [u,v,w,d] of [[0,67,6,2],[49,10,6,2],[36,66,2,6],[65,43,2,6]])box(u,v,w,3,d,bar('88628c'));
  for(const [x,y] of [[49,49],[49,0],[43,21],[37,40]])box(x,y,5,3,5,banded('906392','bf9cca'));
  for(const [u,v,first,last] of [[65,4,2,3],[60,16,2,5],[21,59,3,4],[44,58,4,5]]) {
    box(u,v,5,2,5,(w,h,i)=>i===first||i===last?bar('90638a')(w,h):
      rectangle(0,0,w,h*0.33,'744875')+polygon([[w/3,0],[w,0],[w*0.4,h]],'af81af'));
  }
  for(const [u,v,first,last] of [[60,61,2,3],[59,25,2,5],[0,59,3,4],[53,35,4,5]]) {
    box(u,v,5,2,5,(w,h,i)=>{
      if(i!==first&&i!==last)return '';
      const spine=polygon([[5,h],[20,11],[25,3],[w,0],[w,h]],'9c68a3')+
        polygon([[14,h],[27,4],[w,0],[w,5],[30,11]],'dba2d9')+
        polygon([[24,h],[w,9],[w,h]],'794b82');
      const corner=first===2&&last===5?last:first;
      return i===corner?spine:group('translate(40 0) scale(-1 1)',spine);
    });
  }
});

sculpture('abyssal_egg',(c,{box,place},{bar})=>{
  const {polygon,spiral}=c.use('core');
  // The shell proper is a separate ghost layer. The inner plane carries the slowly turning embryo.
  box(0,32,14,7,14,(w,h,i)=>{
    if(i===0)return '';
    if(i===1)return bar('241630')(w,h)+spiral(56,55,41,37,2.25,6,'120c20');
    let roots=polygon([[0,h],[0,35],[26,31],[39,37],[60,32],[88,39],[w,35],[w,h]],'120b1d');
    for(const x of [6,49,84])roots+=polygon([[x,49],[x+5,17],[x+16,4],[x+21,23],[x+16,36]],'291939');
    return roots;
  });
  const embryo=polygon([[12,84],[23,60],[30,29],[23,12],[41,23],[63,13],[85,21],[93,39],[76,67],[62,59],
    [51,72],[33,81],[45,87],[14,94]],'120921')+
    polygon([[32,43],[49,24],[75,20],[58,35],[55,46]],'452366')+
    polygon([[58,48],[72,43],[66,55]],'aa58fb');
  place(43,0,12,12,embryo);
});
sculpture('abyssal_egg_layer',(c,{box},{bar})=>{
  const {bevel,spiral}=c.use('core');
  box(0,0,14,17,14,(w,h,i)=>{
    const skin=bar('7a22df')(w,h);
    const pulse=i===0?spiral(56,56,49,45,2.2,6,'b780ff'):
      i>1?bevel(8,10,96,116,31,9,'9356f4',30)+bevel(18,27,76,91,19,8,'8040cf',-25):'';
    return '<g opacity="'+(i===0?0.78:i===1?1:0.62)+'">'+skin+pulse+'</g>';
  });
});

sculpture('boss_respawner',(c,{box},{bar,slab,rosette})=>{
  const {bevel,rectangle}=c.use('core');
  const {compose}=c.use('surface');
  const stone='4b514a',rail='263239';
  box(33,0,8,14,8,(w,h,i)=>i===0?'':bevel(0,h-8,w,8,1,2,rail)+bevel(0,0,8,h,1,2,stone)+
    (i===1?bevel(w-8,0,8,h,1,2,stone)+bevel(0,0,w,8,1,2,rail):''));
  for(const v of [0,27])box(0,v,8,18,8,(w,h,i)=>{
    if(i<2) {
      // Leave a keyway beside the centre rail and an opening under the handle.
      const mask=v?'M0 0H7L12 8H29L33 0H64V33L56 38V55L64 59V64H0Z':
        'M0 0H64V6L56 11V29L64 32V64H34L30 56H12L6 64H0Z';
      return compose({mask,body:rosette(w,h,'64655b')});
    }
    const exterior=i===2||i===(v?3:5);
    let body=slab(w,23,stone);
    if(!exterior)return body;
    body+=bevel(0,h-25,w,25,3,4,stone);
    for(const x of [3,29,53])body+=bevel(x,20,9,h-41,2,2,rail);
    for(const y of [34,73,108])body+=rectangle(0,y,w,5,rail);
    return body;
  });
  box(33,23,8,4,6,(w,h,i)=>[1,3].includes(i)?'':bar(stone)(w,h));
  box(33,41,6,0,1,(w,h,i)=>i?'':bar(stone)(w,h));
  box(33,34,8,4,2,(w,h,i)=>{
    if(i===1||i===5)return '';
    if(i===0)return compose({mask:'M8 0H56L64 8V16H0V8Z',body:bar(stone)(w,h)});
    if(i!==3)return compose({mask:i===2?'M8 0H16V32H0V17L8 13Z':'M0 0H8V13L16 17V32H0Z',
      body:bar(stone)(w,h)});
    return bevel(0,0,w,13,3,2,stone)+bevel(0,4,14,28,4,3,stone)+bevel(w-14,4,14,28,4,3,stone);
  });
});

for(const on of [false,true])sculpture('cursed_tombstone_'+(on?'on':'off'),(c,{box},{bar})=>{
  const {polygon,bevel,rectangle,move,spiral}=c.use('core');
  const {compose}=c.use('surface');
  const slab='394155',bone='948e8c',curse=on?'36c4af':'211d23';
  box(0,0,14,22,4,(w,h,i)=>{
    if(i!==3&&i!==5)return bar(slab)(w,h);
    let body=bar(slab)(w,h)+bevel(7,8,98,160,12,7,curse,-22)+bevel(16,16,80,144,9,6,bone);
    for(let y=24;y<140;y+=32)body+=move(19,y,polygon([[0,0],[69,2],[66,15],[46,19],[44,9],[36,12],
      [29,22],[20,20],[23,10],[3,13]],curse));
    return body+bevel(50,12,10,140,3,2,bone);
  });
  box(0,26,16,2,6,bar('777474'));
  box(36,0,3,5,1,(w,h,i)=>i===5?'':bar(slab)(w,h)+(i===3?bevel(7,6,10,27,4,2,curse):''));
  for(const x of [0,16])box(x,34,3,5,5,(w,h,i)=>{
    if(i===1)return '';
    const side=x===0?bone:curse;
    return i===4?spiral(w/2,h/2,19,20,2,6,side):rectangle(w-8,0,8,h,side);
  });
  // Pairs of nested skulls. Keep openings around the eyes and the space between the jaws.
  for(const y of [48,63])box(0,y,8,7,8,(w,h,i)=>{
    const skin=bar(y===63?curse:bone)(w,h);
    if(i===1)return compose({body:skin,mask:'M0 0H64V48L56 45L53 18L47 9H18L12 15L8 43L0 49Z'});
    if(i===2||i===4)return compose({body:skin,mask:i===2?'M0 0H64V45L47 56H0Z':'M0 0H64V56H17L0 45Z'});
    if(i!==3)return skin;
    if(y===63)return compose({body:skin,mask:'M0 0H64V46L48 56H16L0 46Z'});
    let face=bevel(0,0,64,25,4,4,bone)+bevel(0,35,64,13,3,2,bone);
    face+=polygon([[0,15],[21,17],[29,24],[34,22],[42,17],[64,13],[64,32],[53,23],[38,29],[37,41],
      [27,46],[24,29],[7,24],[0,33]],bone);
    for(const x of [8,23,39,52])face+=bevel(x,41,8,14,2,2,'b1aaa1');
    return face;
  });
  for(const y of [55,64])box(43,y,6,5,4,(w,h,i)=>{
    if(i===0||i===5)return '';
    const tone=y===55?bone:curse;
    if(i===1)return bevel(2,h-9,w-4,9,3,2,tone);
    let jaw=bevel(0,29,w,11,3,2,tone);
    if(i===3)for(const x of [2,17,32])jaw+=bevel(x,23,11,10,3,2,tone);
    else jaw+=polygon([[0,1],[11,3],[w,33],[22,34]],tone);
    return jaw;
  });
});

sculpture('emp',(c,{box},{bar,slab})=>{
  const {move,bevel,rectangle,polygon}=c.use('core');
  const {prism}=c.use('pilot/flux');
  const iron='3a434e',red='ba202e';
  for(const y of [0,23]) {
    box(0,y,16,7,16,(w,h,i)=>{
      if(i<2) {
        let face=slab(w,h,iron);
        if(i===0)for(const x of [30,98])for(const y of [31,96]) {
          face+=bevel(x-19,y-19,38,38,6,4,'212528',-23)+prism(x,y,12,(x<64)===(y<64)?'61c45b':'d9423f');
        }
        return face;
      }
      let body=bar('22272f')(w,h)+bevel(0,0,w,13,1,3,'76848b');
      for(const x of [0,64])body+=move(x,0,bevel(1,14,62,39,12,5,iron)+bevel(8,25,48,25,8,5,'212631',-21));
      return body;
    });
    box(48,y,14,1,14,(w,h,i)=>i<2?bar('196458')(w,h)+bevel(3,3,w-6,h-6,15,6,'28806b'):
      rectangle(0,0,w,h,'66d691'));
  }
  // The telescoping centre ring covers the middle three units even at full extension.
  box(0,46,12,14,12,(w,h,i)=>i<2?bar(red)(w,h):slab(w,h,'f16a22')+
    bevel(10,3,w-20,h-6,19,8,red)+polygon([[20,43],[42,12],[58,12],[24,71]],'e64429')+
    polygon([[44,71],[70,30],[75,43],[52,86],[32,100]],'f26434')+
    polygon([[26,35],[42,12],[50,12],[39,25]],'ff9b49'));
  box(0,72,12,3,12,bar(iron));
});

sculpture('goddess_statue',(c,{box,place},{bar,slab})=>{
  const {polygon,bevel,shade}=c.use('core');
  const {compose}=c.use('surface');
  const {prism}=c.use('pilot/flux');
  const jade='89aaa6',robe='a5c1c0',crown='81a29d';
  const folds=(w,h,color)=>{
    let cloth=slab(w,h,color,15,3);
    for(let x=3;x<w-13;x+=16) {
      cloth+=polygon([[x,0],[x+9,h*0.32],[x+5,h*0.68],[x+12,h],[x+4,h],[x,h*0.54]],shade(color,-26))+
        polygon([[x+7,0],[x+15,h*0.39],[x+6,h*0.69],[x+10,h*0.38]],shade(color,24));
    }
    return cloth;
  };
  box(54,66,7,7,6,bar(jade));
  place(65,79,11,14,folds(88,112,robe));
  place(74,0,11,17,compose({mask:'M0 0H88V49L81 60V136H7V58L0 47Z',body:folds(88,136,robe)}));
  for(const q of [[36,0,11,7,8],[74,17,9,6,4],[26,56,15,5,5],[41,16,9,9,7]]) {
    box(...q,(w,h,i)=>i<2?bar(jade)(w,h):slab(w,h,jade,14)+
      polygon([[0,0],[w,h*0.62],[w,h*0.92],[w*0.39,h*0.55]],'b8cdca'));
  }
  for(const [x,y] of [[40,32],[0,54]])box(x,y,6,17,7,(w,h,i)=>i<2?bar(jade)(w,h):folds(w,h,jade));
  box(76,79,4,6,4,(w,h,i)=>bar(robe)(w,h)+(i===3?
    polygon([[4,19],[13,21],[16,18],[15,24],[6,23]],'638682')+
    polygon([[18,20],[27,18],[25,23],[19,24]],'638682'):''));
  box(66,32,6,8,7,bar(crown));
  box(0,78,7,7,6,(w,h,i)=>{
    if(i===1)return '';
    if(i===0)return bar(crown)(w,h);
    return polygon([[0,0],[w,0],[w,h*0.78],[w*0.75,h*0.52],[w/2,h],[w/4,h*0.52],[0,h*0.84]],jade)+
      prism(w/2,h*0.38,w*0.34,'c2dcdb');
  });
  for(const x of [26,44])place(x,86,6,8,polygon([[0,0],[35,20],[48,61],[29,41],[18,61],[6,40]],'668885')+
    polygon([[1,3],[26,18],[36,39],[16,27]],'b9d3cf'));
  const tress=(w,h)=>{
    function lock(points,tone) {
      return polygon(points.map(([x,y])=>[x*w,y*h]),tone);
    }
    return lock([[0,0],[0.73,0],[0.71,0.21],[1,0.57],[0.82,0.83],[0.55,1],[0.16,0.94],[0.48,0.83],
      [0.52,0.7],[0.14,0.43]],'537976')+
      lock([[0.07,0],[0.39,0],[0.33,0.21],[0.75,0.56],[0.73,0.79],[0.45,0.91],[0.58,0.7],[0.18,0.37]],'88aca8')+
      lock([[0.46,0],[0.63,0],[0.61,0.24],[0.97,0.57],[0.45,0.24]],'adc9c4');
  };
  place(111,5,5,16,tress(40,128));
  place(92,27,4,15,tress(32,120));
  const fringe=(w,h,mask)=>compose({body:bar(jade)(w,h),mask});
  box(0,0,13,24,5,(w,h,i)=>i===0?fringe(w,h,'M25 0H104V40H13Z'):[4,5].includes(i)?tress(w,h):
    i===3?polygon([[w,85],[w,128],[w-16,112]],jade):'');
  box(0,29,12,17,8,(w,h,i)=>i===0?fringe(w,h,'M0 0H74L58 21L19 24L0 13Z M96 12V64L87 61L89 22Z'):
    [3,4,5].includes(i)?tress(w,h):
    i===1?polygon([[23,0],[54,0],[41,8]],jade):polygon([[0,0],[18,0],[7,17]],jade));
  box(26,66,5,5,9,(w,h,i)=>i===0||i===3?tress(w,h):i===1?'':
    polygon([[0,0],[w,0],[w*0.43,13],[4,5]],'b4cece'));
  box(66,47,8,10,5,(w,h,i)=>[1,3].includes(i)?'':i===0||i===5?bar(jade)(w,h):tress(w,h));
});

// The renderer mirrors the second 40 by 128 door leaf. End bars meet over the seam below the diamond lock.
sculpture('door_of_seal',(c,{box},{slab})=>{
  const {move,bevel,spiral,polygon,rectangle}=c.use('core');
  const {bolt}=c.use('hardware');
  const iron='2e3544';
  box(0,0,40,128,16,(w,h,i)=>{
    if(i<2)return slab(w,h,iron,17,9);
    if(i===2||i===4) {
      let body=slab(w,h,'242838',19,8);
      for(let y=45;y<h;y+=100)body+=bevel(22,y,84,72,13,6,iron,-14);
      return body;
    }
    let stone=slab(w,h,iron,30,10);
    for(let y=32;y<992;y+=128)for(let x=8;x<320;x+=128) {
      stone+=move(x,y,courses(c,true,true,1+(y-32)/128));
    };
    stone+=bevel(0,0,46,h,5,9,iron)+bevel(w-28,0,28,h,2,7,iron);
    for(const y of [0,972])stone+=bevel(0,y,w,52,3,8,iron)+bolt(30,y+26,17,'817f81');
    for(const y of [144,318,492])stone+=bevel(113,y,207,29,2,7,iron)+
      bevel(95,y-39,105,105,17,11,iron)+move(0,4,spiral(150,y+11,36,35,2,5,'495063'))+
      spiral(150,y+11,36,35,2,5,'1d202d');
    for(const y of [775,891])stone+=bevel(0,y,w,28,4,7,iron);
    stone+=bevel(227,753,93,171,9,8,iron)+bevel(246,784,74,109,4,10,'726d6d');
    return i===5?c.use('core').group('translate(320 0) scale(-1 1)',stone):stone;
  });
  box(0,144,32,32,2,(w,h,i)=>{
    if(i!==3&&i!==5)return slab(w,h,iron);
    let lock=slab(w,h,'797779',26,10)+bevel(14,14,228,228,18,12,iron)+
      bevel(28,28,200,200,37,14,'4782d1')+bevel(47,47,162,162,31,17,'80b6ff');
    lock+=polygon([[50,119],[111,48],[133,48],[48,165]],'d2f2ff',0.59)+
      polygon([[58,192],[174,49],[202,68],[99,202]],'d1e7ff',0.41);
    for(const x of [20,236])for(const y of [20,236])lock+=bolt(x,y,14,'779cdb');
    return lock;
  });
},256);

for(const layer of [false,true])sculpture('mechanical_fusion_anvil'+(layer?'_layer':''),(c,{box,place},art)=>{
  const {bar,slab,anvilWheel}=art;
  const {polygon,bevel,rectangle,spiral}=c.use('core');
  const {strap}=c.use('hardware');
  const iron='333943',dark='1a1c24',heat='b9242e';
  const stock=color=>layer?'':color;
  const body=(w,h,tone=iron)=>stock(slab(w,h,tone));
  box(0,12,12,3,8,bar(heat));
  box(0,0,16,6,6,(w,h,i)=>body(w,h)+(i===0?bevel(9,9,19,30,5,4,'e53a2c')+
    bevel(42,14,12,14,3,3,'f66626')+bevel(74,14,12,14,3,3,'f66626'):''));
  for(const y of [23,32])box(0,y,14,5,4,(w,h,i)=>{
    let core=body(w,h,dark);
    if(i===(y===23?5:3))core+=stock(bevel(11,2,90,36,4,4,'232632',-17)+
      bevel(44,3,24,34,5,3,'454851')+bevel(49,7,14,26,3,2,heat));
    if(i===(y===23?5:3))for(const x of [27,86])core+=spiral(x,19,18,16,1.89,5,'f34426');
    return core;
  });
  for(const [u,v,w] of [[10,58,6],[4,70,2]])box(u,v,w,w===6?6:5,w===6?6:4,
    (a,b,i)=>i===2?'':stock(bevel(0,0,a,b,6,3,'565a65')));
  for(const [x,y] of [[38,36],[40,12]])box(x,y,10,3,3,(w,h,i)=>{
    return body(w,h)+(i===2||i===4?'':rectangle(i===5?48:24,0,8,h,'c41f2d'));
  });
  for(const [x,y] of [[50,18],[20,42]])place(x,y,10,5,stock(strap(0,0,80,11,iron,23)+
    polygon([[0,0],[13,4],[24,36],[3,39]],iron)+polygon([[67,8],[80,0],[76,40],[64,39]],iron)));
  for(const [x,y] of [[26,47],[32,50],[38,50]])place(x,y,6,6,
    stock(polygon([[2,48],[0,37],[15,3],[27,2],[41,45],[26,41],[20,17],[9,43]],iron))+
    polygon([[2,39],[17,4],[22,7],[8,44]],'e95324')+stock(bevel(1,36,46,12,3,2,iron)));
  box(38,23,3,3,10,(w,h,i)=>i===2?stock(bevel(24,0,32,h,4,3,iron)):
    body(w,h)+rectangle(0,0,6,h,heat));
  if(!layer) {
    // The overhanging feet are angle brackets, with a narrower bridge under the end cap.
    for(const [x,y] of [[0,51],[12,53]])box(x,y,3,2,3,(w,h,i)=>{
      if(i<2)return bevel(15,0,9,h,1,2,iron)+bevel(0,x?0:15,w,9,1,2,iron);
      if(i===2)return bevel(x?0:15,0,9,h,1,2,iron);
      if(i===(x?3:5))return bevel(x?15:0,0,9,h,1,2,iron);
      return slab(w,h,iron);
    });
    box(46,0,3,5,4,(w,h,i)=>{
      if(i<2||i===4)return slab(w,h,dark);
      return slab(w,16,dark)+(i===2?'':bevel(i===3?15:0,12,9,h-12,1,2,dark));
    });
    box(40,42,6,6,2,bar('8b9da4'));
    box(66,0,4,4,2,bar('788791'));
    box(79,7,4,4,1,(w,h,i)=>[3,5].includes(i)?'':bar('7c8892')(w,h));
    // Each zero-depth plane maps just once. Rendering both faces causes z-fighting.
    place(10,41,10,10,anvilWheel(true));
    place(66,6,6,6,anvilWheel(false));
  }
  for(const [x,y,s] of [[10,41,10],[66,6,6]]) {
    const {disk}=c.use('hardware');
    const r=s*4;
    let pins='';
    for(let a=0;a<6;a++) {
      const t=Math.PI*a/3;
      pins+=disk(r+0.72*r*Math.cos(t),r+0.72*r*Math.sin(t),s*0.31,'ea4e29',5);
    }
    place(x,y,s,s,pins);
  }
  for(const [u,v] of [[44,50],[78,0]])box(u,v,2,2,4,bar(heat));
});
