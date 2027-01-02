'use strict';
const masks=require('./masks.json');
const steel='535361',iron='9897a2',rubber='24232c',red='d42c31',ink='14131b';
function instruments(k,name) {
  const {panel,r,fill,repeat,gleam,shade,disk,bauble}=k;
  const pad=(x,y,w,h,c)=>panel(x,y,w,h,c,0.18)+gleam(x+w*.17,y+.14,w*.51,h-.28,.13);
  const lens=(x,y,c)=>r(x,y,1,1,c)+gleam(x,y,.6,1,.5);
  const dial=(x,y,w,c)=>disk(x,y,w,ink,10)+bauble(x,y,w*.9,c);
  switch(name) {
    case 'metal':return fill(rubber)+panel(0,0,16,16,steel,.82)+gleam(1,1,13,14,.08)+gleam(6,6,9,9,.07);
    case 'big_red_button':return fill(steel)+dial(2.5,2.5,2.45,rubber)+pad(8,1,2,2,red)+
      r(0,6,8,8,'acb9b7')+gleam(0,6,7,8,.65);
    case 'cable':return fill(rubber)+pad(0,1,13,6,'191921')+pad(0,7,11,9,'1d1c24')+
      panel(11,10,3,6,iron,.41)+r(12,11,1,4,ink);
    case 'stripped_cable':return fill('a54426')+pad(0,3,4,5,'db7950')+pad(0,8,8,1,'ffd792')+
      repeat(4,i=>pad(i*2,9,2,7,['db7541','a5472d','ffae71','c85b34'][i]));
    case 'control_lever':return fill(steel)+pad(0,0,5,1,iron)+pad(0,3,4,5,iron)+r(2,3,1,5,ink)+
      pad(4,3,4,5,'747584')+pad(0,10,4,1,red);
    case 'control_link':return fill('484238')+pad(1,2,6,2.5,'9c835d')+pad(.5,4.5,7,3.5,steel)+
      r(2,5.5,4,1.6,ink)+pad(2.2,5.8,3.6,.63,'bcc7ce')+panel(1,9,6,6,'96703f',.6)+
      dial(4,12,2,'c19b63')+pad(8,0,1.5,5,'503c2c')+lens(8.25,.16,red)+bauble(11.25,1.25,1.3,'fff4dc',true);
    case 'indicator_light':return fill(steel)+pad(0,0,7,1,iron)+repeat(16,i=>{
      const c=['eeeeeb','a6acba','737480','ffffff','d48bc7','954797','6d60be','4493cb',
        '288990','50b66d','9aca42','ffe466','f3983c','e24339','954b34','493e42'][i];
      return pad(10,i,3,1,shade(c,-68))+pad(13,i,3,1,c);
    });
    case 'joystick':return fill(rubber)+pad(0,2,4,4,steel)+pad(0,7,4,4,steel)+dial(2.5,13.5,2.45,rubber)+
      pad(6,8,2,6,'383641')+pad(9,8,1,4,red);
    case 'key_switch':return fill(steel)+pad(0,0,3,3,'af7760')+pad(4,0,1,2,ink)+
      pad(6,1,3,2,'484552')+pad(6,3,3,3,'383541')+pad(6,6,3,5,'24242a');
    case 'knob':return fill(steel)+dial(3,1,1,rubber)+r(2.85,0,.3,.84,'fff8dc')+
      repeat(4,i=>pad(2*i,3,2,2,i===1?iron:steel));
    case 'label':return fill('b7926b')+pad(0,0,6,2,'edcca0');
    case 'momentary_switch':return fill(rubber)+pad(1,1,3,3,'39363d')+pad(5,1,3,3,'39363d')+pad(10,2,2,2,iron);
    case 'navball':return fill(rubber)+pad(0,0,4,4,'df531b')+pad(4,0,4,4,'238ccb')+
      repeat(4,i=>{
        const x=i<2?8+i*4:(i-2)*4,y=i<2?0:4;
        return r(x,y,4,2,i<2?'cf511e':'248fc8')+r(x,y+2,4,2,i<2?'248fc8':'cf511e')+
          repeat(3,j=>r(x+.92+j,y+1.61-j%2*.24,.16,.78+j%2*.48,'fff6dc'));
      })+pad(8,4,8,2,'dee1e7')+pad(0,9,7,5,steel)+dial(11.5,11.5,3.45,rubber);
    case 'push_button':return fill(steel)+pad(1,3,2,3,iron)+pad(6,3,1,2,rubber)+pad(10,3,1,2,red);
    case 'seven_segment':return fill(steel)+pad(1,1,6,4,ink)+pad(1,6,6,4,'25242b');
    case 'steering_wheel':return fill(steel)+pad(0,0,7,1,iron)+pad(0,2,4,1,steel)+pad(0,4,4,1,rubber);
    case 'switch':return fill(iron)+pad(2,0,2,2,'707482')+pad(2,3,2,2,steel)+
      pad(2,6,3,3,'690d13')+pad(5,6,3,3,'e91e27')+pad(9,0,4,2,iron);
    default:throw Error(name);
  }
}

