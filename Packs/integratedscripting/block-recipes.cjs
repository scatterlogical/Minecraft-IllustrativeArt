'use strict';
const playback=require('./playback.json');
function drive(k,slot) {
  const {fill,panel,spin,repeat,bolt}=k;
  const casework=fill('271e1b')+panel(0,0,16,16,'513d34',0.73)+panel(1.22,1.22,13.56,13.56,'392c28',0.56,-22)+
    repeat(4,i=>spin(i*90,8,8,panel(0.04,0.04,3.43,3.43,'315875',0.48)+bolt(1.78,1.78,1.11,'73cde1')));
  const mouth=panel(5.37,1.54,5.26,12.92,'795941',0.55)+panel(6.44,2.43,3.12,11.14,'16131b',0.52,-25)+
    k.r(7,3,0.41,8.02,'41333c')+panel(10.99,5.89,1.06,3.73,'48c3e2',0.26);
  const grate=panel(3.35,3.35,9.3,9.3,'231d1c',0.47)+repeat(4,i=>spin(i*90,8,8,
    k.pen('M3.68 7.88L7.86 3.68M3.68 10.87L10.87 3.68','705042',0.58)));
  return casework+(slot?mouth:grate);
}
function film(k,phase) {
  const {shade,fill,repeat,move,p}=k;
  const base='5696ac';
  const layer=repeat(6,i=>{
    const x=1.2+2.71*i,y=2.2+(i*7%10)+phase*0.16;
    const shape=p([[-1.8,0],[0,-1.73],[2.49,-0.22],[1.73,1.19],[-0.5,1.74]],
      shade(base,27-1.83*phase),0.62)+p([[-0.51,-0.47],[0,-1.73],[1.53,-0.86]],'d6fbff',0.2);
    return repeat(9,j=>move(x+16*(j%3-1),y+16*(Math.floor(j/3)-1),shape));
  });
  return '<g opacity="'+128/255+'">'+fill(shade(base,8-phase))+layer+'</g>';
}
module.exports=['block/mendesite','block/scripting_drive_top','block/scripting_drive_side','part/terminal_back',
  'part/terminal_scripting'].map(key=>({
  key,alpha:key.includes('drive')?'opaque':key.includes('terminal')?'cutout':'translucent',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    if(key==='block/mendesite')return k.animate(20,playback[key],phase=>film(k,phase));
    if(key.includes('drive'))return k.atlas(drive(k,key.endsWith('top')));
    const terminal=ctx.use('menril-console');
    if(key.endsWith('back'))return k.atlas(terminal(k,'back'));
    return k.animate(2,playback[key],phase=>terminal(k,'scripting',phase===0));
  }
}));
