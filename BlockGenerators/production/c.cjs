'use strict';
const {shade,polygon,rectangle,move,turn,bevel}=require('../core.cjs');

function plate(use,color,rim=13,studs=1,depth=22) {
  return rectangle(0,0,128,128,color)+use('panel')({color,depth,rim,studs,shine:0.045,corner:9});
}
function light(x,y,size,color) {
  return bevel(x-size/2-2,y-size/2-2,size+4,size+4,size*0.32,2,'302938',-25)+
    bevel(x-size/2,y-size/2,size,size,size*0.29,size*0.27,color,42);
}
function stripes(y) {
  let body=rectangle(0,y,128,15,'251f25');
  for(let x=-2;x<128;x+=16)body+=polygon([[x,y],[x+8,y],[x+12,y+15],[x+4,y+15]],'e9a73c');
  return body;
}
function grille(x,y,w,h,count,lit=false) {
  let body=bevel(x,y,w,h,5,3,'27252c',-25);
  const pitch=(h-8)/count;
  for(let i=0;i<count;i++) {
    const v=y+i*pitch+4;
    body+=bevel(x+5,v,w-10,pitch*0.78,2,1.8,lit?'29c8ab':'555660',22);
  }
  return body;
}

// Each face and its separate emissive pass share the same set of strokes.
const runes={
  acceleration:['47c3ef','M24 41L43 36 47 21M43 36L40 68 27 98M43 36L88 32 101 24M52 86L74 56 96 88M74 56L95 52'],
  capacity:['e59525','M24 27L43 50 66 42 85 48 104 23M43 50L61 72 85 48M27 87L61 72 99 87 82 102 43 100Z'],
  capacity_augmented:['bc302a','M28 27L91 25 98 43 31 47ZM47 46L43 100 76 96M49 70L80 62 97 65'],
  charging:['56b789','M23 36L40 43 47 26 64 36 84 23 102 39M41 43L46 72 30 95M84 28L77 71 97 93M44 73L78 70'],
  dislocation:['4a67de','M30 103L37 49 64 24 92 48 98 100M45 83L66 51 68 76 93 74'],
  efficiency:['cc5a9c','M21 39L40 24 57 33 45 82 32 96M54 51L74 28 94 37 103 60 86 91 72 102'],
  orb:['33d6c7','M25 53L45 27 73 23 100 46 102 78 80 103 50 99 26 80Z'],
  sacrifice:['c92e2a','M23 47L51 43 67 21 89 43 106 49M67 21L70 89 48 104 39 93'],
  sacrifice_self:['ebc72f','M21 25L41 65 28 85 47 91M37 54L61 29 91 44 100 77M45 67L76 62 95 88 58 103'],
  speed:['9bd0d9','M22 53L37 33 55 24M26 87L54 53 88 28 103 34M51 99L88 60M86 96L102 74'],
  fire:['f24b30','M27 88L61 29 98 90Z'],
  water:['53b4f1','M26 38L98 35 68 96Z'],
  earth:['70cc4c','M26 38L98 35 68 96ZM34 58L93 55'],
  air:['e6d356','M27 88L61 29 98 90ZM30 67L94 64'],
  tenebrae:['cd67ca','M28 90L39 36 85 30 92 85 51 92 50 54 70 56 74 72M86 34L101 21'],
  deus:['ef9438','M28 95L37 34 84 29 96 91 55 91 51 55 73 53 72 74M85 31L101 24']
};
function rune(use,name) {
  const elevated=name.startsWith('rune_2_');
  const kind=name.replace(/^rune_(2_)?/,'').replace(/_e$|_ritual_stone$/,'');
  const [color,path]=runes[kind]||[];
  const stroke=(width,tone)=>'<path d="'+path+'" fill="none" stroke="#'+tone+
    '" stroke-linejoin="bevel" stroke-width="'+width+'"/>';
  const mark=path?stroke(10,color)+move(-1,-2,stroke(4,shade(color,50))):'';
  if(name.endsWith('_e'))return mark;
  const base=plate(use,elevated?'582c30':'575256',14,0);
  if(!path&&name==='master_ritual_stone')return base+bevel(18,18,92,92,29,5,'49434b',19);
  if(!path&&name==='ritual_stone')return base+bevel(32,32,64,64,7,5,'49434b',-19);
  return path?base+move(1,2,stroke(16,'2e2129'))+mark:base;
}
function dungeon(use,name,color) {
  const variant=name.match(/_(st|c|d|v)$/)?.[1];
  const detail=name.slice(8).replace(/_(st|c|d|v)$/,'');
  const lamp={st:'9865ff',c:'aff175',d:'ffaf54',v:'ff5464'}[variant]||'67ffeb';
  if(detail.includes('brick')||detail.startsWith('tile')) {
    const tile=detail.startsWith('tile');
    const small=detail==='smallbrick';
    const seed=(detail.startsWith('regular')?139:137)+(Number(detail.at(-1))||0);
    const cracks=detail.includes('cracked');
    const body=use('masonry')({color,seed,mortar:shade(color,-43),rows:small?4:2,columns:small||tile?2:1,
      stagger:tile?0:0.5,edge:5,cracks:cracks?0.88:0,chipping:0.88,bounded:true});
    // Wrapped bricks can repeat a crack at both sides. Share its clip definition within the face.
    if(cracks) {
      const clips=new Set();
      return body.replace(/<defs><clipPath id="cut[0-9]+">.*?<\/clipPath><\/defs>/g,definition=>{
        if(clips.has(definition))return '';
        clips.add(definition);
        return definition;
      });
    }
    return detail==='tilespecial'?body+[32,96].map(x=>light(x,32,14,lamp)+light(x,96,14,lamp)).join(''):body;
  }
  const base=use('rock')({color,depth:17,seed:91});
  if(detail.startsWith('pillar')) {
    if(detail==='pillarheart')return base+bevel(14,12,100,104,14,7,color,-29);
    let body=base;
    for(const x of [18,56,94])body+=rectangle(x,0,17,128,shade(color,-38))+
      rectangle(x+17,0,5,128,shade(color,28));
    if(detail==='pillartop'||detail==='pillarbottom') {
      const y=detail==='pillartop'?0:97;
      body+=bevel(0,y,128,31,0,5,color,30);
    }
    if(detail==='pillarspecial')for(let i=0;i<5;i++)body+=light(64,14+i*25,12,lamp);
    return body;
  }
  if(detail==='stone')return base;
  if(detail==='metal'||detail==='polished')return plate(use,color,10,0,detail==='metal'?25:10);
  if(detail==='ore')return use('ore')({host:base,color:lamp,glint:'e2fffa',aspect:0.77});
  if(detail.startsWith('eye'))return base+bevel(24,24,80,80,25,8,color,-29)+
    light(64,64,44,detail.endsWith('inert')?'706d76':lamp);
  if(detail==='spike_trap')return base+light(64,64,26,'211f24')+
    [0,90,180,270].map(a=>turn(a,light(24,24,26,'211f24'))).join('');
  if(detail==='emitter')return base+light(64,64,89,lamp)+bevel(33,33,62,62,23,5,color,-24);
}
function power(use,tile,name) {
  const levels={starter:'a3a2a3',basic:'6596ad',hardened:'c4a271',blazing:'e9821d',spirited:'46d536',
    niotic:'20d2f1',nitro:'e52b31',creative:'bd6ee6'};
  const tier=name.split('_').find(word=>levels[word]);
  const dye=levels[tier];
  if(name.includes('uraninite_ore')) {
    const host=tile(name.startsWith('deepslate')?'deepslate':'stone');
    const poor=name.endsWith('poor'),dense=name.endsWith('dense');
    return use('ore')({host,color:'20ac62',glint:'9fffc8',count:poor?4:dense?14:8,scale:poor?0.73:dense?1.13:1});
  }
  if(name.startsWith('solar_panel_')&&name.endsWith('_top')) {
    let body=rectangle(0,0,128,128,'151c2b');
    const size=name.includes('starter')?64:32;
    for(let y=0;y<128;y+=size)for(let x=0;x<128;x+=size)body+=bevel(x+1,y+1,size-2,size-2,2,2,'0a1327',14);
    return body+polygon([[14,128],[94,0],[124,0],[44,128]],'859fee',0.08);
  }
  if(!dye)return;
  if(name.startsWith('solar_panel_'))return plate(use,'25272c',21,0)+
    [0,90,180,270].map(a=>turn(a,light(31,31,10,dye))).join('');
  if(name.startsWith('energy_cell_')||/^thermo_generator_\w+_top$/.test(name)) {
    const hot=name.startsWith('thermo');
    const face=plate(use,'242731',15,0)+bevel(25,25,78,78,22,7,hot?shade(dye,-49):'32343e',-24);
    return face+light(64,64,hot?49:26,dye)+[0,90,180,270].map(a=>turn(a,light(19,19,8,dye))).join('');
  }
}
function strip(count,animation,frame) {
  let body='';
  for(let i=0;i<count;i++)body+=move(0,128*i,frame(i));
  return {body,w:128,h:128*count,mcmeta:{animation}};
}