function consoleBody(k,name,step) {
  const {r,move,repeat,fill,panel,gleam,shade,place,tile,bauble}=k;
  const wall=name.startsWith('wall'),ceiling=name.startsWith('ceiling'),retro=name.includes('nostromo');
  const kipti=name.endsWith('kipti'),tint=name.endsWith('tint');
  const caseColor=retro?'b2a893':kipti?'343941':steel;
  const oak=tile('timber',{color:kipti?'93552e':'926239',seed:185,count:3,depth:38});
  let stamp=0;
  function veneer(x,y,w,h) {
    const prefix="wood"+stamp+++"_";
    const border=wall||ceiling?.33:.11;
    const wood=place(x+border,y+border,w-2*border,h-2*border,oak);
    const crop=k.crop(wood,[x+border,y+border,w-2*border,h-2*border]);
    return panel(x,y,w,h,caseColor,border*.76)+crop.replaceAll('id="','id="'+prefix).replaceAll("url(#","url(#"+prefix);
  }
  function grille(x,y,w,h) {
    return panel(x,y,w,h,shade(caseColor,-39),.21)+
      repeat(4,i=>r(x+.48,y+.45+i*(h-.85)/4,w-.96,.22,ink)+r(x+.5,y+.67+i*(h-.85)/4,w-1,.1,caseColor));
  }
  function moduleFace(i) {
    let body=panel(0,0,4,4,caseColor,.25);
    if((wall||ceiling)&&i>3&&i<8)return body;
    if(!retro&&!kipti&&!wall&&!ceiling&&i>=8&&i<=10)return body;
    if(retro) {
      if(ceiling||wall) {
        return body+panel(.59,.7,2.82,2.64,'4b4743',.17)+repeat(4,j=>
          panel(.77+j*.64,.92,.52,2.16,['944737','60313b','3a4162','545377'][j],.12));
      }
      if(i===2)return body+grille(.25,.25,3.5,3.5);
      if(i===7)return body+panel(.68,.68,2.64,2.64,'918470',.24);
      if(i===4||i===6||i===3||i===13) {
        return body+panel(.37,.44,2.97,3.05,'332f2c',.22)+r(.72,.8,2.24,2.35,'193124')+
          repeat(5,j=>r(.84+.4*j,2.82-(j+step)%5*.31,.35,.22,'91ef84'))+
          gleam(.74,.85,1.8,2.2,.13)+bauble(3.59,2.55,.23,'ba6541');
      }
      return body+repeat(2,j=>r(.65,.92+1.11*j,2.7,.73,'252323')+
        r(.84,1.15+1.11*j,.37+((step+j*4+i)%8)*.27,.23,'9fdd89'))+
        repeat(4,j=>bauble(.88+j*.72,3.24,.25,j===step%4?'ffa453':'51414d'));
    }
    const wood=ceiling?i<8&&i>3:wall?i>=4:kipti?[0,7,8,10].includes(i):[2,8,9,10].includes(i);
    if(wood)return veneer(0,0,4,4);
    if(!wall&&!ceiling&&[1,3,5,6,7].includes(i))return body+grille(.25,1,3.5,2.7);
    return body+panel(.43,.48,3.14,1.67,rubber,.19)+repeat(3,j=>r(.86+.81*j,.83,.38,.94,steel))+
      panel(.74,2.56,2.52,1.03,kipti?'d9e0df':iron,.2)+r(1.12,2.87,1.77,.4,ink);
  }
  let body=fill(caseColor)+repeat(16,i=>move(i%4*4,Math.floor(i/4)*4,moduleFace(i)));
  if(ceiling||wall) {
    body+=retro?grille(0,4,4,4)+grille(4,4,12,4):veneer(0,4,4,4)+veneer(4,4,12,4);
    if(retro&&ceiling&&!tint)body+=repeat(3,j=>r(4.75+j*4,7.25,2.5,.25,'292e23')+
      r(4.75+j*4+step*.28,7.25,.5,.25,'a5ff7b'));
  } else if(retro)body+=grille(.17,8.2,11.66,3.6);
  else if(!kipti)body+=panel(0,4,12,1,steel,.12)+grille(0,5,12,3)+veneer(0,8,12,3.9);
  else body+=veneer(0,7.75,4,4)+veneer(0,11.75,4,4)+panel(8,10.75,4,.75,caseColor,.14)+
    panel(4,10.75,4,.75,caseColor,.13)+panel(4,6.5,4,1,caseColor,.13);
  if(!wall&&!ceiling&&!kipti&&!retro) {
    body+=repeat(4,i=>panel(i*4,0,4,1,steel,.11))+panel(0,8,12,1,steel,.13);
  }
  if(wall)body+=panel(0,8,4,.5,caseColor,.09);
  return body;
}
function glass(k,name,body) {
  const pane=(alpha,...boxes)=>'<g opacity="'+alpha/255+'">'+k.crop(body,...boxes)+'</g>';
  if(name==='big_red_button')return pane(255,[0,0,16,6])+
    pane(212,[2,6,4,1],[2,13,4,1],[0,8,1,4],[7,8,1,4])+pane(150,[2,7,4,1],[1,8,6,4],[2,12,4,1]);
  if(name==='indicator_light')return pane(255,[0,0,7,1])+pane(100,[10,0,3,16])+
    pane(223,[13,0,3,3],[13,4,3,12])+pane(224,[13,3,3,1]);
  return body;
}
module.exports=[...Object.keys(masks),'metal'].map(name=>({
  key:'block/'+name,alpha:name==='metal'?'opaque':'mapped',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    const cabinet=/panel|nostromo/.test(name);
    const units=cabinet?4:name==='control_link'?2:1;
    const draw=step=>{
      const body=cabinet?consoleBody(k,name,step):instruments(k,name);
      return masks[name]?k.crop(glass(k,name,body),...masks[name].map(box=>box.map(v=>v/units))):body;
    };
    if(name==='nostromo'||name==='ceiling_nostromo') {
      const strip=k.animate(8,{frames:[0,1,2,3,4,5,6,7],frametime:6,interpolate:true},draw);
      return {...strip,body:k.scale(4,4,strip.body),w:512,h:4096};
    }
    return k.atlas(k.scale(units,units,draw(0)),16*units);
  }
}));
