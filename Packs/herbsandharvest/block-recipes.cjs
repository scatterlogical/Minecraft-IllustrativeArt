// Herbs and Harvest 1.21.1-24. Coordinates are in 128px units except for the packed plate and jar maps.
'use strict';
const entries=[];
module.exports=entries;
const service=require('./service.cjs');
function add(key,draw,checks={}) {
  const models=service[key];
  const render=models?c=>{
    const art=draw(c);
    return typeof art==='string'?{body:art,models}:{...art,models};
  }:draw;
  entries.push({key:'block/'+key,alpha:'opaque',draw:render,...checks});
}
const cut=(key,draw,checks={})=>add(key,draw,{alpha:'cutout',...checks});
const across={repeat:['x','y']};
const size=(c,body,scale)=>({w:128*scale,h:128*scale,body:c.use('core').group('scale('+scale+')',body)});
function grow(prefix,count,draw) {
  for(let stage=0;stage<count;stage++)cut(prefix+'_stage'+stage,c=>draw(c,stage));
}

// Herbs in a pot are the same full-grown species on crossed quads.
const herbs={
  basil:{green:'537d20',habit:'ovate',flower:'e2eccc',heads:1,height:104},
  bay_leaf:{green:'43692f',habit:'lance',heads:3,spread:28,height:91},
  chive:{green:'427440',habit:'chives',flower:'a74094'},
  cilantro:{green:'60882a',habit:'curly',heads:3,height:109},
  dill:{green:'92a344',habit:'feather',flower:'f5d938',height:110},
  lemongrass:{green:'9eaa5a',habit:'grass'},
  mint:{green:'59a627',stem:'733947',habit:'lobed',heads:3,height:100},
  mustard:{green:'546c24',habit:'lobed',flower:'f6d93b',heads:1,height:113},
  oregano:{green:'62813a',stem:'645539',habit:'round',flower:'ccafe4',heads:5,spread:18},
  parsley:{green:'637924',habit:'curly',heads:3,height:87,spread:26},
  peppercorn:{green:'628528',stem:'78552c',habit:'round',pepper:true,heads:3,height:92},
  rosemary:{green:'356444',habit:'needle',flower:'748add',heads:5,spread:19,height:111},
  sage:{green:'709872',habit:'ovate',flower:'b296e1',heads:1,height:112},
  thyme:{green:'688036',stem:'725630',habit:'round',flower:'d657ab',heads:5,spread:21,height:93}
};
for(const [name,profile] of Object.entries(herbs)) {
  grow(name+'_herb',4,(c,a)=>c.use('pilot/sprig').herb(a,profile));
  cut('placeable_'+name+'_herb',c=>c.use('pilot/sprig').herb(3,profile));
}

const crops=c=>c.use('pilot/allotment');
grow('asparagus_crop',4,(c,a)=>c.use('pilot/sprig').blades(a,'688637',false,'spears'));
grow('pineapple_crop',4,(c,a)=>crops(c).pineapple(a));
grow('corn_crop',13,(c,a)=>crops(c).corn(a));
for(const kind of ['cabbage','broccoli','cauliflower','lettuce']) {
  grow(kind+'_crop',4,(c,a)=>crops(c).brassica(kind,a));
}
const grain={barley:['759837','d8b548'],rice:['407442','c58342'],oats:['49723b','d6b377'],rye:['318971','9c723e']};
for(const [kind,palette] of Object.entries(grain))grow(kind+'_crop',4,(c,a)=>crops(c).cereal(kind,a,...palette));
const roots={
  onion:['265e40','a3354b'],garlic:['65952d','eeeacb'],turmeric:['72a632','e5bb2a'],ginger:['519827','d3b275'],
  sweet_potato:['68a324','c08139'],radish:['67af34','c73656'],turnip:['357934','a43a64'],celery:['52912c']
};
for(const [kind,palette] of Object.entries(roots))grow(kind+'_crop',4,(c,a)=>crops(c).roots(kind,a,...palette));
const vines={
  tomato:['397039','d3291a','f9dc71'],pea:['2e6848','77b627','efe8f5'],eggplant:['316037','491c51','dbc4ed'],
  blackberry:['418638','33224c','f4e4f2'],raspberry:['599527','b11835','f7dad5'],blueberry:['346837','3648a0','eadcf8'],
  strawberry:['487428','d6291b','fff9ed'],green_bean:['236344','4b9129','f8dee4'],peanut:['669822','ffd527','f3c727'],
  cucumber:['629024','255629','ffb92a'],pinto:['4a9a39','d4bd7f','efccdd'],green_pepper:['4a8e39','8abc29','eee29e'],
  squash:['53942d','e58a21','f3a728'],zucchini:['388250','548a24','f6b232']
};
for(const [kind,palette] of Object.entries(vines)) {
  const tall=['pea','tomato','eggplant'].includes(kind);
  grow(kind+'_crop',tall?13:4,(c,a)=>crops(c).climber(kind,a,...palette,tall));
}

