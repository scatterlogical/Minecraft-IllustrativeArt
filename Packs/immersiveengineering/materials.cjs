'use strict';

const stone={
  clinker_brick:'8b4d3c',slag_brick:'846455',concrete:'8f8077',hempcrete:'5c584e',
  concrete_brick:'928277',hempcrete_brick:'605c4e',grit_sand:'d8bd86',slag_gravel:'926955',
  concrete_tile:'918377'
};

function surface(t,name,seed,finish='',cracked=false) {
  const {use,shade}=t;
  const color=stone[name];
  if(name==='grit_sand')return use('granular')({color,depth:15,bands:4,grit:20,seed:80,interiorSeed:seed});
  if(name==='slag_gravel')return use('granular')({color,depth:22,stones:41,segmented:true,seed:74,interiorSeed:seed});
  if(name==='concrete_tile')return use('cut')({color,seed,width:4,chipping:0.53});
  if(finish==='_top'||!name.endsWith('brick')) {
    const layout={concrete:79,hempcrete:112,clinker_brick:33,slag_brick:8};
    return use('rock')({color,seed:layout[name],interiorSeed:seed,count:18,stretch:finish?1.4:1,depth:9});
  }
  const large=name==='concrete_brick'||name==='hempcrete_brick';
  const brickwork=use('masonry');
  const options={seed,color,mortar:shade(color,large?-39:28),rows:large?2:4,columns:large?1:2,
    edge:large?6:3.6,corner:4,joint:large?3:3.1,depth:19,variation:15,cracks:cracked?0.89:0,
    stagger:finish==='_wall'?0:0.5,bounded:true};
  let body=brickwork(options);
  if(!options.stagger||cracked||seed===52)return body;
  // Only bricks that wrap onto the adjacent block must agree between random choices.
  // Both clips end at mortar joints. Other complete bricks can chip and shade independently.
  const wrapping=brickwork({...options,seed:52});
  if(large)return body+t.cut(0,8,16,8,wrapping);
  for(const x of [0,12])for(const y of [4,12])body+=t.cut(x,y,4,4,wrapping);
  return body;
}

function buildingStone(add) {
  const prefix='stone_decoration/',clinker=prefix+'clinker_brick/';
  for(const name of Object.keys(stone)) {
    const finishes=['clinker_brick','slag_brick'].includes(name)?['','_wall','_top']:[''];
    for(const finish of finishes)for(let i=0;i<8;i++) {
      add(prefix+name+'/'+name+finish+i,t=>surface(t,name,52+i,finish));
    }
  }
  for(const [name,color] of Object.entries({cokebrick:'565257',blastbrick:'5f2b20',alloybrick:'8d4534',
    blastbrick_reinforced:'5f2b20'})) {
    add(prefix+name,t=>{
      let body=t.use('masonry')({rows:4,columns:2,color,mortar:t.shade(color,-33),joint:2.4,variation:14,
        edge:3.7,corner:4.1,depth:21,seed:122});
      if(name==='alloybrick')body+=t.cut(4,4,8,8,t.use('masonry')({rows:4,columns:2,color:'a27f5e'}));
      if(name.endsWith('reinforced'))body+=corners(t,t.steel);
      return body;
    });
  }
  for(const name of ['hempcrete','concrete']) {
    add(prefix+name+'_brick_cracked',t=>surface(t,name+'_brick',52,'',true));
    for(const finish of ['pillar','chiseled']) {
      add(prefix+name+'_'+finish,t=>t.use('cut')({color:stone[name],finish:finish==='pillar'?finish:'coffer'}));
    }
  }
  add(prefix+'coke',t=>t.use('rock')({color:'211f25',depth:13,count:12,variation:12,stretch:1.6}));
  add(prefix+'concrete_sprayed',t=>surface(t,'concrete',85));
  add(prefix+'concrete_leaded',t=>surface(t,'concrete',52)+corners(t,t.lead));
  add(prefix+'concrete_leaded_wall_top',t=>{
    const stonework=surface(t,'concrete',52)+corners(t,t.lead);
    return t.cut(0,5,16,6,stonework)+t.cut(5,0,6,16,stonework)+t.cut(4,4,8,8,stonework);
  },'cutout');
  for(const variant of ['','_tile'])add(prefix+'concrete_reinforced'+variant,t=>{
    let body=surface(t,variant?'concrete_tile':'concrete',52);
    for(const x of [4,11])for(const y of [4,11])body+=t.socket(x,y,1.65,t.iron);
    return body;
  });
  const sandstone=(t,x,y,w,h)=>t.plate(x,y,w,h,'d7b39f',16);
  for(const half of ['down','up'])add(clinker+'clinker_brick_sill_side_'+half,t=>
    surface(t,'clinker_brick',52)+sandstone(t,0,half==='down'?13:0,16,3));
  add(clinker+'clinker_brick_sill_top',t=>t.use('rock')({color:'c9aba0',depth:8,count:11}));
  for(const side of ['','_reversed'])add(clinker+'quoin_overlay'+side,t=>{
    let body='';
    for(let i=0;i<4;i++) {
      const width=i%2?3:6;
      body+=sandstone(t,side?0:16-width,4*i,width,4);
    }
    return body;
  },'cutout');
  for(const corner of ['tl','tr','bl','br'])add(clinker+'quoin_overlay_top_'+corner,
    t=>sandstone(t,corner.endsWith('r')?10:0,corner.startsWith('b')?10:0,6,6),'cutout');
}