function field() {
  // Share every edge once and keep the two endpoint widths equal across adjacent tiles.
  return strip(24,{frametime:1},index=>{
    const phase=index*Math.PI/12;
    const cycle=0.47+0.18*Math.cos(phase);
    const cell='M21 0H64L85 64 64 128H21L0 64ZM85 64H128M128 64L149 0M128 64L149 128M-43 64H0';
    const stroke=(d,w,a)=>'<path d="'+d+'" fill="none" stroke="#f5fdff" stroke-linejoin="bevel" stroke-width="'+
      w+'" opacity="'+a+'"/>';
    let body=rectangle(0,0,128,128,'cbe5ec',0.1)+stroke(cell,15,cycle*0.34)+stroke(cell,5,cycle);
    for(let i=0;i<8;i++)body+=rectangle(0,8+16*i,128,2,'ddfaff',0.12+0.075*Math.sin(i*0.785+phase));
    return '<svg width="128" height="128" overflow="hidden">'+body+'</svg>';
  });
}
function requester(use,active) {
  function frame(i) {
    let body=plate(use,'a6a8b6',17,0);
    for(let y=0;y<3;y++)for(let x=0;x<3;x++) {
      const color=active?shade('e670da',i*30+(2-y)*6):'494862';
      body+=light(36+x*28,36+y*28,23,color);
    }
    return body;
  }
  return active?strip(2,{interpolate:true,frames:[{index:0,time:16},{index:1,time:2}]},frame):frame(0);
}
const machines={
  cnc_lathe:{front:[7,2,[0,1,2,3,4,5,4,3,6,3,1,0,0]],color:'52ba9c'},
  cnc_rolling_mill:{front:[4,4,[0,1,2,3]],side:[4,4,[0,1,2,3]],color:'6cafcc'},
  cnc_stamper:{front:[7,3,[0,1,2,3,4,5,6,5,4,2,0,0]],side:[3,3,[0,0,0,0,0,1,2,1,0,0,0,0]],color:'c79355'}
};
function machine(use,key) {
  const [,machine,face]=key.split('/');
  const code=machines[machine];
  if(!code)return;
  const [base,state]=face.split('_');
  if(!['front','side'].includes(base))return;
  const active=state==='active';
  const cycle=code[base];
  function frame(i) {
    const shift=active?i*21/(cycle[0]-1):0;
    let body=plate(use,'52515a',12)+bevel(21,23,86,80,7,5,'272631',-28);
    if(base==='side')body+=grille(27,33,74,55,5)+bevel(32+shift,31,14,60,3,3,code.color);
    else {
      body+=light(42,46,24,active?shade(code.color,35+shift):shade(code.color,-37))+grille(30,66,25,28,3);
      if(machine==='cnc_rolling_mill') {
        for(let x=65;x<=85;x+=20)body+=bevel(x,32,16,62,7,4,'797786')+rectangle(x,45+shift,16,9,code.color);
      } else if(machine==='cnc_lathe') {
        body+=bevel(64,46,36,26,4,4,'909096')+bevel(68+shift,36,10,46,2,3,'63616b');
      } else body+=bevel(65,83,35,10,2,3,'767583')+bevel(75,29,14,21+shift,1,2,'8d8d92')+
        bevel(65,47+shift,35,13,3,3,code.color);
    }
    return body;
  }
  return active?strip(cycle[0],{frametime:cycle[1],frames:cycle[2]},frame):frame(0);
}
function terminal(use,ns,name) {
  const computer=ns==='redstone_computer';
  const bank=name.includes('bank');
  const creative=name.includes('creative');
  const color=computer?'38373c':creative?'78588b':bank?'736961':'996339';
  const light=computer?'57ee53':creative?'98ec57':name.includes('salepoint')?'ff8061':'ff7193';
  let body=plate(use,color,11,1)+bevel(20,21,88,62,7,6,'191726',-26);
  for(let i=0;i<3;i++) {
    body+=bevel(31,32+i*16,[43,63,34][i],8,2,2,light);
    if(!i)body+=bevel(79,32,16,8,2,2,light);
  }
  return body+bevel(29,91,70,10,2,3,'292732',-20)+rectangle(57,94,32,4,light);
}
function plateOre(use,tile,name) {
  const host=name.endsWith('end')?tile('stone',{color:'d8ce97'}):
    name.endsWith('nether')?tile('stone',{color:'78332d'}):tile('stone');
  return use('ore')({host,seed:393,color:'aceeed',glint:'f4fffc',aspect:0.66,count:10,tilt:40});
}
function signal(use,name) {
  const inward=name==='attractor'||name==='oneways';
  const color=inward?'62cd44':'e94333';
  const clear=name.startsWith('oneway')||name==='sideone';
  let body=clear?'':plate(use,'737373',10,0);
  for(const angle of [0,90,180,270]) {
    if(clear)body+=turn(angle,polygon([[0,0],[49,0],[49,6],[7,6],[7,39],[0,39]],'c7e4e6'));
    if(name.startsWith('side'))continue;
    const arrow=inward?[[44,23],[48,48],[23,44],[29,38],[13,22],[22,13],[38,29]]:
      [[20,44],[16,16],[44,20],[38,26],[53,41],[43,52],[26,38]];
    body+=turn(angle,move(1,3,polygon(arrow,'311e23'))+polygon(arrow,color)+
      polygon(arrow.slice(0,3),shade(color,31)));
  }
  return body;
}

