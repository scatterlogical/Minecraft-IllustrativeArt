'use strict';
// The casing blockstate selects one of 18 positions, with independently occluded north/south/east/west faces.
// Each rail reaches its full side so two adjacent formed blocks never terminate at the shared line.
const variants=['b','bl','bl_tr','br','br_tl','l','lr','open','r','t','tb','tl','tl_br','tr','tr_bl'];
function field(t,type) {
  const {use,polygon}=t;
  if(type==='swift_')return use('rock')({color:'8b6331',depth:21,count:17,openPlanes:true})+
    polygon([[20,70],[28,25],[74,13],[56,27],[31,34]],'ffdda1',.78)+
    polygon([[31,89],[52,43],[98,29],[73,59],[80,43],[58,50]],'e7ae65')+t.star(38,30,8,'fff9df');
  if(type==='hellforged_')return t.fill('a4e6eb')+
    polygon([[9,15],[63,4],[49,19],[34,18],[14,40]],'e4ffff')+
    polygon([[20,81],[58,38],[103,32],[68,49],[41,79]],'cdf6f9')+
    polygon([[48,113],[95,63],[117,36],[109,77],[93,74]],'7ec9d0');
  return use('rock')({color:'852721',depth:13,openPlanes:true});
}
function casing(t,type,variant) {
  const [edges,cap]=variant.split('_');
  const {turn,rectangle,polygon,shade,bolt}=t;
  let body=field(t,type);
  const sides='trbl';
  const inside=['tr','br','bl','tl'];
  const frame='554f51';
  for(let n=0;n<4;n++) {
    const edge=sides[n];
    const corner=inside[n];
    if(edges.includes(edge)) {
      const sign=(n===1||n===2)?-1:1;
      body+=turn(n*90,rectangle(0,0,128,16,'281d23')+rectangle(0,1,128,13,frame)+
        rectangle(0,1,128,4,shade(frame,sign*28))+rectangle(0,11,128,3,shade(frame,-sign*24))+
        polygon([[36,11],[57,11],[64,8],[70,9],[73,4],[80,11],[92,11],[62,13]],shade(frame,-sign*21)));
    }
    if(cap===corner)body+=turn(n*90,polygon([[105,0],[128,0],[128,23],[114,23],[105,15]],'2c2324')+
      polygon([[107,0],[128,0],[128,20],[115,20],[107,13]],frame)+bolt(118,10,5,'8c8581'));
  }
  for(let n=0;n<4;n++)if([...inside[n]].every(edge=>edges.includes(edge))) {
    body+=turn(n*90,t.bevel(108,0,20,20,4,3,'5c5454',21)+bolt(118,10,6,'938879'));
  }
  return body;
}
function cells(t,lit,phase=-1) {
  let body='';
  const scan=[0,1,2,5,4,3,6,7,8];
  for(let j=0;j<9;j++) {
    const x=40+j%3*24,y=40+Math.floor(j/3)*24;
    const hot=j===scan[phase],color=hot?'ff982e':lit?'d23117':'5a191b';
    if(phase===-1)body+=t.bevel(x-11,y-11,22,22,4,3,'32242a',-27);
    body+=t.bevel(x-8,y-8,16,16,3,3,color,lit?34:17)+
      t.polygon([[x-5,y-4],[x+2,y-5],[x-2,y+1],[x-5,y+2]],hot?'fffcb3':lit?'ffa44f':'8f3d30');
  }
  return body;
}
function controller(t,state) {
  const formed=state==='formed'||state==='active';
  const frame=formed?field(t,''):t.use('cut')({color:'554e4c',width:10});
  return frame+t.bevel(22,22,84,84,7,7,'382b2f',-33)+cells(t,state==='active'||state==='lit');
}
module.exports=add=>{
  for(const type of ['','swift_','hellforged_']) {
    const casingName=type+'sanguine_casing';
    add(casingName,t=>casing(t,type,'tblr'));
    for(const variant of variants)add('sanguine_crafter/'+casingName+'_'+variant,t=>casing(t,type,variant));
  }
  for(const state of ['','active','lit','formed']) {
    add('sanguine_crafter_front'+(state?'_'+state:''),t=>controller(t,state));
  }
  add('sanguine_crafter_top_formed',t=>casing(t,'','tb'));
  add('sanguine_crafter_front_glow',t=>t.sequence(9,{frametime:3,interpolate:true},
    i=>cells(t,true,i)),'cutout');
};
