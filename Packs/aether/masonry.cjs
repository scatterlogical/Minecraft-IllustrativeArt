'use strict';

function indicator(ctx,name) {
  const {bevel,polygon,rectangle,facets}=ctx.use('core');
  const {disk}=ctx.use('hardware');
  const black='171427';
  switch(name) {
    case 'exclamation':return facets([[49,14],[81,14],[74,78],[56,80]],
      [[55,19],[74,19],[69,73],[60,75]],'cd342b',47,black)+disk(65,98,15,'da4032',6)+disk(65,98,9,black,6);
    case 'door':return bevel(25,39,78,56,5,7,'529fda',42)+
      polygon([[55,34],[86,20],[86,108],[55,95]],'6ab8f8')+polygon([[61,39],[79,31],[79,96],[61,90]],black)+
      disk(68,70,4,'77bff1',5);
    case 'treasure':return bevel(26,35,76,54,6,7,'bb52d5',48)+bevel(32,42,64,40,4,3,black)+
      rectangle(29,54,70,7,'da71ed')+bevel(56,53,16,15,2,2,'c54ade');
    case 'lock':return disk(64,49,25,'deb84d',9,35)+bevel(49,54,30,52,6,4,'d7b450',29)+
      disk(64,49,17,black,9)+polygon([[57,54],[71,54],[73,97],[55,97]],black);
  }
}

function brick(ctx,kind) {
  const {polygon,shade,bevel,move,group}=ctx.use('core');
  const {disk}=ctx.use('hardware');
  const angel=kind.includes('angelic'),fire=kind.includes('hellfire');
  const stone=angel?'c5a77e':fire?'93453e':'74747a';
  const lit=kind.startsWith('light_')||kind==='sentry_stone';
  const shine=angel?'fff2a8':fire?'fc5522':'6584cd';
  let body=ctx.use('masonry')({color:stone,mortar:shade(stone,-50),stagger:0,rows:2,columns:2,bounded:true,
    edge:5,depth:26,corner:4,bend:0.6});
  const positions=fire?[[96,32],[32,96]]:angel?[[96,32],[32,96]]:[[32,32],[96,96]];
  for(const [i,[x,y]] of positions.entries()) {
    const pigment=lit?shine:shade(stone,-30);
    const stroke=ctx.use('composition/grove').branch;
    let seal=disk(x,y,22,shade(stone,-15),6,-26);
    if(angel) {
      seal+=bevel(x-15,y-15,30,30,3,4,pigment,26)+disk(x,y,9,lit?'fffbd0':stone,5);
    } else if(fire) {
      const flame=[[0,-20],[12,-6],[17,6],[9,15],[-6,18],[-17,8],[-10,-8],[-6,2]];
      seal+=move(x,y,polygon(flame,pigment)+group('scale(0.54)',polygon(flame,lit?'ffab30':stone)));
    } else {
      const nodes=[[-12,9,0.45],[-16,-3,1],[-6,-14,1],[11,-12,1],[16,3,1.1],[7,13,1],[-5,7,1],[1,-2,0.3]];
      seal+=move(x,y,group('rotate('+i*172+')',stroke(91,nodes,5,pigment)));
    }
    body+=seal;
  }
  return body;
}

function unstable(ctx,age) {
  const {shade}=ctx.use('core');
  let body=ctx.use('rock')({color:'221833',count:10,depth:14,openPlanes:false,gap:0.06,variation:11});
  if(!age)return body;
  const {ribbon}=ctx.use('ribbon').carving(37,0.84);
  const cracks=[
    [[-5,34,1],[8,34,1],[26,42,0.9],[43,38,1.5],[64,55,1.2],[100,28,1.1],[116,34,1],[133,34,1]],
    [[64,55,1.2],[76,79,1.05],[57,93,0.65],[51,121,1],[51,134,1]],
    [[51,-6,1],[51,8,1],[38,27,0.7],[43,38,1.5]],
    [[76,79,1],[102,82,0.8],[95,102,0.33],[107,118,0]],
    [[26,42,0.9],[30,74,1],[14,90,0.77],[22,104,0]]
  ];
  const tint=['','461e2a','ad3920','ff8223'][age];
  for(const nodes of cracks) {
    const {band}=ribbon(nodes,2+age*1.9,{edge:true});
    body+=band(-1.4,1.4,'220e16')+band(-0.94,0.68,tint)+band(-0.48,-0.1,shade(tint,age*19));
  }
  return body;
}

function portal(ctx,t) {
  const {wrap,polygon,group}=ctx.use('core');
  const {ripples,tau,compose}=ctx.use('surface');
  const backdrop=ripples('345cca',16,4,0.75,tau*t,1);
  let current='';
  for(const [i,[x,y]] of [[12,43],[63,102],[101,25],[35,10]].entries()) {
    const flare=polygon([[-36,1],[-14,-5],[12,-3],[3,0],[31,1],[-7,5],[-3,2]],'8ad8ff',0.16);
    current+=wrap((x+t*128)%128,y+5*Math.sin(t*tau+i),group('rotate(-12)',flare),41);
  }
  return compose({body:backdrop+current,opacity:0.73})+current;
}

module.exports=function masonry(ctx,n,t) {
  const {bevel,polygon,turn}=ctx.use('core');
  const {pillar}=ctx.use('composition/architectural');
  if(n.startsWith('unstable_obsidian_'))return unstable(ctx,Number(n.at(-1)));
  if(n.endsWith('_stone'))return brick(ctx,n);
  switch(n) {
    case 'pillar_top':return pillar('ebd7c9',true,18);
    case 'pillar_side':return pillar('ebd7c9',false,22);
    case 'pillar_carved':return ctx.use('relief')({motif:'quartz',color:'ebd7c9',width:6,depth:24});
    case 'aether_portal':return portal(ctx,t);
    case 'present_side':
    case 'present_top': {
      const bow=bevel(54,0,20,128,0,3,'b53d46',24);
      let box=ctx.use('surface').fill('30672d')+bevel(0,0,128,128,3,7,'58ac58',25)+bow;
      if(n==='present_side')return box+bevel(0,0,128,25,1,3,'6ec36b',22)+bow;
      box+=turn(90,bow);
      for(const a of [0,180])box+=turn(a,polygon([[64,64],[27,41],[17,47],[16,72],[32,74]],'912634')+
        polygon([[59,62],[30,45],[21,51],[32,64]],'eb6363'));
      return box+bevel(52,52,24,24,6,4,'d94a4f',21);
    }
    default:return indicator(ctx,n);
  }
};
