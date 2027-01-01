'use strict';

const tiers={
  t1:['b3e6e1','5d898e','243943'],
  t2:['49cfc4','227f81','123c49'],
  swap:['ae544c','702a38','37162a'],
  eclipse:['262b3f','172030','090b17']
};
function tone(machine,tier) {
  if(machine==='paradoxmachine'||(machine==='blockswapper'&&tier==='t2'))return tiers.eclipse;
  return machine==='blockswapper'?tiers.swap:tiers[tier];
}

function housing(ctx,machine,tier,part,i) {
  const {bevel,polygon,rectangle,turn,move,shade}=ctx.use('core');
  const {bolt,strap,disk}=ctx.use('hardware');
  const [paint,trim,dark]=tone(machine,tier);
  const water=machine.includes('fluid')&&!machine.startsWith('generator'),late=tier==='t2';
  const stripe=water?'3186df':machine==='paradoxmachine'?'4fe91b':'c42317';
  const sensor=machine==='sensor';
  if(part==='bottom') {
    let body=ctx.use('panel')({color:trim,studs:1,depth:21,rim:16,corner:7,style:'square'});
    if(sensor) {
      const spot=strap(22+(i%2)*42,12,42,8,'822624',22)+rectangle(29+(i%2)*42,13,21,2,'ff9d81');
      body+=turn(90*Math.floor(i/2),spot);
    }
    return body;
  }
  if(part==='side') {
    let body=bevel(0,0,128,128,0,5,paint,23);
    const band=y=>rectangle(0,y-3,128,16,dark)+strap(-6,y,140,11,stripe,38,0.33);
    body+=band(19);
    if(late)body+=band(35);
    const y=late?84:78;
    body+=disk(49,y,27,shade(paint,-16),8,-22,5)+disk(49,y,20,paint,8,18,3)+
      polygon([[34,y+5],[49,y-11],[60,y-7],[50,y-1],[61,y+5],[46,y+4],[44,y+10]],shade(paint,-31));
    if(sensor) {
      body+=bevel(80,72,36,35,4,3,trim,-25)+bevel(83,75,30,29,3,2,dark);
      const x=89+9*Math.min(i,4-i);
      for(let j=0;j<(late?2:1);j++) {
        body+=bevel(85,92-j*13,26,10,3,2,'21252a',-20)+disk(x,97-j*13,5,'df2416',7,44)+
          disk(x-1,96-j*13,2,'ff8e76',5);
      }
    } else {
      body+=bevel(84,y-18,21,37,4,3,trim,-25)+bevel(87,y-15,15,31,3,2,dark);
      for(let j=0;j<(late?2:1);j++)body+=disk(94,y+7-j*14,6,'bc2216',7,33)+disk(93,y+6-j*14,3,'ff7765',6);
    }
    return body+strap(0,115,128,13,trim,24)+bolt(11,103,5,trim)+bolt(117,103,5,trim);
  }
  const active=part==='top_active';
  let body=ctx.use('panel')({color:paint,rim:14,corner:6,depth:22,studs:1});
  const inside=water?'1e4c67':dark;
  const square=(x,c,r=7)=>bevel(x,x,128-x*2,128-x*2,r,5,c,-30);
  const opening=late?32:35;
  const aperture=(radius=26)=>disk(64,64,radius+5,trim,8,-23,4)+disk(64,64,radius,inside,8,-26,5);
  if(machine==='blockbreaker') {
    body+=square(18,dark);
    let teeth='';
    for(let j=0;j<5;j++) {
      const y=24+17*j;
      body+=bevel(25,y,78,14,4,3,'595a64',31)+rectangle(29,y+8,70,3,'222331');
      const offset=active?2*i:0;
      for(let k=-1;k<5;k++) {
        const x=27+k*20+offset+4*(j%2);
        teeth+=polygon([[x,y+2],[x+10,y+1],[x+6,y+11],[x-2,y+12]],'94989d')+
          polygon([[x,y+2],[x+10,y+1],[x+8,y+4],[x,y+5]],'e6eeee',0.67);
      }
    }
    return body+ctx.use('surface').compose({body:teeth,mask:'M26 24H102V106H26Z'});
  }
  if(machine==='sensor') {
    const x=33+Math.min(i,10-i)*12;
    return body+bevel(23,41,82,46,8,6,trim,-29)+bevel(28,47,72,34,8,4,dark,-28)+
      rectangle(34,64,60,3,'771d22')+disk(x,64,10,'ca2715',8,51)+disk(x-2,62,5,'ffcab3',6);
  }
  if(machine==='paradoxmachine') {
    const green='66fa37';
    body+=aperture(43)+disk(64,64,36,green,12)+disk(64,64,31,trim,12);
    for(let j=0;j<12;j++)body+=turn(j*30,rectangle(62,35,4,6,green));
    return body+polygon([[62,66],[59,43],[66,48],[67,60],[81,69],[73,73]],green)+bolt(64,64,5,'9bffa1');
  }
  if(machine==='generator'||machine==='generatorfluid'||machine==='clicker') {
    body+=square(15,'781c24')+square(21,'c42518')+square(28,paint)+aperture(22);
    const liquid=machine==='generatorfluid';
    if(machine==='clicker')return body+bevel(52,52,24,24,5,5,'ce3021',42);
    if(liquid)return body+polygon([[64,44],[77,64],[73,75],[61,80],[51,69],[53,61]],'5dc2ff')+
      polygon([[64,50],[61,68],[55,65]],'bcf5ff');
    return body+polygon([[65,45],[78,47],[66,61],[76,61],[56,83],[61,68],[51,68]],'ffbe31');
  }
  if(machine==='blockswapper') {
    const arrow=polygon([[40,58],[42,44],[73,44],[73,35],[92,52],[73,62],[73,56]],shade(paint,34));
    return body+square(26,dark)+arrow+turn(180,arrow);
  }
  if(machine==='dropper'||machine==='blockplacer') {
    body+=square(22,trim)+square(opening,dark);
    if(machine==='dropper')return body+aperture(17)+strap(42,84,44,7,paint,19);
    for(let j=0;j<4;j++)body+=turn(j*90,polygon([[39,39],[57,39],[54,45],[46,46],[44,55],[39,57]],paint));
    return body;
  }
  if(water) {
    body+=square(21,trim)+aperture(machine==='fluidcollector'?26:34);
    const inward=machine==='fluidcollector';
    for(let j=0;j<4;j++)body+=turn(j*90,polygon(inward?[[54,26],[74,26],[64,38]]:[[56,37],[72,37],[64,26]],
      '72c8ff'));
    return body;
  }
  throw Error(machine);
}

function locked(ctx,player) {
  const {bevel,polygon,rectangle}=ctx.use('core');
  const {disk,bolt}=ctx.use('hardware');
  const body=ctx.use('panel')({color:'b55e51',depth:26,studs:1,style:'square'})+
    bevel(21,21,86,86,6,6,'492931',-32);
  if(player)return body+bevel(32,34,64,59,7,4,'29303c',-29)+disk(64,53,14,'68737c',8)+
    polygon([[40,82],[44,72],[54,67],[73,67],[82,71],[87,82]],'68737c')+rectangle(38,89,52,4,'16151f');
  return body+bevel(33,27,62,68,7,5,'ad7050')+polygon([[33,43],[36,28],[91,28],[96,49],[77,41],[49,41],
    [42,55]],'533328')+rectangle(42,56,16,8,'e4e3ca')+rectangle(70,56,16,8,'e4e3ca')+
    rectangle(51,56,7,9,'493a74')+rectangle(70,56,7,9,'493a74')+bevel(55,65,18,11,2,3,'90533c')+
    polygon([[46,74],[54,79],[74,79],[83,73],[79,94],[49,94]],'5c372e')+bolt(64,103,4,'ce9655');
}

module.exports={housing,locked};