const orchard=c=>c.use('pilot/orchard');
const fruits={
  avocado:['548829','528029'],cherry:['c81830','4a7b23'],lemon:['ffcd20','54862a'],lime:['89c42f','4a8724'],
  orange:['f77719','649b36'],peach:['ec8252','628f3e'],pear:['adbb32','4d812b'],plum:['962576','357231']
};
for(const [i,[kind,[color,green]]] of Object.entries(fruits).entries()) {
  cut(kind+'_fruit_sapling',c=>orchard(c).tree(kind,32+i,color,green));
  grow(kind+'_fruit',3,(c,a)=>orchard(c).harvest(kind,color,a));
}
for(const [path,seed] of [['fruit_leaves',27],['leaves/oak_leaves',39]]) {
  cut(path,c=>c.use('foliage')({color:'37671e',density:4,size:path==='fruit_leaves'?0.98:0.84,seed}),across);
}
for(const [suffix,ripe,twin,seed] of [['',false,false,3],['_full',true,false,3],['_plant',false,true,7],
  ['_plant_full',true,true,9],['_plant_empty',false,true,9]]) {
  cut('grape_vine'+suffix,c=>orchard(c).vine(ripe,twin,seed),{repeat:['y']});
}
for(const side of ['top','bottom'])cut('thistle_'+side,c=>orchard(c).thistle(side==='top'));

const tree='tree/cinnamon/cinnamon_';
const bark=['stripped_cinnamon_bark','cinnamon_bark_1','cinnamon_bark_2','cinnamon_bark'];
for(const [i,key] of bark.entries()) {
  const color=['bd8946','a46e3c','895629','604125'][i];
  add('tree/cinnamon/'+key,c=>c.use('timber')({bark:true,color,seed:14,boards:8,depth:8+5*i}),across);
}
const canopy=c=>c.use('foliage')({color:'42621b',form:'broad',density:6,size:0.93,seed:89});
add(tree+'top',c=>c.use('surface').fill('1e4613')+canopy(c),across);
cut(tree+'leaves_side',c=>{
  const {move}=c.use('core'),{within}=c.use('pilot/flux');
  const curtain=c.use('surface').fill('22400c');
  const row=within(curtain,[[0,0,128,44]])+within(move(0,-63,canopy(c)),[[0,0,128,79]]);
  return {w:256,h:256,body:c.sheet([[row,row],[row,row]]).body};
});
cut(tree+'sapling',c=>{
  const {inset,within}=c.use('pilot/flux');
  const stem=c.use('surface').fill('386325');
  return within(stem,[[0,0,16,16],[40,19,48,22],[32,67,64,19]])+
    within(inset(32,16,64,112,canopy(c)),[[40,16,48,40],[32,64,64,37]]);
});

const creamery=c=>c.use('pilot/creamery');
add('basket/basketweave',c=>creamery(c).basket('a47b48'),across);
add('basket/basketweave2',c=>creamery(c).basket('977044'),across);
for(const name of ['top','bottom','inner','side']) {
  const action=['top','bottom'].includes(name)?cut:add;
  action('cauldron/cauldron_'+name+'_hot',c=>creamery(c).cauldron(name,true));
}
add('cauldron/cauldron_side',c=>creamery(c).cauldron('side',false));
cut('cauldron/pan_bottom',c=>creamery(c).cauldron('pan',false));
for(const part of ['top','bottom','side','top_open','barrel','stick','dairy']) {
  const key='churn/'+(['top','bottom','side','top_open'].includes(part)?'churn_':'')+part;
  const action=part==='top_open'?cut:add;
  action(key,c=>part==='stick'?size(c,creamery(c).churn(part),2):creamery(c).churn(part));
}