module.exports=function faces({use,tile},{ns,key,solid,color,sheet}) {
  const name=key.split('/').at(-1);
  if(ns==='mekmm'&&key.startsWith('block/cnc_'))return machine(use,key);
  if(ns==='merequester')return requester(use,name==='requester_active');
  if(ns==='mffs'&&name==='force_field')return field();
  if(ns==='powah'&&name.startsWith('ender_cell_')&&name!=='ender_cell_core') {
    const cell=power(use,tile,name.replace('ender','energy'));
    return strip(4,{interpolate:true,frametime:25,frames:[0,1,2,3]},i=>cell+
      [0,90,180,270].map(a=>turn(a,bevel(29+16*i,7,14,5,1,1,'39dbbe'))).join(''));
  }
  if(sheet)return;
  if(ns==='restrictions')return signal(use,name);
  if(ns==='relics')return '<g opacity="'+140/255+'">'+use('rock')({color:'301f39',depth:22,
    seed:63,count:9})+'</g>';
  if(ns==='neovitae'&&(/ritual_stone$/.test(name)||name.startsWith('rune_')))return rune(use,name);
  if(!solid)return;
  if(ns==='neovitae'&&name.startsWith('dungeon_'))return dungeon(use,name,color);
  if(ns==='powah')return power(use,tile,name);
  if(ns==='mysticalagriculture'&&name.endsWith('_block')&&name!=='witherproof_block') {
    if(name.endsWith('ingot_block'))return use('masonry')({rows:4,columns:1,color,depth:28,stagger:0,
      bounded:true,mortar:shade(color,-33),joint:0.8,chipping:0.2,bend:0.13,edge:5});
    if(name.endsWith('gemstone_block'))return plate(use,color,16,0,37);
    return use('rock')({seed:43,color,openPlanes:false,depth:21,variation:25,count:13});
  }
  if(ns==='mffs') {
    const base=plate(use,'504f50',13);
    const active=name.endsWith('_active');
    if(name.includes('side'))return base+grille(21,71,36,36,4,active)+grille(71,71,36,36,4,active)+
      light(64,44,23,active?'ff3934':'483c3e');
    if(name.includes('vertical'))return base+light(64,64,69,active?'28b8ff':'34333a');
    return base;
  }
  if(ns==='redstone_computer'||(ns==='numismatics'&&/terminal_front|register_face|salepoint_face/.test(name))) {
    return terminal(use,ns,name);
  }
  if(ns==='numismatics'&&name.includes('depositor_slot')) {
    const brass=name.startsWith('brass');
    const trim=brass?'d69b57':'8a897f';
    const locked=name.endsWith('_locked');
    return plate(use,color,11)+bevel(39,18,50,92,16,6,trim,33)+bevel(49,26,30,76,11,5,locked?trim:'251e1c',-28);
  }
  if(ns==='rangedpumps') {
    const top=name.endsWith('top');
    const base=plate(use,'25263b',13,1,15);
    if(name.endsWith('side'))return base+polygon([[29,58],[64,22],[99,58],[77,56],[74,108],
      [53,108],[51,56]],'175478')+polygon([[29,58],[64,22],[64,46],[51,56]],'367090');
    return base+light(64,top?77:64,top?51:37,'22628b')+
      (top?stripes(21):'');
  }
  if(ns==='rftoolsbase') {
    if(name.startsWith('dimensionalshard_'))return plateOre(use,tile,name);
    if(name.startsWith('machine')||name==='top')return plate(use,color,13,0)+
      (name==='machinesidec'?bevel(17,17,94,94,8,5,'755572'):'')+
      (name.includes('side')?grille(26,25,76,78,4):'');
    if(name==='infuser')return plate(use,'484854')+[0,90,180,270].map(angle=>
      turn(angle,light(39,39,29,'82d6dc'))).join('');
  }
};
