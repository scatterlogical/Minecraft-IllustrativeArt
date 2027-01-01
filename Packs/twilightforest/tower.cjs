'use strict';

// Numbered overlays are independent light passes. The same outlines are recessed in the unlit base.
function circuit(t,device,state) {
  const {stroke,disk,jewel,polygon,regular,cut,turn,shade,move}=t;
  const on=state==='on',reverse=device==='lock',timeout=state==='timeout';
  const color=timeout?'e99c33':on!==reverse?'b0e32c':'f32e24',dark=shade(color,-88);
  const square=(x,y,r,tone,width=6)=>cut(t.octagon(x-r,y-r,2*r,2*r,r*0.26),width,tone,20,{closed:true});
  const hub=(r,tone)=>square(64,64,r,tone);
  const matrix=(tone,frame)=>{
    let body='';
    for(let i=0;i<4;i++) {
      const hue=i%2?'9ab92b':'cf2b2e';
      const x=48+32*(i%2),y=48+32*Math.floor(i/2);
      if(i===0||i===3)body+=square(x,y,11,hue);
      else if(frame)body+=disk(x,y,9,hue,5);
    }
    return body+(frame?hub(38,tone):'');
  };
  let outer=hub(37,dark,8),inner='',face='';
  switch(device) {
    case 'builder':
      for(const x of [47,64,81])inner+=cut([[x,42],[x+1,58],[x-2,78],[x,87]],6,color,23);
      for(const y of [51,65,79])inner+=stroke([[39,y],[88,y]],5,color);
      outer+=jewel(64,64,6,dark);
      break;
    case 'antibuilder':
    case 'antibuilt':
      inner=matrix('dc9633',device==='antibuilder');
      outer=matrix('633d29',false);
      break;
    case 'firejet':
      inner=polygon([[47,75],[46,58],[53,64],[62,43],[65,55],[73,51],[81,71],[66,81]],'ff8c14')+
        polygon([[56,72],[64,52],[68,69],[73,66],[74,75],[62,78]],'ffe557');
      outer+=hub(24,dark);
      break;
    case 'smoker':
      // In 4.8.3345 the active smoker actually uses towerdev_firejet_on as its base.
      // Replace its whole fire inset on the first pass and leave that area open in the rim pass.
      inner=t.bevel(42,42,44,44,6,4,'3a2733',17);
      for(const i of [-1,1])inner+=cut([[64+7*i,79,1.2],[70+7*i,70],[59+7*i,57],[64+7*i,46,0.3]],
        7,'fff1da',30);
      outer+=hub(24,dark);
      break;
    case 'ghasttrap':
      inner=stroke([[52,43],[66,38],[77,46],[76,55],[61,65],[64,74]],8,color)+jewel(64,85,6,color);
      outer+=t.opacity(0.75,stroke([[48,45],[53,34],[70,35],[84,45],[82,56],[63,70]],11,dark));
      break;
    case 'ghasttraplid':
      outer+=(on?hub(25,'301921')+jewel(64,64,10,'981e0f'):stroke([[28,64],[100,64]],6,dark));
      inner=hub(30,'421c23',8);
      face=on?disk(64,64,45,'251924',9,-27):t.strap(26,36,76,26,'bd9b57',19)+
        t.strap(26,66,76,26,'bd9b57',19);
      break;
    case 'lock':
      inner=disk(64,48,7,color,6)+disk(64,80,7,color,6);
      outer=square(64,48,13,dark)+square(64,80,13,dark);
      face=stroke([[61,51],[60,77]],7,'563923')+stroke([[66,51],[66,77]],4,'e1ca73');
      break;
    case 'reactor':
      outer+=hub(25,dark);
      inner=hub(19,color)+jewel(64,64,9,color);
      face=disk(64,64,30,'3b2525',8,24);
      break;
    case 'reappearing':
      outer=hub(24,dark);
      for(let i=0;i<4;i++) {
        for(let k=0;k<4;k++)inner+=turn(i*90,disk(35+k*15,34,4,color,5));
        outer+=turn(i*90,stroke([[27,71],[27,38],[36,26],[54,26]],5,dark));
      }
      break;
    case 'vanish':
      outer=hub(14,dark);
      inner=jewel(64,64,8,color);
      break;
    default: throw Error('Unknown tower device '+device);
  }
  let frame=t.use('timber')({color:'b09154',boards:5,depth:12,groove:3,angle:90,seed:39})+
    t.edge('d3b470',13,27)+t.inset(14,14,100,100,'c7a360',6);
  if(device==='ghasttraplid'||device==='firejet'||device==='smoker') {
    for(let i=0;i<4;i++) {
      let binding=t.strap(0,0,128,13,'4c3541',22);
      for(let j=0;j<4;j++)binding+=move(32*j,0,polygon([[4,1],[20,1],[15,11],[0,11]],'e7af3e'));
      frame+=turn(i*90,binding);
    }
  }
  if(device==='antibuilt')frame=hub(48,'a72a24')+hub(53,'91b433');
  const base=frame+face+outer+inner;
  return {base,inner,outer};
}

