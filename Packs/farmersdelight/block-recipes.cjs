// Farmer's Delight 1.3.4. Materials for the placed block, including the separate serving and crop parts.
'use strict';
const entries=[];
const add=(name,draw,checks={})=>entries.push({key:'block/'+name,alpha:'opaque',draw,...checks});
const cut=(name,draw,checks={})=>add(name,draw,{alpha:'cutout',...checks});
const repeat={repeat:['x','y']};
const produce=c=>c.use('pilot/produce');
const fibre=c=>c.use('pilot/fibre');
const feast=c=>c.use('pilot/feast');
const cookware=c=>c.use('pilot/cookware');
const {woods}=require('../../BlockGenerators/pilot/pantry.cjs');

function doors(c,wood,open) {
  const {shell,chamber,panel,hinge,handle}=c.use('pilot/cabinet');
  const {strap}=c.use('hardware');
  const {style}=wood;
  let face=shell(wood);
  if(!open) {
    for(const x of [8,65]) {
      const low=['oak','jungle'].includes(style)&&wood.grain===90;
      const knob=low?x+27:x===8?51:77;
      face+=panel(wood,x,8,55,112)+handle(wood,knob,low?106:62,!low,low);
    }
    return face;
  }
  face+=chamber(wood,8,8,112,112);
  if(['louver','oak','crimson','warped','cherry','jungle'].includes(style)) {
    face+=strap(58,10,12,108,wood.color,18);
  }
  if(['birch','bamboo','jungle'].includes(style)||style==='oak'&&wood.grain===0) {
    face+=strap(9,58,110,12,wood.color,22);
  }
  if(style==='cherry')face+=strap(9,47,110,11,wood.color,23);
  if(style==='warped')face+=strap(9,44,52,10,wood.color,22)+strap(66,80,53,10,wood.color,22);
  if(style==='mangrove')for(const y of [42,81])face+=strap(9,y,110,10,wood.color,21);
  return face+hinge(wood,6,63)+hinge(wood,122,63);
}
for(const [species,wood] of Object.entries(woods)) {
  const root=species+'_cabinet_';
  add(root+'front',c=>doors(c,wood,false));
  add(root+'front_open',c=>doors(c,wood,true),{state:{other:'block/'+root+'front',regions:[[0,1,16,15]]}});
  for(const face of ['top','side'])add(root+face,c=>c.use('pilot/pantry').side(c,wood,face==='top'));
}

function crate(c,food,side) {
  const {bevel,rectangle}=c.use('core');
  const {strap,bolt}=c.use('hardware');
  let body=rectangle(0,0,128,128,'392111')+bevel(1,1,126,126,3,4,'85542c',24);
  if(food)body+=c.use('pilot/flux').within(rectangle(9,9,110,110,'382312')+produce(c).packed(food),
    [[10,10,108,108]]);
  else body+=c.use('pilot/flux').inset(8,8,112,112,c.use('timber')({color:'714524',boards:3}));
  if(side)for(const y of [37,72])body+=strap(10,y,108,15,'84502f',27);
  for(const x of [0,114])body+=strap(x,0,14,128,'674229',21);
  for(const y of [0,114])body+=strap(6,y,116,14,'83552f',24)+bolt(9,y+7,4,'64534b')+bolt(119,y+7,4,'64534b');
  return body;
}
for(const food of ['beetroot','tomato','potato','carrot','onion','cabbage']) {
  add(food+'_crate_top',c=>crate(c,food,false));
  add(food+'_crate_side',c=>crate(c,food,true));
}
add('crate_bottom',c=>crate(c,null,false));