const wheels={
  cheddar:['cc7225','ffbd3c','d89459'],gouda:['943b19','da8d2a','e1a75b'],
  parmesan:['ce912d','f8d159','d89655'],swiss:['d1a554','ffdf60','e1ad59']
};
for(const [kind,[rind,inside,young]] of Object.entries(wheels)) {
  for(const part of ['side','top']) {
    const face=kind+(part==='top'?'_top':'');
    cut('cheese/aged_'+face,c=>creamery(c).cheese(rind,inside,part));
    cut('cheese/raw_'+face,c=>creamery(c).cheese(young,c.use('core').shade(young,35),part));
  }
}
cut('cheese/aged_swiss_inside',c=>creamery(c).cheese('dfa354','ffe564','inside',false,true));
const soft={
  caravane:['d3c39e','f4efe0'],chevre:['e3daa0','fcf9d9'],feta:['becfcb','f6f4e5'],ricotta:['ddd8c6','fffefa']
};
for(const [name,palette] of Object.entries(soft))cut('cheese/'+name,c=>creamery(c).cheese(...palette,'side',name));
cut('cheese/caravane_scoop',c=>creamery(c).scoop());
add('cheese/cauldron_states/milk',c=>size(c,c.use('pilot/dairy').milk(),2));
function loop(c,n,paint,animation={frametime:2}) {
  const grid=c.sheet(Array.from({length:n},(_,index)=>[paint(index/n)]));
  return {...grid,mcmeta:{animation}};
}
for(const [degree,name] of ['cream','curdling','curds'].entries()) {
  const frames=Array.from({length:38},(_,i)=>i<20?i:38-i);
  add('cheese/cauldron_states/'+name,c=>loop(c,20,t=>creamery(c).curd(t,degree),{frametime:2,frames}),
    {composition:true});
}
for(const prefix of ['salt_basin/',''])for(const light of [false,true]) {
  add(prefix+(light?'water_still_light':'water_still'),c=>loop(c,32,phase=>c.use('fluid')({
    color:light?'84a5d7':'396ac2',glow:light?'dae7fb':'7bbdf8',bubbles:5,bands:3,seed:71,phase,depth:9,opacity:180/255
  })),{composition:true,alpha:'translucent'});
}

// Shared quarter-pie recipes also appear on Herbs and Harvest's Farmer's Delight cake stands.
for(const kind of ['apple_pie','chocolate_pie','sweet_berry_cheesecake']) {
  for(const part of ['top','inner'])cut('fd_textures/'+kind+'_'+part,c=>c.use('pilot/feast').pastry(kind,part));
}
for(const part of ['bottom','side'])cut('fd_textures/pie_'+part,c=>c.use('pilot/feast').pastry(null,part));

const cruet=c=>c.use('pilot/cruet');
const seasonings={
  ground_cinnamon:['Cinnamon','995637','694020'],ground_peppercorn:['Pepper','4e443c','232121'],
  ground_ginger:['Ginger','c9ab68','a98549'],ground_turmeric:['Turmeric','dcb626','eddd31'],
  minced_garlic:['Minced Garlic','dacc98','b59867'],minced_onion:['Minced Onion','dfdec4','b6ae94'],
  sugar:['Sugar','f4f3f5','bbb5d3'],salt:['Salt','e4eff0','a9bec8']
};
for(const [name,{green,flower}] of Object.entries(herbs)) {
  if(name==='peppercorn')continue;
  const title={bay_leaf:'Bay Leaves',chive:'Chives'}[name]||name;
  seasonings['chopped_'+name]=[title,green,flower||'acc573'];
}
for(const [i,[key,[name,color,hint]]] of Object.entries(seasonings).entries()) {
  const type=key.split('_')[0];
  add(key+'_block',c=>cruet(c).spice(color,hint,32+i,type),across);
  add(key+'_label',c=>cruet(c).label(name,type,color,hint,herbs[key.slice(8)]));
}
add('ground_blank_label',c=>cruet(c).label(''));
add('ground_flour_label',c=>cruet(c).label('Flour','ground','e4cb94','c6aa74'));
add('jars/cork',c=>cruet(c).spice('ccab73','a18255',19,'ground'),across);
add('jars/parchment',c=>cruet(c).label(''));
const sheer={alpha:'translucent'};
add('jars/jars',c=>size(c,cruet(c).jars(),2),sheer);
add('jars/cake_stand_lid',c=>c.use('surface').compose({body:cruet(c).pane(8,16,112,112,6)+
  c.use('core').rectangle(112,0,16,16,'a4c7d1'),opacity:0.72}),sheer);
add('jars/borderless_white_stained_glass',c=>{
  const pane=c.use('pilot/enamel').glaze(0,0,64,64,'edf6fa',0);
  return size(c,c.use('surface').compose({body:pane+c.use('core').move(64,64,pane),opacity:0.44}),2);
},sheer);

const drinks={apple:'e4bd51',berry:'930425',lemonade:'eed974',grape:'64063e',milk:'f7efde',orange:'f59e32',
  punch:'bd1526',water:'97b6de'};
