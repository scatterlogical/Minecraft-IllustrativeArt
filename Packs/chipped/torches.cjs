'use strict';

const wood={
  acacia:['ba5b36','ffa315'],birch:['cab480','ffdf6e'],crimson:['6b2a40','43ddd4'],
  dark_oak:['4e3223','ff776e'],glow:['e78e23','fff6a3'],iron:['9c9b96','f3a547'],
  jungle:['9f6b4f','f58a2e'],spruce:['785236','f99625'],warped:['236d69','e181b0']
};
const signal={blue:'309fe9',green:'5aba28',yellow:'ffc728',crimson:'f33928',lightstick:'ffec80'};

function states(name,wall) {
  const multipart=[];
  const directions=wall?['east','south','west','north']:[null];
  for(const [i,facing] of directions.entries())for(const lit of ['false','true']) {
    const when={lit},apply={model:'chipped:block/'+name+(lit==='true'?'_on':'')};
    if(facing)when.facing=facing;
    if(i)apply.y=i*90;
    multipart.push({when,apply});
  }
  return {multipart};
}

module.exports=function torches(use,key) {
  const [,kind,name]=key.split('/');
  const redstone=kind==='redstone_torch',powered=name.endsWith('_on');
  const type=name.split('_'+kind)[0];
  const lit=!redstone||powered,stick=redstone&&(type==='lightstick'||type==='crimson');
  const [staff,ember]=redstone?['775432',signal[type]]:wood[type];
  const {polygon,shade,rectangle}=use('core');
  const {tube,strap,disk}=use('hardware');
  const flame=lit?ember:shade(ember,-76);
  const grip=stick?(type==='lightstick'?'81806c':'802e25'):staff;
  const metal=stick?'5f5859':type==='iron'?'696566':'805532';
  let body=tube(56,36,16,92,stick&&lit?ember:grip,26);
  body+=rectangle(52,40,24,24,flame);
  if(stick) {
    body+=tube(52,26,24,41,flame,32)+strap(51,24,26,9,metal,24)+strap(55,119,18,9,metal,24);
    body+=polygon([[54,39],[60,36],[61,55],[56,62]],'ffffcc',lit?0.52:0.08);
  } else if(redstone) {
    body+=disk(64,44,22,flame,7,34,5)+polygon([[49,43],[57,30],[71,30],[65,40]],shade(flame,47))+
      polygon([[63,40],[73,32],[78,48],[68,55]],shade(flame,-19));
    if(lit)body+=polygon([[53,42],[58,32],[67,31],[61,39]],'fffdda',0.89);
  } else {
    const glow=type==='glow';
    body+=polygon([[52,51],[46,43],[52,29],[56,34],[69,11],[68,26],[79,38],[75,54]],flame)+
      polygon([[53,41],[65,24],[63,35],[69,29],[73,45],[62,51],[54,47]],glow?'ffffff':shade(ember,65))+
      polygon([[58,48],[62,39],[65,42],[66,37],[70,46],[65,53]],'fff9cf');
    for(let i=0;i<2;i++)body+=polygon([[52,52+i*6],[76,48+i*6],[76,54+i*6],[52,59+i*6]],
      shade(type==='glow'?ember:metal,i?-17:21));
  }
  body+=strap(52,62,24,7,metal,25);
  const wall=name.replace('_torch','_wall_torch');
  const models=use('composition/torch').models('chipped',name,wall,key,{
    lightTop:redstone?4:4.5,mountRow:stick?15:12
  });
  const art={body,models};
  if(redstone&&!powered)art.blockstates={[name]:states(name,false),[wall]:states(wall,true)};
  return art;
};