function growth(kind,count,stage) {
  const prior=[];
  for(let age=0;age<count;age++) {
    const key=kind+'_stage'+age;
    cut(key,c=>stage(c,age),{distinct:[...prior]});
    prior.push('block/'+key);
  }
}
growth('cabbages',8,(c,i)=>produce(c).cabbage(i));
growth('onions',4,(c,i)=>produce(c).onions(i));
for(const type of ['red','brown'])growth(type+'_mushroom_colony',4,(c,i)=>produce(c).colony(i,type==='red'));
growth('rice',4,(c,i)=>produce(c).rice(i));
growth('rice_panicles',4,(c,i)=>produce(c).rice(i,true));
cut('rice_supporting',c=>produce(c).rice(4));
cut('wild_rice_bottom',c=>produce(c).rice(4,false,true));
cut('wild_rice_top',c=>produce(c).rice(3,true,true));
// BuddingTomatoBlock changes to a new vine before it can bear fruit.
growth('budding_tomatoes',4,(c,i)=>{
  const width=[51,68,88,103][i],height=[43,68,89,111][i];
  return c.use('pilot/flux').inset(64-width/2,128-height,width,height,produce(c).tomatoes(0,'bush',true));
});
for(const [prefix,type] of [['tomatoes','bush'],['tomatoes_old','old'],['tomatoes_on_rope','vine']]) {
  growth(prefix,4,(c,i)=>produce(c).tomatoes(i,type));
}
cut('wild_tomatoes',c=>c.use('composition/fieldcrops').flowering({age:4,color:'417c29',bushy:true,seed:372}));
cut('wild_beetroots',c=>c.use('composition/grove').fronds(14,'597c31')+produce(c).vegetable('beetroot',64,126,0,1.3));
cut('sandy_shrub',c=>{
  const {within,inset}=c.use('pilot/flux');
  const blades=c.use('vegetation')({color:'898741',seed:35,plant:'grass',density:15,stage:7});
  return within(inset(7,52,114,76,blades),[[7,52,114,76]]);
});
const flowers={carrots:['578739','f6f6e5'],onions:['668a2d','b971d3'],
  potatoes:['476e24','9747a8'],cabbages:['597931','f2da68']};
for(const [i,[crop,[color,petals]]] of Object.entries(flowers).entries()) {
  cut('wild_'+crop,c=>c.use('composition/fieldcrops').flowering({age:4,color,petals,heart:'dc8a21',seed:22+i}));
}

// The last compost stage breaks down into the same rich soil, with the litter disappearing progressively.
function rich(c) {
  return c.use('soil')({color:'562f20',count:14,seed:231,depth:16,pebbles:0});
}
add('rich_soil',rich,repeat);
for(let i=0;i<4;i++) {
  add('organic_compost_stage'+i,c=>rich(c)+c.use('surface').scatter(94,19-i*5,(roll,n)=>{
    const color=n%3?'936331':'dbb577';
    const size=0.65-i*0.095;
    return c.use('composition/grove').leaf(0,0,c.use('core').shade(color,-21*i),360*roll(),size);
  }),repeat);
}
for(const moisture of [0,1]) {
  add('rich_soil_farmland'+(moisture?'_moist':''),c=>c.use('granular')({
    color:'5d3520',seed:44,farmland:true,depth:19,stones:56,moisture
  }),repeat);
}
add('rich_soil_farmland_moist_side',c=>rich(c)+
  c.use('surface').path('M0 0H128V41L99 28L84 34L67 49L47 44L30 34L22 36L0 41Z','140607',0.48),{repeat:['x']});

for(const kind of ['bamboo','wooden'])for(const face of ['bottom','handle','side','top']) {
  (face==='bottom'?add:cut)(kind+'_basket_'+face,c=>fibre(c).basket(kind==='bamboo',face));
}
for(const face of ['bottom','side','side_tied','top']) {
  add('rice_bag_'+face,c=>fibre(c).sack(face==='side_tied'?'tied':face));
}
for(const face of ['bottom','side','top'])add('rice_bale_'+face,c=>fibre(c).bale(true,face));
for(const face of ['end','side'])add('straw_bale_'+face,c=>fibre(c).bale(false,face));
add('canvas_rug',c=>c.use('textile')({fabric:'canvas',color:'b58654',density:12,depth:14}),repeat);
cut('canvas_rug_fraying',c=>{
  const {polygon}=c.use('core');
  let body='';
  for(const row of [0,64])for(let i=0;i<8;i++) {
    const x=i*16+(row?4:9),h=8+(i%3)*4;
    body+=polygon([[x,row],[x+6,row],[x+5,row+h-3],[x+1,row+h]],i%2?'aa7c4e':'c89d67');
  }
  return body;
});
for(const edge of ['','_even','_odd','_mat_half','_mat_even','_mat_odd']) {
  add('tatami'+edge,c=>fibre(c).tatami(edge.split('_').pop()));
}
cut('tatami_mat_side',c=>fibre(c).tatami('side'));
cut('rope',c=>fibre(c).roping(false));
cut('rope_top',c=>fibre(c).cord(56,56,16,16));
cut('tomatoes_coiled_rope',c=>fibre(c).cord(56,0,16,128)+
  [13,56,97].map(y=>c.use('core').bevel(56,y,16,9,2,2,'52722c')).join(''));