for(const [name,color] of Object.entries(drinks))cut('service/juices/'+name,c=>cruet(c).juice(color));
for(const [key,style] of [['delftware_plate','delft'],['holiday_plate','holiday'],['plain_plate','delft'],
  ['quartz_block_bottom','quartz']])add('service/'+key,c=>size(c,cruet(c).porcelain(style),4));
add('service/plain_plate_bottom',c=>cruet(c).porcelain('base'));
add('service/plate_design',c=>cruet(c).porcelain('foot'));

const bakery=c=>c.use('pilot/bakery');
const cake=(name,draw)=>add('dessert/cake/'+name,c=>draw(bakery(c)));
cake('black_forest',b=>b.layers('572922','f0d4ac','941638'));
cake('carrot',b=>b.crumb('cb702a',['ef9931','ac4c27']));
cake('carrot_side',b=>b.layers('ca6520','ffdd99'));
cake('chocolate',b=>b.crumb('65362a'));
for(const [part,color] of [['chocolate_frosting','663022'],['cream_cheese_icing','efe1c2'],
  ['chocolate_frosting_top','42201a'],['vanilla_icing','f3ecdc'],['yellow_frosting','f1b949']]) {
  cake(part,b=>b.swirl(color));
}
cake('chocolate_frosting_side',b=>b.dripping('653128','42201a',66));
cake('pink_drip_frosting_side',b=>b.dripping('58302b','c64563'));
const rainbow=['d22465','6abd54','e7b124','dd7924','5970bb'];
cake('pink_drip_top',b=>b.crumb('c64675',rainbow));
cake('sprinkles_blobs',b=>b.crumb('fff2c1',rainbow));
cake('sprinkles_side',b=>b.dripping('f1e6cb','452019',64)+b.crumb('fff2c1',rainbow,21,true));
cake('sprinkles_top',b=>b.crumb('412120',rainbow));
cake('strawberry',b=>b.crumb('ec8e84',['da5a5a','f8babc']));
cake('strawberry_piped_side',b=>b.piped('f7babb'));
cake('strawberry_piping',b=>b.piped('ea7d86'));
cake('strawberry_side',b=>b.layers('f2a8a3','f6dec9','c32249'));
cake('yellow',b=>b.dripping('e9b646','582415',68));
cake('yellow_side',b=>b.layers('e8b64e','73331c'));
cake('yellow_top',b=>b.pastry('e9ad4a'));
cake('pineapple_top',b=>b.pastry('c78431'));
cut('dessert/cake/pineapple_side',c=>c.use('pilot/flux').within(bakery(c).layers('d99222','f4d472'),[[0,88,128,40]]));
cut('dessert/cake/rose',c=>bakery(c).flowers());
cut('dessert/cake/fruit',c=>bakery(c).garnish());
for(const [wood,color] of [['oak','bc985e'],['spruce','7b5c36']]) {
  add('dessert/cake/stripped_'+wood+'_log',c=>c.use('timber')({bark:true,color,depth:13,boards:8,seed:37}),across);
}
cut('dessert/cinnamon_roll',c=>bakery(c).roll());
cut('dessert/wrapper',c=>size(c,bakery(c).wrapper(),2));

const pie=(name,draw)=>add('dessert/pie/'+name,c=>draw(bakery(c)));
const fillings={apple:'e4b24a',blueberry:'701063',cherry:'a41637',peach:'de8947',chocolate:'562f28',lemon:'ffdb47',
  lime:'dee779',cinn_sauce:'7c4216',pineapple:'f7cc69',raspberry:'9d0f38'};
for(const [kind,color] of Object.entries(fillings))pie(kind,b=>b.filling(color,kind));
for(const kind of ['apple','cherry','blueberry','peach','lemon']) {
  const color=fillings[kind];
  pie(kind+'_side',b=>b.layers(color,kind==='lemon'?'ffeb76':'ca8a3b'));
  if(kind!=='lemon')pie(kind+'_top',b=>
    kind==='apple'||kind==='peach'?b.pastry('e9ae55'):b.filling(color,kind)+b.lattice());
}
for(const flavor of ['blueberry','raspberry',''])for(const part of ['top','side']) {
  const name=(flavor?flavor+'_':'')+'cheesecake'+(part==='top'?'_top':'');
  pie(name,b=>b.cheese(fillings[flavor],part));
}
pie('meringue',b=>b.swirl('efdec2'));
pie('crust_bottom',b=>b.crumb('b87940'));
pie('pie_bottom',b=>b.pastry('dc9e46'));
pie('pie_side',b=>b.layers('d59648','ecbc74'));
cut('dessert/pie/pear',c=>bakery(c).pear());
cut('dessert/pie/lattice',c=>bakery(c).lattice());
cut('dessert/pie/pie_top',c=>bakery(c).vents('e4a554'));
cut('dessert/pie/pie_top2',c=>bakery(c).vents('e6af5d'));
cut('dessert/pudding/holly_leaves',c=>bakery(c).holly());
const pudding=(key,draw)=>add('dessert/pudding/pudding_'+key,c=>draw(bakery(c)));
pudding('top',b=>b.crumb('8b6030',['5a3123','662226']));
pudding('bottom',b=>b.crumb('573312',['471622','71312c']));
pudding('side',b=>b.crumb('583119',['7b3822','41181e']));
pudding('inside',b=>b.layers('6e4326','bc6432','521524'));
pudding('icing',b=>b.dripping('572819','f8eac7',69));