function corners(t,color) {
  let body='';
  for(let i=0;i<4;i++)body+=t.turn(90*i,t.facet([[0,0],[6,0],[5.7,1.6],[1.3,5.7],[0,6]],color)+
    t.line([[0,5.4],[1.3,5.1],[5.2,1.4],[5.5,0]],0.4,t.shade(color,-32))+t.stud(1.7,1.7,0.85));
  return body;
}

const metals={
  aluminum:'c1d8d7',copper:'b85c39',constantan:'e9795d',electrum:'f7c96c',lead:'50506d',
  nickel:'99a186',silver:'aedbdf',steel:'53535a',uranium:'518051',gold:'d2aa38',iron:'b7b8b5'
};
const ore={
  aluminum:['a06c55','faceac','d5654c'],lead:['3a3547','807996','515276'],
  nickel:['65915b','bde688','a3ac8c'],silver:['badbe5','ffffff','cce8ef'],
  uranium:['91933e','d2cc71','687337'],copper:['427762','84c6a8','b85c39']
};

function minerals(add) {
  for(const [metal,[color,glint,raw]] of Object.entries(ore)) {
    for(const deep of metal==='copper'?[false]:[true,false]) {
      add('metal/'+(deep?'deepslate_':'')+'ore_'+metal,(t,{tile})=>
        t.use('ore')({host:tile(deep?'deepslate':'stone'),color,glint,count:9,seed:42}));
    }
    if(metal!=='copper')add('metal/raw_'+metal,t=>t.use('rock')({color:raw,openPlanes:false,count:10,
      variation:43,gap:0.11,bevel:0.33,depth:37,aggregate:true,seed:96}));
  }
  for(const [name,color] of Object.entries(metals)) {
    if(['iron','gold','uranium'].includes(name))continue;
    add('metal/storage_'+name,t=>{
      if(name==='copper')return t.ribs(0,0,16,16,5,'58c796',false)+corners(t,'46a785');
      return t.satin(0,0,16,16,color)+t.rim(0,0,16,16,t.shade(color,-12),5)+corners(t,color);
    });
  }
  const dyeNames=['black','blue','brown','cyan','gray','green','light_blue','light_gray','lime','magenta',
    'orange','pink','purple','red','white','yellow'];
  for(const name of [...Object.keys(metals),...dyeNames])add('metal/sheetmetal_'+name,t=>{
    const color=metals[name]||t.use('legacy/rolling-stock').dyes[name];
    let body=t.ribs(0,0,16,16,4,color);
    for(const x of [1.8,13.8])for(const y of [2,14])body+=t.stud(x,y,0.54,t.shade(color,-9));
    return body;
  });
  add('metal/storage_uranium_side',t=>t.ribs(0,0,16,16,5,t.iron)+corners(t,t.steel));
  add('metal/storage_uranium_top',t=>t.panel(0,0,16,16,t.steel,t.iron)+
    t.line([[3,5],[3,10],[4.7,11],[6,10],[6,5]],0.9,t.black)+
    t.line([[9.5,8],[7.7,8],[7.7,5.5],[9.5,5.5],[9.5,10.7]],0.8,t.black)+
    t.line([[11,5.5],[13.5,5.5],[13.5,8],[11,8],[11,10.6],[13.5,10.6]],0.8,t.black));
}

module.exports=function materials(add) {
  buildingStone(add);
  minerals(add);
  for(const [key,color,opacity] of [
    ['window_glass','566472',0.18],['panzerglass','3a4449',0.38],['stone_decoration/slag_glass','664f3f',0.94],
    ['stone_decoration/insulating_glass','128959',0.78],['stone_decoration/duroplast','bf6823',0.75]
  ])add(key,t=>t.opacity(opacity,t.satin(0,0,16,16,color))+t.rim(0,0,16,16,t.shade(color,21),7)+
    t.facet([[2,6],[2,4.8],[4.5,2],[5.6,2]],'daf3ff',0.69)+t.facet([[4,6],[5.6,3.8],[4,4.8]],'eef7ff',0.79)+
    t.facet([[12,14],[14,11],[14,12.8]],'d0e7ee',0.55),'translucent');
  add('cushion',t=>t.use('textile')({fabric:'canvas',color:'ead1b1',depth:9,density:6}));
  add('stripcurtain',t=>t.ribs(0,0,16,16,4,'d7b591'));
  add('wire',t=>t.ribs(0,0,16,16,4,'d8d8d8'));
};
