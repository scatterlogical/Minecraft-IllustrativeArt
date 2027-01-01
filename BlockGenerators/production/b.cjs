'use strict';
const {rectangle,polygon,bevel,turn,shade,random}=require('../core.cjs');
const {bolt}=require('../hardware.cjs');

function meter(name,color) {
  const [kind,sides]=name.replace('_front','').split('_');
  const edges={normal:'urdl',vertical:'lr',horizontal:'ud',middle:''}[kind]??sides;
  let body=rectangle(0,0,128,128,color);
  for(let i=0;i<4;i++)if(edges.includes('urdl'[i])) {
    body+=turn(i*90,rectangle(0,0,128,13,'11141b')+rectangle(0,1,128,9,'41434b')+
      rectangle(0,1,128,2,'555760')+polygon([[26,10],[34,6],[49,10]],'30333a'));
  }
  return body;
}

function egg(stage) {
  const roll=random(83);
  let body=rectangle(0,0,128,128,'fff9d9');
  for(let j=0;j<14;j++) {
    const x=roll()*122,y=roll()*124;
    body+=polygon([[x,y],[x+3,y-4],[x+7,y],[x+6,y+5],[x+1,y+3]],j%2?'eddfbb':'e2d5b1');
  }
  const cracks=[
    [[11,0],[37,27],[32,33],[48,55],[26,34],[29,28]],
    [[48,55],[74,44],[66,71],[87,85],[61,74],[66,52],[45,61],[33,82]],
    [[85,85],[93,62],[99,65],[122,42],[102,72],[95,71],[89,94],[76,105],[84,128],[69,103]]
  ];
  for(const points of cracks.slice(0,stage+1)) {
    body+=polygon(points.map(([x,y])=>[x+2,y+3]),'ffffff')+polygon(points,['c8b693','917862','695048'][stage]);
  }
  return body;
}

function drawer({tile},color,count) {
  const w=count===4?64:128,h=count>1?64:128;
  let body=tile('oak',{color,depth:15,seed:51,boards:3,knot:false});
  for(let x=0;x<128;x+=w)for(let y=0;y<128;y+=h) {
    body+=bevel(x+5,y+5,w-10,h-10,4,4,shade(color,-26),-33)+bevel(x+9,y+9,w-18,h-18,3,5,color,25);
    body+=bevel(x+w/2-13,y+11,26,6,2,2,'9b7859');
  }
  return body;
}

function quest({use},name) {
  const panel=use('panel')({color:'33303a',rim:12,studs:1,depth:18,corner:6});
  if(name==='energy_input')return panel+polygon([[71,19],[28,72],[55,72],[44,108],[101,48],[69,48]],'f7d363')+
    polygon([[71,19],[28,72],[38,66]],'fffbdd');
  if(name==='fluid_input'||name==='item_input') {
    const trim=name==='fluid_input'?'c85652':'5aacca';
    let body=panel+bevel(19,22,90,84,5,6,'26232d',-26);
    for(let i=0;i<4;i++)body+=bevel(27,32+i*18,74,9,2,2,trim);
    return body;
  }
  if(name.startsWith('detector'))return panel+bolt(64,64,21,name.endsWith('_on')?'f32330':'683938');
  if(name==='loot_crate_opener')return panel+bevel(29,30,70,68,4,6,'875835')+
    polygon([[30,91],[92,32],[98,38],[38,97]],'ba8352')+bolt(64,64,8,'ca9b58');
}

function colored({tile,use},name,color) {
  const seed=48;
  if(name==='bricks'||name==='stone_bricks')return use('masonry')({seed,color,rows:name==='bricks'?6:4,
    columns:2,depth:21,edge:4,mortar:shade(color,-37)});
  if(name==='cobblestone'||name==='obsidian'||name==='coal_block')return use('rock')({seed,color,
    count:name==='obsidian'?7:13,depth:24,gap:0.08,openPlanes:false});
  if(name==='stone'||name==='quartz')return tile('stone',{seed,color,depth:20});
  if(name==='planks')return tile('oak',{seed,color,depth:17,boards:3});
  if(name==='soul_sand')return use('granular')({seed,color,segmented:true,stones:41});
  if(name==='glowstone')return use('rock')({seed,color,depth:32,count:22,openPlanes:false,variation:51});
  if(name.startsWith('redstone_lamp')) {
    const lit=name.endsWith('_on');
    return use('panel')({color:shade(color,-39),cut:2,rim:9,studs:0})+
      [0,90,180,270].map(a=>turn(a,bevel(10,10,44,44,5,6,shade(color,lit?56:6),38))).join('');
  }
}

