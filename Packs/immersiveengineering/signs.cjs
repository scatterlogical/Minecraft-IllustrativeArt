'use strict';

// The item stacks base and icon. The placed block projects UV [1,1,15,15] on both planes.
function stencil(t,name) {
  const ink='252129',edge='4e4443',silver='b6b5a5';
  const {line,facet,fill,turn,round,move,group}=t;
  const stroke=(points,width=0.95,color=ink)=>line(points,width,color);
  const shape=(points,color=ink)=>facet(points,color);
  const pair=left=>left+group('translate(128 0) scale(-1 1)',left);
  if(name.startsWith('arrow_')) {
    const angle={up:0,right:90,down:180,left:270}[name.split('_').at(-1)];
    const head=shape([[3.9,10.8],[3.9,7.6],[8,4.2],[12.1,7.6],[12.1,10.8],[8,7.5]]);
    const arrows=group('translate(9 9) scale(0.86)',move(0,-20,head)+move(0,20,head));
    return turn(angle,name.includes('double')?arrows:head);
  }
  if(name==='attention')return shape([[6.3,3.4],[7.8,2.6],[9.8,3.3],[8.7,9.8],[7.4,9.8]])+
    round(8,12,1.18,ink,6,12);
  if(name==='electric')return shape([[8.1,2.5],[11.7,2.5],[8.5,6.4],[11,6.2],[4.8,13.7],[6.9,8.1],[4.8,8.3]]);
  if(name==='hot') {
    let body=stroke([[2.7,12.4],[13.3,12.4]],1.12);
    for(const x of [5,8,11])body+=stroke([[x+0.6,10.7],[x+1,8.1],[x-1,5.6],[x-0.6,3.2]],1.06);
    return body;
  }
  if(name==='fire')return shape([[7,13],[4.2,11.7],[3.2,9.4],[3,6.9],[5.9,8.6],[6,5.3],[8.9,2.3],
    [8.4,5],[10.4,7.8],[12.6,5.4],[12,10.6],[9.2,13],[9.3,11.3],[8,8.8],[6.4,11.5]]);
  if(name==='cold') {
    let body='';
    for(let i=0;i<6;i++)body+=turn(i*60,stroke([[8,8],[8,2.6]])+stroke([[6.3,3.4],[8,5],[9.7,3.4]],0.85));
    return body;
  }
  if(name==='magnet')return stroke([[12,5],[6.2,5],[4,7],[4,9],[6.2,11],[12,11]],2.5)+
    fill(10,3.75,2.4,2.5,silver)+fill(10,9.75,2.4,2.5,silver);
  if(name==='falling')return shape([[5,13],[5,9],[6.1,8],[10.2,8],[11,8.8],[11,13]])+
    shape([[5.6,10],[6,8.6],[9.3,8.6],[7.8,9.7]],edge)+
    pair(stroke([[4.8,3.5],[4.8,7]])+stroke([[6.9,2.5],[6.9,5.9]],1.06));
  if(name==='sound') {
    let body='';
    for(let i=0;i<3;i++)body+=stroke([[3+3*i,6.3-1.5*i],[4.7+3.6*i,8],[3+3*i,9.7+1.5*i]],1.2);
    return body;
  }
  if(name==='ear_defenders')return pair(stroke([[3.4,8],[3.9,5],[6,3],[8,2.8]],1.23)+
    shape([[2.6,8],[4.8,7],[5.6,12],[3.2,12.4]])+stroke([[3.2,8.6],[3.6,10.8]],0.7,edge));
  if(name==='turret')return fill(4,11.5,8,1.1,ink)+stroke([[6.1,12],[8.2,8.9],[10.6,12]],1.8)+
    shape([[5.2,6],[9.8,3.1],[11.9,4.1],[12.5,6.3],[7.4,9.9]])+round(10.6,5.2,0.97,silver,7,17);
  if(name==='villager')return stroke([[3.7,13.2],[3.7,2.8],[12.3,2.8],[12.3,13.2],[3.2,13.2]],1.1)+
    stroke([[4,8],[12,8]])+pair(fill(5,8.5,1.35,1.1,ink))+fill(7,8.5,2,3.4,ink);
  if(name==='cat')return pair(stroke([[8,7],[6.2,7],[3.2,4.4],[3.4,8.7],[5.3,12.7]],1.12)+
    shape([[5.4,8.2],[6.7,8.6],[6.9,9.8]]));
  if(name==='creeper')return pair(fill(4,4.3,3,2.8,ink))+
    shape([[7,7],[9,7],[9,9],[11,9],[11,12],[9.4,12],[9.4,11],[6.6,11],[6.6,12],[5,12],[5,9],[7,9]]);
  if(name==='warden')return pair(stroke([[5.2,8.2],[2.9,6.2],[3.1,4],[4.5,2.6]],1.3))+
    stroke([[4.3,12.6],[4.3,6.4],[11.7,6.4],[11.7,12.6],[3.7,12.6]],1.2)+
    shape([[6.1,11],[6.6,9],[8,8.4],[9.4,9],[9.9,11]]);
  if(name==='shrieker')return pair(stroke([[3,3.1],[5.6,6.1],[6.4,10.2],[4,10.6],[2.6,12.6]])+
    stroke([[6.3,9],[8,8.4]])+stroke([[6,3.6],[6.4,2.7],[8,2.5]],0.72))+
    stroke([[6.6,12.3],[8,11.7],[9.4,12.3]],1.1);
  throw Error('Unknown warning stencil '+name);
}

module.exports=function signs(add) {
  const prefix='metal_decoration/sign/';
  for(const side of ['front','back']) {
    add(prefix+'base_'+side,t=>side==='front'?t.plate(1,1,14,14,'824132')+t.satin(2,2,12,12,'ffc051'):
      t.plate(1,1,14,14,t.iron)+t.satin(2,2,12,12,t.steel),'cutout');
  }
  const names=['attention','cat','cold','creeper','ear_defenders','electric','falling','fire','hot',
    'magnet','shrieker','sound','turret','villager','warden'];
  for(const direction of ['left','right','up','down'])names.push('arrow_'+direction,'arrow_double_'+direction);
  for(const name of names)add(prefix+'icon_'+name,t=>stencil(t,name),'cutout');
};
