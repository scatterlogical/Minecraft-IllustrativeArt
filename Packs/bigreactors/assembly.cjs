'use strict';
const finishes={
  'reactor/basic':['a39f99','6e6c68'],
  'reactor/reinforced':['696970','41404a'],
  'turbine/basic':['a7a9ab','456877'],
  'turbine/reinforced':['596372','314856'],
  energizer:['45485e','63657d'],
  fluidizer:['c1bab6','938484'],
  reprocessor:['495f53','d6b72b']
};
module.exports=function assembly(use,family,part,t) {
  const {rectangle,polygon,turn,move,shade}=use('core');
  const {fill,path}=use('surface');
  const {repeat,radial,scale,pane,plate,band,eye,power}=use('decor/instruments');
  const {tube,disk,bolt,corners,strap}=use('hardware');
  const [color,trim]=finishes[family];
  const reactor=family.startsWith('reactor'),turbine=family.startsWith('turbine');
  const energizer=family==='energizer',green=family==='reprocessor';
  const dark='24222d',alloy='a9a7a9',gold='ecbd28';
  const light=shade(color,24),edge=green?'5a7467':trim;
  if(part.startsWith('glass.')) {
    return use('decor/sealed-glass')(use,{open:Number(part.split('.')[1]),metal:trim,stripes:reactor});
  }
  if(part.startsWith('fuelrod_')) {
    // The live fuel column is a separate quad. Side posts occupy UV 0..3, 6..10 and 13..16.
    const darkMetal=shade(trim,-11);
    const columns=tube(0,0,24,128,color,30)+tube(48,0,32,128,color,32)+tube(104,0,24,128,color,30);
    if(part==='fuelrod_cap')return columns+turn(90,columns)+corners(darkMetal,7,12)+bolt(64,64,11,trim);
    const side=columns+band(edge,16)+turn(180,band(edge,16))+corners(color,5,9);
    return part==='fuelrod_horizontal'?turn(90,side):side;
  }
  if(part==='rotorblade') {
    // Blades read just the first one or two UV units along either axis.
    const metal=shade(color,-61);
    const blade=rectangle(0,0,128,16,shade(metal,-23))+rectangle(0,0,128,14,metal)+
      rectangle(0,0,128,3,shade(metal,20))+
      polygon([[18,8],[94,8],[109,5],[86,5]],shade(metal,13));
    // Match the four terminals. Each 16 by 2 strip is stretched across a 16 by 14 vane.
    const cross=rectangle(0,0,16,16,metal)+rectangle(14,14,2,2,shade(metal,-23))+
      polygon([[0,0],[16,0],[16,3],[3,3],[3,16],[0,16]],shade(metal,20));
    return fill(metal)+blade+turn(-90,blade)+cross;
  }
  if(part==='rotorshaft')return tube(0,0,128,128,shade(color,-49),43)+
    repeat(2,i=>rectangle(10+i*102,0,6,128,shade(color,-76)));
  const framed=reactor||turbine;
  // Non-riveted casings are continuous sheets. Continue both ribbons through the neighbouring tile.
  const gleam=points=>polygon(points,'f8faff',.067);
  const polished=fill(color)+gleam([[0,79],[79,0],[108,0],[0,108]])+gleam([[79,128],[128,79],[128,108],[108,128]])+
    gleam([[32,128],[128,32],[128,41],[41,128]])+gleam([[0,32],[32,0],[41,0],[0,41]]);
  const shell=framed?plate(color,5)+corners(edge,5,11):polished;
  const border=radial(4,band(edge,7))+corners(color,5,8);
  if(part.startsWith('casing_')) {
    if(part==='casing_single')return shell+border;
    const stiffener=reactor?move(0,16,band(edge,10))+repeat(2,i=>bolt(21+i*86,21,5,light)):
      turbine?band(edge,9)+repeat(2,i=>move(19+i*74,0,strap(0,0,16,16,trim,24))):band(edge,9);
    return shell+part.split('_').slice(1).map(k=>turn(({up:0,left:-90,down:180,right:90})[k],stiffener)).join('');
  }
  if(part==='plating')return shell;
  if(part==='assembledplating')return shell+corners(edge,5,9);
  if(part==='collector'||part==='platingio') {
    if(!green)return shell+repeat(4,i=>pane(24,30+i*20,80,10,trim,3,-22));
    return shell+repeat(3,i=>pane(19+12*i,19+12*i,90-24*i,90-24*i,shade(color,-19*i),6,-24))+
      (part==='collector'?disk(64,64,16,dark,8):'');
  }
  if(part==='bearing')return shell+radial(4,strap(55,0,18,64,trim,28))+
    disk(64,64,44,edge)+disk(64,64,36,alloy,10)+disk(64,64,27,dark,10,-24)+
    radial(4,bolt(64,33,5,alloy))+disk(64,64,16,shade(dark,-21),8);
  if(part==='controlrod')return shell+radial(4,pane(17,17,40,40,edge,5)+
    pane(23,23,28,28,'ecebea',4)+disk(37,37,9,dark,6,-23));
  const boxed=!framed&&!part.includes('assembled')&&
    (part==='controller'||energizer&&part!=='controller_on'&&part!=='controller_off');
  const base=shell+(boxed?border:'');
  const display=(x,y,w,h,screen)=>pane(x-5,y-5,w+10,h+10,edge,6,-32)+pane(x,y,w,h,screen,4,-21)+
    polygon([[x+5,y+5],[x+w*.55,y+5],[x+19,y+h-6],[x+5,y+h-6]],'ecfffc',.11);
  if(part.startsWith('controller')) {
    const ready=part.endsWith('_on');
    const led=ready?'fcce44':t?'df292b':'453943';
    const signal=path('M32 51H42L48 44L53 59L60 29L67 64L75 42L82 50H96V54H80L76 50L66 75'+
      'L60 47L54 68L47 52L44 55H32Z','acf69c');
    return base+display(21,22,86,56,ready?'27754a':'302d38')+(ready?signal:'')+
      pane(39,87,50,22,edge,3)+pane(44,91,40,14,led,3)+(ready||t?rectangle(50,94,26,3,shade(led,51)):'');
  }
  if(part.startsWith('charging'))return base+display(26,26,76,76,'13504e')+repeat(4,i=>{
    const color=t===i+1?'28ed75':'308883';
    return pane(32,81-i*17,64,14,color,3);
  });
  if(part.startsWith('computerport')) {
    const linked=part.endsWith('_connected');
    return base+pane(25,54,78,52,edge)+pane(32,62,64,37,dark,4,-26)+strap(35,64,58,12,'2b79ca',24)+
      repeat(5,i=>rectangle(40+i*11,84,4,9,'c5a971'))+pane(46,24,36,10,linked?'43e983':'c4202f',2);
  }
  const markers=c=>radial(4,polygon([[16,30],[16,16],[30,16],[27,22],[22,22],[22,27]],c));
  const active=part.includes('_active');
  const accents=active?markers('e85b2d'):part.includes('mekanism')?markers('ce78e9'):'';
  if(part.startsWith('creative_'))return base+radial(4,strap(39,19,50,10,reactor?'347cdf':'cf2636',28))+
    pane(32,32,64,64,edge)+eye('ac24d3');
  if(part.startsWith('redstoneport'))return base+pane(32,32,64,64,edge)+eye(part.endsWith('_on')?'ee292c':'741d2d');
  if(part.startsWith('powertap_')||part==='powerport')return base+accents+
    pane(30,30,68,68,edge,6,-33)+pane(37,37,54,54,gold)+scale(.43,power('fff7b2'));
  const fluid=part.startsWith('fluidport_');
  const flow=part.startsWith('accessport_');
  const energy=part.startsWith('powerportfe_');
  if(fluid||flow||energy||part.endsWith('injector')||part.includes('injector_')||part.startsWith('outputport')) {
    // Preserve mod-specific colours. Hot and cold reverse between the reactor and turbine.
    const connected=part.endsWith('_connected');
    const outward=fluid?part.includes('_hot')===reactor:flow?part.includes('_in'):
      energy?part.includes('_output'):part.startsWith('outputport');
    const ink=outward?(connected?'32df78':'116957'):(connected?'ec2937':'812026');
    const crown=polygon([[41,25],[64,7],[87,25],[75,25],[75,37],[53,37],[53,25]],shade(ink,-41))+
      polygon([[46,23],[64,10],[82,23],[72,23],[72,34],[56,34],[56,23]],ink)+
      polygon([[46,23],[64,10],[71,15],[63,15],[54,23]],shade(ink,32));
    const arrows=radial(4,outward?crown:move(0,-84,turn(180,crown)));
    const round=part.includes('fluid')||(family==='fluidizer'&&part.startsWith('output'));
    const ring=part.startsWith('accessport_fluid')?disk(64,64,41,gold,10):'';
    const socket=energy?eye(gold,64,64,25):round?
      disk(64,64,25,edge,8)+eye('e3e2df',64,64,20):
      pane(39,39,50,50,edge)+pane(45,45,38,38,'e1dedc',4);
    return base+accents+ring+arrows+socket;
  }
  throw Error('Unknown part '+family+'/'+part);
};