module.exports=function details(context,{ns,key,color,solid}) {
  const {use,tile}=context;
  const name=key.split('/').at(-1);
  if(ns==='easy_villagers')return use('glass')({color,trim:'cfeef1',shine:0.39,width:5,opacity:1});
  if(ns==='energymeter')return meter(name,color);
  if(ns==='entangled'&&name==='side')return use('panel')({color,studs:1,rim:14,corner:12,depth:24});
  if(ns==='excessive_utilities'&&key.includes('/colored/')&&solid)return colored(context,name,color);
  if(ns==='farmingforblockheads'&&name.includes('farmland')) {
    const rich=name.includes('rich'),green=name.includes('healthy');
    const hue=rich?'a26a4a':green?'8a6541':'936338';
    const base=use('granular')({color:hue,farmland:true,seed:85,depth:22,moisture:name.endsWith('_moist')?1:0});
    const roll=random(123);
    let body=base;
    for(let j=0;j<(name.includes('stable')?12:6);j++) {
      const x=9+roll()*107,y=8+roll()*110;
      const dye=j>5?'d0a066':rich?'b84736':green?'96b542':'e6a14d';
      body+=polygon([[x-5,y],[x,y-3],[x+4,y],[x,y+4]],dye)+polygon([[x-5,y],[x,y-3],[x+4,y]],shade(dye,44));
    }
    return body;
  }
  if(ns==='ftbquests')return quest(context,name);
  if(ns==='functionalstorage'&&solid&&/^[a-z_]+_front_[124]$/.test(name)&&!/fluid|framed/.test(name)) {
    return drawer(context,color,Number(name.at(-1)));
  }
  if(ns==='integratedterminals')return use('glass')({color,trim:shade(color,41),shine:0.2,width:4,opacity:0.77});
  if(ns==='interiors'&&name.startsWith('side_top_'))return use('textile')({color,fabric:'wool',density:4,depth:16});
  if(ns==='livingthings')return egg(Number(name.at(-1)));
  if(ns==='mcwdoors'&&solid&&/_(four_panel|barn|whispering)_door_(upper|lower)$/.test(name)) {
    const style=name.includes('four_panel')?'Manor':name.includes('barn')?'Barn':'Lodge';
    return use('extension/furniture').door({color,trim:'715647',boards:4,seed:36,depth:18,style})[
      name.endsWith('_upper')?0:1][0];
  }
  if(ns==='mcwroofs'&&name.endsWith('_roof')&&solid) {
    return use('masonry')({color,depth:20,rows:4,columns:2,mortar:shade(color,-30),joint:1,edge:3,seed:82});
  }
};

// Preserve the original cycle and keep the coloured trace continuous where neighbouring chips meet.
module.exports.circuit=function circuit(context,color,count) {
  const {use,sheet}=context;
  const background=use('panel')({color:'292735',rim:17,depth:17,studs:0});
  return sheet(Array.from({length:count},(_,step)=>{
    let body=background;
    for(let i=0;i<4;i++) {
      const pulse=0.5+0.5*Math.cos(Math.PI*2*(step/count-i/4));
      const accent=shade(color,64*pulse);
      body+=turn(i*90,rectangle(22,0,7,31,color)+rectangle(40,0,7,26,color)+
        polygon([[22,30],[29,30],[43,44],[43,55],[37,55],[37,47],[22,33]],accent)+bolt(41,56,5,accent));
    }
    return [body];
  }));
};

module.exports.mendesite=function mendesite({tile,sheet},color) {
  return sheet(Array.from({length:20},(_,step)=>{
    const stone=tile('stone',{color:shade(color,step-10),depth:18,seed:74});
    return ['<g opacity="0.5">'+stone+'</g>'];
  }));
};
