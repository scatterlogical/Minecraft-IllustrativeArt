'use strict';
const {native}=require('./pack.json');
const keys=require('../../Backlog/wave3c.json').dndecor.filter(k=>k.startsWith('block/')&&!native[k]);
const connected=require('./connected.cjs');
const equipment=require('./equipment.cjs');
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const shades={
  amber:'d8a234',aqua:'25b5cc',beige:'dbc397',black:'373442',blue:'374c9c',brown:'7d5139',
  coral:'d76556',cyan:'19898e',forest:'28563a',ginger:'ba5d37',gray:'676773',green:'537430',indigo:'493183',
  light_blue:'5ab5df',light_gray:'aaaca3',lime:'88c139',magenta:'a33fad',maroon:'813646',mint:'89d8b7',
  navy:'28355c',olive:'858642',orange:'e66b27',pink:'ed8ba6',purple:'79349c',red:'ad3136',rose:'bb4b5f',
  slate:'495b69',tan:'bc8c5a',teal:'267479',verdant:'4ba853',white:'e2e0db',yellow:'edbc32'
};
const metals={
  aluminum:'c4babe',andesite:'747876',brass:'cd9742',bronze:'b07444',cast_iron:'544e59',constantan:'c3754e',
  copper:'c87551',electrum:'e4ce72',gold:'ecbf30',industrial:'696572',invar:'aebfa6',iron:'b3b0af',
  lead:'566081',netherite:'504451',nickel:'c2b28a',platinum:'93d5e3',silver:'bfcee0',steel:'60707d',
  tarnished_gold:'947843',tin:'97b5c4',tungsten:'594c64',uranium:'87a549',wrought_iron:'777273',zinc:'909785',
  exposed_copper:'a97455',weathered_copper:'719078',oxidized_copper:'419885'
};
const minerals={
  amethyst:'9b68c9',asurine:'466789',basalt:'524e5b',blackstone:'483e46',calcite:'e6e1d4',crimsite:'8f3941',
  deepslate:'494853',diorite:'c1bcbb',dolomite:'e9ddcf',dripstone:'936b5c',gabbro:'aa6250',granite:'a66654',
  limestone:'dad1b5',netherrack:'743438',ochrum:'bc823e',packed_mud:'906954',scorchia:'513e44',scoria:'773d3a',
  stone:'847e85',tuff:'68695e',veridium:'549681',weathered_limestone:'afb19d'
};
const tone=(name,key)=>{
  const color=metals[name]||shades[name]||minerals[name];
  if(!color)throw Error('Missing swatch '+key+' '+name);
  return color;
};
const ink='4c4853';
function layoutOf(key) {
  if(!key.endsWith('_connected'))return null;
  if(key.includes('/layered/')||/beam\/(beam|beam_top_x)_/.test(key))return 'across';
  if(/beam_top_z|girder_pole_side|metal_support_side/.test(key))return 'vertical';
  if((/\/large_girder|\/sheet_metals|\/pillar\//.test(key))&&!key.endsWith('_top_connected'))return 'rectangle';
  return 'omni';
}
function belt(use,color,diagonal,scroll,offset) {
  // FullBeltRenderer scrolls by .375 or .5 of a 256-unit strip. Both advances span four treads.
  const {rectangle,move,shade}=use('core');
  const {bolt,strap}=use('hardware');
  const pitch=diagonal?24:32,h=scroll?256:128;
  const slat=strap(0,1,128,pitch-2,color,22)+bolt(9,pitch/2,4,'8d8572')+bolt(119,pitch/2,4,'8d8572');
  const body=rectangle(0,0,128,h,shade(color,-46))+
    repeat(Math.ceil(h/pitch)+1,i=>move(0,pitch*(i-(offset?.5:0)),slat));
  return {body,h};
}
function stone(use,key,name,layout) {
  const material=name.split('_cut')[0],color=tone(material,key);
  const f=use('decor/geometry'),m=f.ramp(color);
  if(/\/(pillar|cap|layered)\//.test(key))return connected(use,key,layout,color);
  if(name===material)return use('rock')({color,depth:15,openPlanes:true,count:21});
  const cut=(x,y,w,h,i)=>f.ashlar(m,x,y,w,h,i);
  const field=f.fill(m,1);
  if(name.endsWith('_cut'))return field+cut(0,0,128,128,5);
  if(name.endsWith('_polished'))return f.fill(m,3)+f.path(m,4,'M0 77L77 0H103L0 103Z M47 128L128 47V53L53 128Z');
  if(name.endsWith('_small_brick'))return f.pave(m,'running_bond');
  if(name.endsWith('_brick'))return field+cut(0,0,128,64,2)+cut(-64,64,128,64,3)+cut(64,64,128,64,3);
  if(name.endsWith('_slab'))return field+cut(0,0,128,64,4)+cut(0,64,128,64,1);
  if(name.endsWith('_basketweave'))return f.pave(m,'basket_weave_paving');
  if(name.endsWith('_bond'))return field+repeat(4,y=>y%2?
    repeat(5,x=>cut(32*x-16,y*32,32,32,4*y+x%4)):repeat(2,x=>cut(64*x,y*32,64,32,y+x)));
  if(name.endsWith('_herring'))return field+repeat(5,i=>repeat(5,j=>{
    const x=i-1,y=j-1,phase=(x+y+4)%4;
    if(phase===0)return cut(32*x,32*y,64,32,(x+4)%4);
    if(phase===2)return cut(32*x,32*y,32,64,(y+4)%4);
    return '';
  }));
  if(name.endsWith('_indented'))return field+cut(0,0,128,128,0)+f.plate(m,26,26,76,76,6,true);
  throw Error(key);
}
function sapling(use,bark) {
  const {polygon,move,shade,group}=use('core');
  const {ribbon}=use('ribbon').carving(73,.56);
  const sprig=nodes=>{
    const {band}=ribbon(nodes,13);
    return band(-1,1,shade(bark,-22))+band(-.7,.84,bark)+band(-.64,-.18,shade(bark,31));
  };
  const leaf=(x,y,angle,size,color)=>move(x,y,group('rotate('+angle+') scale('+size+')',
    polygon([[0,1],[-12,-9],[-15,-27],[-4,-40],[8,-36],[15,-22],[9,-8]],shade(color,-43))+
    polygon([[0,-3],[-10,-10],[-12,-26],[-4,-37],[7,-33],[12,-22],[7,-9]],color)+
    polygon([[0,-4],[-10,-10],[-11,-26],[-4,-36],[-1,-18]],shade(color,22))+
    polygon([[0,-1],[-4,-31],[1,-17]],shade(color,-23))));
  return sprig([[64,132,1],[69,103,.91],[58,73,.72],[66,31,.36]])+
    sprig([[67,105,.65],[82,81,.5],[99,76,.23]])+sprig([[61,76,.56],[40,63,.39],[31,49,.19]])+
    leaf(33,54,-48,.73,'376144')+leaf(38,60,9,.93,'2a623d')+leaf(65,46,-14,1.04,'427d4a')+
    leaf(63,49,51,.78,'337c50')+leaf(86,81,16,.79,'31533b')+leaf(95,78,61,.65,'49855c')+
    leaf(60,79,-67,.94,'376c45')+leaf(68,103,-71,.75,'2d553e');
}
function wood(use,species,name) {
  const [color,bark]={rose:['823839','3d262c'],rubber:['70676a','48404c'],smoked:['795438','49301f'],
    spirit:['4e3b52','29232e']}[species];
  const {bevel,shade,move,rectangle,polygon,turn}=use('core');
  const {bolt}=use('hardware');
  const timber=use('timber');
  if(name.endsWith('planks'))return timber({color,boards:4,depth:19,grain:2});
  if(name.endsWith('leaves'))return use('foliage')({color:'367749',size:.9,density:4});
  if(name.endsWith('sapling'))return sapling(use,bark);
  if(name.includes('_log')) {
    const end=name.endsWith('top'),peeled=name.startsWith('stripped');
    const grain=timber({color:end||peeled?color:bark,endgrain:end,bark:!end,depth:peeled?12:22,boards:7});
    return end?grain:turn(90,grain);
  }
  const trim=shade(color,-18);
  if(name.endsWith('door_side'))return repeat(4,i=>bevel(0,32*i,128,24,2,3,color));
  const trap=name.endsWith('trapdoor'),top=name.endsWith('door_top');
  if(!top&&!trap&&!name.endsWith('door_bottom'))throw Error(name);
  const brace=(x,y,w,h)=>bevel(x,y,w,h,2,2,trim,24);
  const rails=repeat(3,i=>brace(i*59,0,10,128))+brace(0,0,128,12)+brace(0,115,128,13);
  if(!top&&!trap)return timber({color,boards:4,angle:90})+rails+
    repeat(2,i=>bevel(i*60+12,17,45,92,4,4,color,-25));
  if(trap&&species==='smoked')return timber({color,boards:3})+
    repeat(4,i=>turn(90*i,brace(0,0,128,14)+bolt(8,9,4,'9e845a')));
  if(trap&&species==='rose')return repeat(4,i=>turn(90*i,brace(0,0,128,29)))+brace(23,57,83,13);
  const arch=repeat(2,i=>move(i*59,0,polygon([[8,12],[56,12],[56,38],[43,25],[27,23],[8,35]],color)));
  const sill=species==='spirit'?brace(8,66,110,42):species==='rubber'?'':brace(6,83,115,36);
  return rails+arch+sill;
}
function floor(use,color,name) {
  const {rectangle,shade,bevel,turn,polygon}=use('core');
  const {strap}=use('hardware');
  const f=use('decor/geometry');
  const base=rectangle(0,0,128,128,shade(color,-39));
  if(name==='iron'||name==='netherite')return base+f.repeatGrid(2,2,i=>turn(0,
    f.rot(i===0||i===3?90:0,strap(0,0,64,32,color,25)+strap(0,32,64,32,color,25),32)));
  if(name==='gold'||name==='zinc')return base+bevel(0,0,128,128,12,9,color,27)+
    bevel(25,25,78,78,10,5,color,-35)+polygon([[36,69],[67,35],[84,35],[36,83]],shade(color,28),.48);
  if(name.endsWith('copper')||name==='brass')return f.pave(f.ramp(color),'windmill_weave');
  return base+repeat(4,i=>strap(0,i*32,128,31,color,25));
}

function render({use},key) {
  const [,family,child,part]=key.split('/');
  const name=key.split('/').at(-1).replace(/_connected$/,'');
  const layout=layoutOf(key);
  const plain=key.replace(/_connected$/,'');
  const base=family==='base_textures';
  const text=base?name.replace(/^base_/,''):name;
  const metal=base?'999998':'999ca3';
  if(family==='containers'||family.startsWith('container_')) {
    const [,dye,face,size]=name.match(/^(.+)_(front|side|top|bottom)_(small|medium|large)$/);
    const color=dye==='container'?'535e76':tone(dye,key);
    return use('decor/topology').container(color,face,size,child==='vault');
  }
  if(family==='belt'||/^belt_(diagonal|scroll|offset)/.test(family)) {
    if(name.endsWith('casing'))return equipment(use,tone(name.split('_')[0],key),'casing');
    const dye=name.replace(/_(diagonal_)?scroll$/,'');
    const color=child?tone(dye,key):'554537';
    return belt(use,color,name.includes('diagonal'),name.endsWith('scroll'),name==='belt_offset');
  }
  if(family==='palettes'&&child==='stone_types')return stone(use,key,name,layout);
  if(family==='palettes'&&child==='wood_types')return wood(use,part,name);
  if(family==='beam') {
    if(['beam_side','beam_inner'].includes(name))return equipment(use,'585461',name);
    return connected(use,plain,layout,'524f5a');
  }
  if(name.endsWith('_floor')) {
    const id=name.slice(0,-6);
    return floor(use,base?metal:tone(id,key),id);
  }
  if(/catwalk/.test(name)) {
    const metalType=family==='catwalks'?tone(name.split('_catwalk')[0],key):metal;
    return connected(use,plain,layout,metalType);
  }
  if(family==='girders') {
    const color=tone(name,key);
    return child==='girder_pole_side'?connected(use,plain,layout,color):equipment(use,color,child);
  }
  if(/^metal_support_side|^diagonal_metal_support_top/.test(name))return connected(use,plain,layout,ink);
  const mounts=['diagonal_girder','metal_support','metal_support_top','diagonal_metal_support'];
  if(mounts.includes(name)||name==='breaker_switch'||name==='stepped_lever') {
    return equipment(use,ink,name==='stepped_lever'?'lever':name==='breaker_switch'?'breaker':name);
  }
  if(name.startsWith('ornate_'))return connected(use,plain,layout,name.includes('glass')?'84867e':'684b45');
  if(family==='sheet_metals'||family==='large_girders'||family==='dark_metal'||
     family==='small_deepslate_tiles'||family==='stone_metal') {
    const color=child?tone(name.replace(/_top$/,''),key):
      family==='sheet_metals'?metal:family==='stone_metal'?'515973':ink;
    return connected(use,plain,layout,color);
  }
  if(/^(sheet_metals|large_girder|dark_metal_plating|industrial_plating|small_deepslate_tiles|stone_metal)/.test(name)){
    const color=name.startsWith('sheet_metals')?metal:name.startsWith('stone_metal')?'515973':ink;
    return connected(use,plain,layout,color);
  }
  if(name==='zinc_checker_tiles')return connected(use,plain,layout,metals.zinc);
  if(name==='zinc_bricks'||name.startsWith('dark_metal_brick')) {
    const f=use('decor/geometry');
    return f.pave(f.ramp(name==='zinc_bricks'?metals.zinc:ink),'running_bond');
  }
  if(name.startsWith('dark_metal_block'))return connected(use,'block/dark_metal',null,ink);
  const machine=use('decor/machined');
  if(family==='boilers'||text.startsWith('boiler')) {
    const size=text.match(/_(large|medium|small)$/)?.[1]||'standard';
    return machine.boiler(family==='boilers'?tone(text.replace(/_(large|medium|small)$/,''),key):metal,size);
  }
  if(family==='lamps'||/^lamp(_lit)?$/.test(text)) {
    return machine.lamp(child?tone(name.replace(/_lit$/,''),key):metal,name.endsWith('_lit'));
  }
  if(family==='large_chains'||text==='large_chain')return machine.chain(family==='large_chains'?tone(name,key):metal);
  if(family==='bolts'||text==='bolt'||text==='nickel_bolt') {
    return equipment(use,family==='bolts'?tone(name,key):text==='nickel_bolt'?metals.nickel:metal,'bolt');
  }
  if(family==='frontlight')return equipment(use,child?tone(name,key):metal,'frontlight');
  if(family==='text_plates'||family==='text_plate')return equipment(use,child?tone(name,key):metal,'text');
  if(family==='display_boards')return equipment(use,child?tone(name,key):ink,'display');
  if(family.endsWith('cogwheel')) {
    return machine.cog(child?tone(name,key):ink,family.startsWith('large_'),family.includes('industrial'));
  }
  if(family==='flywheels')return machine.flywheel(child?tone(name,key):'995995');
  if(family==='fan_blades')return machine.fan(child?tone(name,key):'879399');
  if(family==='millstones')return machine.millstone(tone(name,key));
  if(family==='crushing_wheels') {
    const color=tone(child,key);
    const {rectangle,shade,bevel}=use('core');
    const {bolt,disk}=use('hardware');
    const rock=use('rock')({color,depth:17,count:20});
    if(name==='insert')return rock+disk(64,64,30,'7b573a',8)+disk(64,64,18,'322127',8,-26)+
      repeat(4,i=>use('core').turn(90*i,bolt(64,20,5,shade(color,24))));
    if(name==='plates')return rectangle(0,0,128,128,shade(color,-57))+
      use('surface').compose({body:rock,mask:'M0 0H56V128H0Z M120 0H128V128H120Z'})+
      bevel(0,1,56,6,1,1,color)+bevel(0,121,56,6,1,1,color);
  }
  throw Error('Missing DnDecor recipe '+key);
}
const lenses=[[1.5,1.5,6.5,6.5],[9.5,1.5,14.5,6.5],[1.5,9.5,6.5,14.5],[9.5,9.5,14.5,14.5]];
function alphaOf(key) {
  const [,family]=key.split('/');
  if(layoutOf(key)==='omni')return 'cutout';
  if(family.startsWith('container'))return key.endsWith('_small')?'opaque':'cutout';
  if(family==='palettes') {
    if(key.includes('ornate_'))return 'cutout';
    if(key.endsWith('smoked_trapdoor'))return 'opaque';
    return /(leaves|sapling|door_top|door_side|trapdoor)$/.test(key)?'cutout':'opaque';
  }
  if(family==='beam')return /_(side|inner)$/.test(key)?'cutout':'opaque';
  if(family.startsWith('belt'))return key.endsWith('_casing')?'cutout':'opaque';
  if(family.startsWith('metal_support'))return family==='metal_support_side'?'opaque':'cutout';
  if(family==='diagonal_metal_support_top'||key.endsWith('_floor')||family==='crushing_wheels')return 'opaque';
  const solid=/^(lamp|dark_metal|industrial_plating|large_girder|sheet_metal|stone_metal|small_deepslate_|zinc_)/;
  return solid.test(family)&&!family.endsWith('cogwheel')?'opaque':'cutout';
}
module.exports=keys.map(key=>({
  key,draw:render,alpha:alphaOf(key),
  ...(layoutOf(key)==='omni'?{layout:'Create',borders:true}:{}),
  ...(key.endsWith('_lit')?{state:{other:key.slice(0,-4),regions:lenses}}:{})
}));