function tower(add) {
  const types=['builder','firejet','smoker','ghasttrap','ghasttraplid','lock','reactor','reappearing','vanish'];
  const light=(level,name,n,draw)=>add('tower_device_level_'+level+'/towerdev_'+name+'_'+n,draw,'cutout');
  for(const type of [...types,'antibuilder','antibuilt']) {
    const states=type.startsWith('anti')?['']:type==='builder'?['off','on','timeout']:['off','on'];
    for(const state of states) {
      const name=type+(state?'_'+state:'');
      const draw=t=>circuit(t,type,state);
      add('towerdev_'+name,t=>draw(t).base,type==='antibuilt'?'cutout':'opaque');
      if(type==='firejet'||type==='smoker') {
        if(state==='off')light(1,type,1,t=>draw(t).inner);
        light(2,name,1,t=>draw(t).outer);
      } else if(type==='ghasttraplid') {
        light(2,name,1,t=>draw(t).outer);
        if(state==='on')light(3,name,2,t=>draw(t).inner);
      } else if(type==='antibuilt')light(2,name,1,t=>draw(t).outer);
      else {
        const start=state==='timeout'?2:1;
        light(start,name,1,t=>draw(t).inner);
        light(start+1,name,2,t=>draw(t).outer);
      }
    }
  }
  for(const state of ['on','off']) {
    const color=state==='on'?'a7cd43':'bf3321';
    add('towerdev_built_'+state,t=>{
      let body=circuit(t,'builder',state).inner;
      for(let i=0;i<4;i++)body+=t.turn(i*90,t.cut([[2,38],[3,6],[26,7],[25,17],[39,18]],7,color));
      return body;
    },'cutout');
    add('towerdev_reappearing_trace_'+state,t=>t.cut(t.octagon(50,50,28,28,5),7,color,20,{closed:true}),'cutout');
  }
}

// The pedestal centre uses [2,3] through [14,13]. The base and cornice sample independent three-unit bands.
function icon(t,boss,stone=false) {
  const {polygon,bevel,jewel}=t;
  const color=stone?'797679':{hydra:'185753',naga:'689342',lich:'b8ac85',snow_queen:'acc8d6',
    'ur-ghast':'e5d7cd'}[boss];
  const ink=stone?'504b50':'281d27';
  const eyes=stone?'534c53':{hydra:'fc2e91',lich:'d63536',naga:'fefad9',snow_queen:'82286e','ur-ghast':'27212e'}[boss];
  let body=bevel(41,42,46,43,10,7,ink,16)+bevel(43,42,42,38,10,5,color,26);
  if(boss==='lich') {
    body+=polygon([[40,55],[40,33],[51,44],[64,31],[74,43],[86,34],[85,55]],stone?color:'d8ab39')+
      jewel(64,44,6,eyes)+bevel(49,75,29,13,2,2,color,17);
    for(const x of [55,62,69])body+=t.rectangle(x,81,3,6,ink);
  }
  if(boss==='snow_queen') {
    body+=polygon([[41,55],[37,34],[53,45],[64,31],[72,44],[91,33],[85,57],[71,48],[63,56],[54,48]],
      stone?ink:'6363a2')+jewel(64,45,5,stone?color:'ecffff');
  }
  if(boss==='hydra'||boss==='naga') {
    body+=bevel(48,67,32,20,4,4,color,23)+t.rectangle(53,77,22,4,ink);
    for(const x of [53,69])body+=polygon([[x,77],[x+6,77],[x+2,85]],stone?ink:'fff3d7');
    if(boss==='hydra')body+=polygon([[44,54],[35,35],[57,46],[69,47],[93,34],[84,55]],color);
  }
  if(boss==='ur-ghast') {
    for(const x of [37,51,68,80])body+=t.cut([[x+5,69],[x,81],[x+6,91],[x,100,0.4]],7,color);
    body+=bevel(58,67,12,9,3,2,ink);
  }
  for(const x of [46,71])body+=polygon([[x,55],[x+12,58],[x+9,66],[x,64]],eyes);
  return body;
}

function pedestal(t,boss) {
  const base=t.use('rock')({seed:35,color:'817e7b',depth:9});
  if(boss==='top')return base+t.trim({color:'94908b',width:12,depth:19})+t.disk(64,64,36,'807979',10,-14);
  let body=base+t.inset(16,24,96,80,'807d77',6)+t.strap(0,0,128,24,'a19c96',20)+
    t.strap(0,104,128,24,'a19c96',20);
  return body+icon(t,boss,true);
}
function halo(t,boss,angle) {
  const power=0.54+0.42*Math.sin(angle-1.23);
  if(boss==='top')return t.cut(t.octagon(20,20,88,88,6),8,'c8f855',21,{closed:true});
  let body='';
  const shape={
    hydra:[[31,56],[29,30],[51,35],[79,35],[98,33],[96,61],[88,87],[63,96],[38,85]],
    lich:[[31,57],[33,28],[56,34],[63,24],[75,35],[93,29],[97,61],[84,92],[45,95]],
    naga:[[32,58],[44,36],[65,30],[89,38],[97,58],[87,86],[66,94],[43,88]],
    snow_queen:[[35,67],[29,35],[52,39],[65,26],[78,38],[98,32],[93,72],[76,90],[51,92]],
    'ur-ghast':[[18,67],[40,40],[68,31],[90,46],[109,73],[85,91],[48,96]]
  }[boss];
  for(const [w,opacity] of [[20,0.09],[13,0.12],[7,0.38]]) {
    body+=t.opacity(opacity*power,t.stroke([...shape,shape[0]],w,'beff59'));
  }
  return body;
}
module.exports=function devices(add) {
  tower(add);
  const timing={frametime:4,interpolate:true};
  for(const boss of ['hydra','lich','naga','snow_queen','ur-ghast','top']) {
    const key='pedestal/'+boss,top=boss==='top';
    if(!top)add(key,t=>icon(t,boss),'cutout');
    add(key+(top?'':'_latent'),t=>pedestal(t,boss));
    add(key+'_glow',t=>t.animated(top?1:16,(i,a)=>halo(t,boss,a),timing),top?'cutout':'translucent');
    add(key+'_flat',t=>{
      const stone=pedestal(t,boss),face=top?'':icon(t,boss);
      return t.animated(16,(i,a)=>stone+face+t.opacity(top?0.61+0.38*Math.sin(a-1.23):1,halo(t,boss,a)),timing);
    });
  }
};
