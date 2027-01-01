'use strict';
const collection=require('../../Workshop/blocks/collection.cjs');
const source=require('./model-inputs.json');
const portable=require('./portable.cjs');

// The two controller quads exchange the light during frames 7 through 10, inclusive.
for(const variant of ['nearly_off','nearly_on']) {
  const key='controller/cutouts/'+variant;
  source.motion[key].blankCells=[7,8,9,10];
  source.motion[key+'_gray'].blankCells=[0,1,2,3,4,5,6,11];
}
const dyes={
  black:'494450',blue:'4272d6',brown:'95512f',cyan:'22c5d8',gray:'737181',green:'52822f',
  light_blue:'76caf2',light_gray:'bdc3c3',lime:'9ed947',magenta:'e161cf',orange:'f49c35',pink:'e493ae',
  purple:'a253db',red:'dc4736',white:'e1e8ed',yellow:'f9da54',inactive:'393646',off:'393646',
  error:'ee4038',unpowered:'383542'
};
const consoles=['grid','crafting_grid','pattern_grid','autocrafting_monitor','autocrafter_manager'];
const drives=['disk_drive','disk_interface','storage_monitor'];
const tiers={'1k':1,'4k':2,'16k':3,'64k':4,'64b':1,'256b':2,'1024b':3,'4096b':4,creative:5};

function openings(unit,side) {
  if(consoles.includes(unit))return [[24,24,80,72]];
  if(unit==='constructor'||unit==='destructor')return [[8,8,112,112]];
  if(unit==='autocrafter') {
    if(side==='top')return [[56,56,16,16]];
    return [[48,32,32,8],...[56,76,96].flatMap(y=>[[24,y,18,8],[86,y,18,8]])];
  }
  if(unit==='controller')return [[24,24,80,80]];
  if(unit==='disk_interface')return [[24,24,80,8]];
  if(unit==='relay'&&side==='in')return [[32,32,64,64]];
  if(['network_receiver','network_transmitter','relay'].includes(unit)) {
    const one=unit==='network_transmitter';
    const x=one?50:44,w=128-2*x;
    return [[x,10,w,12],[x,106,w,12],[10,x,12,w],[106,x,12,w]];
  }
  if(unit==='security_manager') {
    if(side==='top')return [[24,24,80,80]];
    const start=side==='front'?66:34;
    return Array.from({length:side==='front'?3:5},(_,i)=>{
      const w=side==='left'?12:side==='right'?28:20;
      return [[40-w/2,start+i*16,w,10],[88-w/2,start+i*16,w,10]];
    }).flat();
  }
  throw Error('Missing cutout geometry '+unit+'/'+side);
}

function screenGlow(ctx,unit,side,hue,i,t) {
  const {rectangle,bevel,shade,turn,polygon}=ctx.use('core');
  const {disk}=ctx.use('hardware');
  const {screen,field,phosphor}=ctx.use('composition/terminal');
  const lit=!['inactive','off','unpowered'].includes(hue);
  const color=dyes[hue];
  const pulse=Math.sin(t*2*Math.PI);
  if(consoles.includes(unit))return screen(unit,color,lit);
  if(unit==='constructor'||unit==='destructor') {
    const remove=unit==='destructor';
    return field(lit?(remove?'eb766d':'64dbf9'):'484b56',lit?t:0,remove);
  }
  if(unit==='controller') {
    const warning=hue.startsWith('nearly');
    const gray=hue.endsWith('_gray');
    if(warning&&gray!==(i>=7&&i<=10))return rectangle(0,0,128,128,'000000',0);
    const base=warning?(gray?'555157':'ed4a35'):color;
    const trace=lit?shade(base,pulse*17):base;
    const plane=rectangle(24,24,80,80,'292635')+bevel(26,26,76,76,7,3,'343244',-24);
    let body=plane+disk(64,64,14,trace,6,30);
    for(let a=0;a<4;a++)body+=turn(a*90,polygon([[27,36],[52,36],[52,26],[58,26],
      [58,43],[33,43],[33,50],[27,50]],trace)+polygon([[64,28],[71,28],[69,49],[63,52]],trace));
    return body;
  }
  if(unit==='detector')return lit?disk(64,51,15,color,7,35):bevel(56,40,16,24,2,2,color);
  if(unit==='wireless_transmitter') {
    // Both #cutout models sample the mast cap separately at U7..9, V6..8.
    const cap=rectangle(56,48,16,16,shade(color,-18));
    return cap+(lit?disk(64,64,16,color,7,36):bevel(56,48,16,16,3,2,color));
  }
  if(unit==='security_manager'&&side==='top') {
    return rectangle(24,24,80,80,'292635')+slotsWithKey(ctx,color);
  }
  if(unit==='relay'&&side==='in') {
    return rectangle(32,32,64,64,'242632')+bevel(33,33,62,62,8,5,color)+bevel(39,39,50,50,6,5,'323039');
  }
  return openings(unit,side).map(([x,y,w,h])=>rectangle(x,y,w,h,'211f2d')+phosphor(x,y,w,h,color)).join('');
}

function slotsWithKey(ctx,color) {
  const {disk}=ctx.use('hardware');
  const {bevel,polygon}=ctx.use('core');
  return disk(64,52,21,color,7,27)+disk(64,53,13,'272731',7,12)+bevel(35,48,58,45,6,4,color)+
    disk(64,65,8,'25232c',6,14)+polygon([[61,64],[67,64],[71,83],[57,83]],'25232c');
}

