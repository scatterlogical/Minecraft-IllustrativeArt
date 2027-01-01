// Cooking for Blockheads 21.1.24. Door models are bound by ModModels when the block entity renders.
'use strict';
const entries=[];
const add=(name,draw,checks={})=>entries.push({key:'block/'+name,alpha:'opaque',draw,...checks});
const cut=(name,draw)=>add(name,draw,{alpha:'cutout'});
const metal=c=>c.use('pilot/enamel');
const dairy=c=>c.use('pilot/dairy');
const large=(c,body,scale=2)=>({body:c.use('core').group('scale('+scale+')',body),w:128*scale,h:128*scale});

// Enamel and ceramic glaze use separate pigment values. The white floor has charcoal checker tiles.
const colors={
  white:['e4e4df','454346'],orange:['bf7b33','a6591f'],magenta:['a9539b','812679'],light_blue:['6989b7','297893'],
  yellow:['cabe59','d39927'],lime:['779442','5b781e'],pink:['ce8c9d','ce5b83'],gray:['515259','353638'],
  light_gray:['aba9a5','848384'],cyan:['487781','186669'],purple:['71438d','502176'],blue:['414f93','212955'],
  brown:['654635','533622'],green:['5c6739','3d551f'],red:['923f3d','882421'],black:['29282e','1f1d24']
};
for(const [name,[enamel,tile]] of Object.entries(colors)) {
  const prefix=name+'_';
  add(prefix+'kitchen_floor',c=>metal(c).checker(tile),{repeat:['x','y']});
  for(const face of ['side','back','inside','top'])cut(prefix+'fridge_'+face,c=>metal(c).fridge(face,enamel));
  for(const face of ['side','top','bottom'])add(prefix+'oven_'+face,c=>metal(c).oven(face,enamel));
  const front=prefix+'oven_front';
  add(front,c=>metal(c).oven('front',enamel),{alpha:'translucent'});
  add(front+'_active',c=>metal(c).oven('front',enamel,true),{
    alpha:'cutout',state:{other:'block/'+front,allowAlpha:true,regions:[[0,1,1,16],[15,1,16,16],[3,7,13,14]]}
  });
}
cut('oven_grid',c=>metal(c).rack());
add('handle',c=>metal(c).pulls());
add('sink_metal',c=>metal(c).sink());
add('toaster_feet',c=>metal(c).toaster('feet'));
for(const part of ['lever','front','bottom'])cut('toaster_'+part,c=>metal(c).toaster(part));
cut('toaster',c=>metal(c).toaster('whole'));

function racks(c,tools) {
  const {strap,bolt}=c.use('hardware');
  const {within}=c.use('pilot/flux');
  const board=c.use('timber')({color:'a8834d',boards:3,groove:1.6,seed:71});
  if(!tools)return within(board+strap(0,40,128,8,'8e6939',22),[[0,0,128,48]]);
  // Preserve the two independent one-unit pegs for ToolRackRenderer's pair of item slots.
  let hooks='';
  for(const [x,y] of [[8,24],[16,24],[0,32],[8,32],[16,32],[24,32]]) {
    hooks+=c.use('pilot/cookware').casting(x,y,8,8,'8c8b88');
  }
  return within(board,[[0,0,128,24]])+bolt(10,11,4,'7a715d')+bolt(118,11,4,'7a715d')+hooks;
}
cut('spicerack',c=>racks(c,false));
cut('tool_rack',c=>racks(c,true));

function table(c) {
  const {bevel,rectangle}=c.use('core');
  const {strap}=c.use('hardware');
  let board=metal(c).glaze(0,0,128,128,'49464a')+strap(24,0,80,8,'666567',30)+
    rectangle(24,24,80,80,'705f48')+bevel(24,24,80,80,8,4,'ede4c8');
  for(const n of [52,75]) {
    board+=rectangle(n,30,2,68,'b7a98c')+rectangle(30,n,68,2,'b7a98c');
  }
  return board;
}
add('cooking_table_top',table);