const dinner=c=>c.use('pilot/supper');
const soups={
  beef_stew:['894623','beef potato carrot celery'],broccoli_cheddar:['ee9e32','broccoli cream broccoli'],
  chicken_dumplings:['e1c569','dumpling chicken celery'],chicken_noodle:['e5bf5f','chicken noodle carrot celery'],
  chicken_rice:['dbb551','rice chicken rice carrot rice'],corn_chowder:['ebbd65','corn carrot corn potato'],
  pea_ham_soup:['69912b','pea ham pea cream'],potato_soup:['e4b971','potato celery potato cream'],
  squash_soup:['e9a32b','cream cream basil'],tomato_soup:['cc4816','basil cream basil'],
  vegetable_soup:['aa4b1c','tomato carrot celery pea potato']
};
for(const [kind,[color,toppings]] of Object.entries(soups)) {
  add('soup/'+kind,c=>dinner(c).stew(color,toppings.split(' ')));
}
for(const [kind,tint] of [['beef','65321d'],['chicken','e7b45f'],['lamb','78442f'],['pork','a0684e']]) {
  const key='savory_pie/'+kind;
  add(key,c=>dinner(c).stew(tint,[kind,'pea',kind,'potato',kind,'carrot']));
  add(key+'_side',c=>dinner(c).stew(tint,[kind,'pea',kind,'carrot'])+c.use('hardware').strap(0,94,128,8,'d08a3e',24));
}
for(const kind of ['eggplant','lasagna'])for(const part of ['slice','side','top']) {
  const action=part==='top'?add:cut;
  action('dinner/'+kind+(part==='slice'?'':'_'+part),c=>dinner(c).bake(kind==='eggplant',part));
}
for(const kind of ['broccoli','carrot','green_bean','lemon','mashed_potatoes','squash','stuffing',
  'tomato','veg_medley']) {
  cut('dinner/'+kind,c=>dinner(c).garnish(kind));
}
for(const kind of ['ceasar','garden','caprese'])cut('dinner/'+kind,c=>dinner(c).salad(kind));
for(const kind of ['chicken_breast','meatloaf_slice','pot_roast_cut','wellington']) {
  cut('dinner/'+kind,c=>dinner(c).joint(kind));
}
add('dinner/meatloaf',c=>dinner(c).joint('meatloaf'));
add('dinner/hollandaise',c=>bakery(c).swirl('ebbc65'));
add('dinner/yogurt',c=>bakery(c).swirl('efe8d8'));
add('dinner/pizza_side',c=>dinner(c).pasta(true));
for(const kind of ['cheese_pizza','pepperoni_pizza','pizza']) {
  add('dinner/'+kind,c=>dinner(c).pasta(false,kind!=='cheese_pizza'));
}
cut('dinner/wellington_end',c=>c.use('pilot/flux').within(bakery(c).pastry('be7b2d'),[[40,24,32,8],[32,32,48,32]]));
add('dinner/wellington_side',c=>bakery(c).pastry('d59436'));
add('dinner/wellington_top',c=>bakery(c).pastry('cd8b35')+bakery(c).lattice());
add('noodles',c=>dinner(c).noodles());
for(const key of ['spaghetti','pasta']) {
  cut('dinner/'+key,c=>c.use('surface').compose({body:dinner(c).noodles()+c.use('composition/grove').fruit(76,59,
    key==='spaghetti'?'a42615':'e49e24',29),mask:'M4 76L43 23L102 16L124 61L94 101L28 110Z'}));
}
cut('tray/pepperoni',c=>dinner(c).salami(false)+c.use('core').rectangle(0,0,24,24,'361440')+
  c.use('pilot/orchard').bunch(12,0,'622778'));
cut('tray/salami',c=>dinner(c).salami(true));