function enclosure(ctx,unit,side) {
  const {cover,lip,rack,dark,rim,slots,steel}=ctx.use('composition/terminal');
  const {within}=ctx.use('pilot/flux');
  const {bevel,turn,polygon}=ctx.use('core');
  const {disk}=ctx.use('hardware');
  let body=cover();
  if(consoles.includes(unit)) {
    body+=lip(19,18,90,84,dark)+bevel(43,106,42,6,1,1,rim);
  } else if(unit==='controller') {
    body=cover(side==='off'?'73717b':'8a8990')+lip(17,17,94,94,rim);
  } else if(unit==='constructor'||unit==='destructor') {
    body=bevel(0,0,128,128,0,4,dark);
  } else if(unit==='autocrafter') {
    body+=lip(16,18,96,92,dark);
    if(side==='top')body+=disk(64,64,34,rim,6,27)+disk(64,64,22,dark,6,-31);
    else body+=bevel(49,53,30,50,5,3,rim,-27)+slots(54,62,20,3,11);
  } else if(unit==='disk_interface') {
    body=rack(false)+bevel(18,18,92,20,3,3,dark,-21);
  } else if(unit==='security_manager') {
    if(side==='top')body+=lip(17,17,94,94,dark);
    else {
      body+=lip(17,side==='front'?60:24,94,side==='front'?63:99,dark);
      if(side==='front')body+=bevel(28,22,72,31,5,3,rim)+bevel(38,32,52,10,3,2,dark,-30);
    }
  } else if(unit==='network_transmitter'||unit==='network_receiver'||unit==='relay') {
    const reverse=unit==='network_receiver'||side==='in';
    body+=lip(24,24,80,80,rim)+disk(64,64,29,dark,6,-22);
    if(unit==='relay'&&side==='out')body+=bevel(35,35,58,58,6,4,steel,-24);
    if(side!=='in')body+=turn(reverse?180:0,polygon([[44,64],[64,43],[84,64],[73,64],[73,80],
      [55,80],[55,64]],'adb2bc'));
  } else throw Error('Missing housing '+unit);
  return within(body,openings(unit,side),true);
}

function storage(ctx,unit,name) {
  const tier=tiers[name.split('_')[0]];
  if(!tier)throw Error(name);
  const c=['','62d454','57d9ef','ebbb36','e77b38','37343c'][tier];
  return ctx.use('composition/terminal').storage(tier,unit==='fluid_storage_block',c);
}

function hardware(ctx,unit,name) {
  const {cover,casework,rack,slots,rim,steel,dark,ink,cable}=ctx.use('composition/terminal');
  const {rectangle,bevel}=ctx.use('core');
  const {disk}=ctx.use('hardware');
  switch(unit) {
    case 'disk':
      if(name==='leds')return ['39343e','3aedfe','ffbd3b','ed4a38']
        .map((color,i)=>rectangle(i*8,0,8,8,color)+bevel(i*8,0,8,8,1,1,color,26)).join('');
      return rectangle(0,0,128,32,name==='fluid_disk'?'53acbc':'949299')+
        bevel(16,0,96,15,1,2,name==='fluid_disk'?'77d2dd':'bcb9b3')+
        bevel(24,16,24,16,2,2,rim)+bevel(64,16,24,16,2,2,rim);
    case 'portable_grid':return portable(ctx,name.slice(14));
    case 'cable':return name==='part_border'?cover('4c4a55'):cable(dyes[name]);
    case 'detector':
      if(name==='side')return rectangle(0,0,128,128,rim)+bevel(0,88,128,40,1,5,steel)+
        bevel(56,56,16,32,2,3,'746559');
      return name==='bottom'?casework(unit,'bottom'):cover()+disk(64,64,24,dark,8,24);
    case 'wireless_transmitter':return rectangle(56,64,16,64,rim)+bevel(56,64,16,64,1,3,steel);
    case 'storage_monitor':return cover()+bevel(11,11,106,106,6,5,ink,-32);
    case 'disk_drive':return rack(true);
    case 'machine_casing':return name==='end'?cover()+bevel(20,20,88,88,6,4,rim,-26):
      cover()+slots(23,21,82,6,15);
    case 'interface':return cover()+bevel(22,22,84,84,8,5,dark,-30)+
      bevel(34,34,60,60,6,5,name==='active'?'c7c6c2':'696973')+slots(43,47,42,3,14);
    case 'side':return casework('machine','left');
    case 'bottom':return casework('machine','bottom');
    default:throw Error('Unknown Refined Storage component '+unit);
  }
}
module.exports=collection(source,face=>{
  for(const key of source.keys) {
    const [unit,part,sub,variant]=key.split('/');
    const front=part==='front';
    if(part==='cutouts') {
      face(key,'cutout',(ctx,i,t)=>screenGlow(ctx,unit,variant?sub:'front',variant||sub,i,t));
    } else if([...consoles,...drives].includes(unit)&&!front) {
      face(key,'opaque',ctx=>ctx.use('composition/terminal').casework(unit,part));
    } else if(['autocrafter','relay','security_manager','controller','network_transmitter','network_receiver',
      'constructor','destructor','disk_interface',...consoles].includes(unit)) {
      face(key,'cutout',ctx=>enclosure(ctx,unit,part));
    } else if(unit==='storage_block'||unit==='fluid_storage_block') {
      face(key,'opaque',ctx=>storage(ctx,unit,part));
    } else {
      face(key,source.masks[key]?'cutout':'opaque',ctx=>hardware(ctx,unit,part));
    }
  }
});