// The current cabinets use vanilla terracotta, the top uses polished andesite. Keep the loose wood faces.
function oldCounter(c,front,counter) {
  const {within,inset}=c.use('pilot/flux');
  const {strap}=c.use('hardware');
  let wood=inset(16,32,96,96,c.use('timber')({color:'65351c',boards:3,angle:90,seed:14}));
  if(front)for(const y of [41,83]) {
    wood+=c.use('core').bevel(24,y,80,36,4,3,'75472a')+strap(48,y+13,32,8,'9c9185',26);
  }
  const ledge=counter?metal(c).glaze(8,8,112,24,'535257'):metal(c).glaze(8,24,112,8,'4e4d51',1.5);
  return within(wood,[[16,32,96,96]])+ledge;
}
cut('cooking_table_front',c=>oldCounter(c,true,false));
cut('cooking_table_side',c=>oldCounter(c,false,false));
cut('counter_side',c=>oldCounter(c,false,true));
cut('counter_top',c=>metal(c).glaze(8,8,112,112,'505055'));

// Cutting_board element 0 samples oak planks. The voxels_atlas supplies only the cleaver above it.
// Slice one knife drawing into the 15 narrow rotated upper-face strips of the model.
function knife(c) {
  const {rectangle,polygon,group}=c.use('core');
  const {bolt}=c.use('hardware');
  const {within}=c.use('pilot/flux');
  const blade=rectangle(16,25,64,65,'7b8187')+
    polygon([[16,54],[71,54],[48,89],[32,82],[21,68]],'bbc5c7')+
    polygon([[42,50],[29,77],[26,75],[37,54]],'f1f8f1')+
    polygon([[20,62],[51,89],[45,91],[20,73]],'e7e9df')+
    polygon([[36,47],[58,60],[67,49],[51,40]],'49474d')+
    polygon([[40,45],[56,59],[80,39],[77,25],[65,25]],'693c21')+
    polygon([[42,46],[59,34],[68,25],[61,38],[46,49]],'a5683a')+
    bolt(66,35,2.3,'c79957')+bolt(54,46,2.3,'c79957');
  const strips=[
    [8,3.5,1.5,4,8.5],[7.5,4,2,5.5,11],[7,4.5,2,5.5,8],[6.5,5,2,8.5,14],[6,5.5,2,10.5,13.5],
    [5.5,6,2,8.5,12],[5,6.5,2.5,5.5,12],[4,7,4,0,8],[3,7.5,5.5,0,13],[2.5,8,5.5,0,15],
    [2.5,8.5,5,0,10.5],[3,9,4,5.5,15.5],[3.5,9.5,3,5.5,13.5],[4,10,2,8.5,10.5],[4.5,10.5,1,7.5,11]
  ];
  const steel=metal(c).glaze(0,64,128,64,'797980')+rectangle(32,64,32,16,'52341f')+
    rectangle(44,80,16,16,'52341f')+rectangle(84,108,32,12,'52341f');
  const packing=[[0,64,72,12],[0,76,84,32],[0,108,128,20]];
  let atlas=rectangle(0,0,128,64,'d6d5d1',205/255)+within(steel,packing);
  for(const [x,z,width,u,v] of strips) {
    const translate='translate('+(x+u+width)*8+' '+(v-z)*8+')';
    atlas+=within(group(translate+' scale(-1 1)',blade),[[8*u,8*v,8*width,4]]);
  }
  return large(c,atlas);
}
add('cutting_board',knife,{alpha:'translucent'});
add('milk',c=>dairy(c).milk());
cut('milk_jar',c=>large(c,dairy(c).jar()));
cut('milk_glass',c=>c.use('core').group('scale(2)',dairy(c).pane(64,64)));
cut('milk_glass_top',c=>c.use('core').group('scale(2)',dairy(c).pane(64,64,true)));
add('milk_lid',c=>c.use('timber')({color:'99733d',seed:73,boards:5,groove:2}));
cut('cow',c=>large(c,dairy(c).looseCow()));
// The item-only atlas has parts as small as 3/256. Its lowest output is a 256px sheet.
// The placed cow uses the milk jar map and a runtime cow entity at 0.2 scale.
cut('cow_jar',c=>({body:c.use('core').group('scale(2)',dairy(c).cowJar()),w:512,h:512}));
module.exports=entries;