cut('rope_fence',c=>fibre(c).roping(true));
cut('rope_fence_gate',c=>fibre(c).gate(false));
cut('rope_fence_gate_wall',c=>fibre(c).gate(true));
cut('rope_fence_gate_open',c=>[0,16,32].map(x=>fibre(c).cord(x,0,16,64)).join(''));
cut('safety_net',c=>fibre(c).net(),repeat);

cut('cutting_board',c=>cookware(c).board());
for(const face of ['top','bottom','side','parts','handle'])cut('cooking_pot_'+face,c=>cookware(c).pan(true,face));
for(const face of ['top','bottom','side'])cut('skillet_'+face,c=>cookware(c).pan(false,face));
cut('heating_tray_top',c=>cookware(c).grid());
cut('heating_tray_side',c=>cookware(c).trestle());
for(const face of ['front','top','side','bottom'])add('stove_'+face,c=>cookware(c).stove(face));
for(const [face,frameCount,frametime,interpolate] of [['front',6,3,false],['top',4,8,true]]) {
  const animation={interpolate,frametime};
  add('stove_'+face+'_on',c=>({
    ...c.sheet(Array.from({length:frameCount},(_,i)=>[cookware(c).stove(face,i)])),mcmeta:{animation}
  }),{frameCount,animation});
}
for(const kind of ['apple_pie','pumpkin_pie','chocolate_pie','sweet_berry_cheesecake','shepherds_pie']) {
  for(const face of ['inner','top'])cut(kind+'_'+face,c=>feast(c).pastry(kind,face));
}
for(const face of ['side','bottom'])cut('pie_'+face,c=>feast(c).pastry(null,face));
cut('shepherds_pie_side',c=>feast(c).pastry('shepherds_pie','side'));
cut('shepherds_pie_leftovers',c=>feast(c).dressing('pie'));
for(const face of ['bottom','top','top_eaten','details','side'])cut('stuffed_pumpkin_'+face,c=>feast(c).pumpkin(face));
for(const face of ['','_details','_leftovers'])cut('gleaming_salad'+face,c=>feast(c).salad(face.slice(1)));
for(const kind of ['roast_chicken','honey_glazed_ham']) {
  const chicken=kind==='roast_chicken';
  (chicken?cut:add)(kind,c=>feast(c).meat(chicken));
  cut(kind+'_details',c=>chicken?feast(c).chickenDetails():feast(c).hamDetails());
  cut(kind+'_side_dish',c=>feast(c).sideDish(chicken));
  cut(kind+'_leftovers',c=>feast(c).dressing(chicken?'chicken':'ham'));
}
cut('rice_roll_medley',c=>feast(c).rolls());
add('platter',c=>c.use('timber')({color:'7e522c',boards:3,seed:78})+c.use('hardware').strap(0,96,112,16,'694121',18));
cut('tray',c=>c.use('pilot/flux').within(c.use('timber')({color:'81532c',boards:3,seed:16})+
  c.use('core').bevel(9,1,110,110,6,6,'7b4720',-22),[[8,0,112,128]]));
cut('tray_bottom',c=>c.use('pilot/flux').within(c.use('timber')({color:'664225',boards:3}),[[8,8,112,112]]));
cut('bowl',c=>c.use('pilot/flux').within(c.use('timber')({color:'82502b',boards:2})+
  c.use('hardware').strap(16,80,96,11,'aa7241',22),[[16,80,96,32],[24,112,80,16]]));
module.exports=entries;
