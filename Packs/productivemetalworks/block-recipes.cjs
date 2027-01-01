'use strict';
const entries=[];
function add(name,alpha,render,checks={}) {
  entries.push({key:'block/'+name,alpha,...checks,draw:context=>render(components(context),context)});
}

function animate(name,frames,animation,render,alpha='opaque',state) {
  add(name,alpha,(parts,{sheet})=>{
    const strip=sheet(Array.from({length:frames},(_,index)=>[render(parts,index,index/frames)]));
    return {...strip,mcmeta:{animation}};
  },{animation,frameCount:frames,...(state?{state}:{})});
}

const clays={
  black:'302c33',blue:'334988',brown:'715442',cyan:'68aaa5',gray:'686467',green:'455e43',
  light_blue:'57a2cb',light_gray:'a09b95',lime:'43924f',magenta:'a34891',orange:'954320',
  pink:'d794ab',purple:'532978',red:'732c29',white:'d9d6cb',yellow:'c1a441'
};

function components({use,sheet}) {
  const {bevel,rectangle,move,group,shade,polygon,turn}=use('core');
  const {bolt,strap}=use('hardware');
  const {compose,regular,ripples}=use('surface');
  function bricks(dye) {
    const color=clays[dye];
    if(!color) throw Error('Unknown refractory clay '+dye);
    return use('masonry')({rows:4,columns:2,color,mortar:shade(color,-42),edge:3.5,corner:4,
      joint:2,variation:13,depth:21,seed:37});
  }

  function capacitor(dye) {
    // RenderHelper centres a six-unit display from y=2 to y=14 on a 16-unit face.
    let body=bricks(dye)+bevel(30,5,68,118,7,5,'564c47',31)+bevel(35,11,58,106,3,5,'948779',-39);
    body+=rectangle(40,16,48,96,'271d21');
    for(let i=0;i<6;i++) body+=rectangle(40,18+16*i,48,12,'3c3032');
    for(const x of [35,93]) for(const y of [12,116]) body+=bolt(x,y,4,'baa483');
    return body;
  }

  function powerLevel() {
    // UVs start at the sprite origin. The renderer consumes the first 6 x 12 units, bottom up.
    let body=rectangle(0,0,48,96,'721718');
    for(let row=0;row<6;row++) body+=strap(0,row*16,48,15,'ed4128',47,0.65)+
      rectangle(4,row*16+3,7,9,'ffae48');
    return body;
  }

  function controller(lit,frame=0) {
    const pulse=Math.round(24*Math.sin(frame*Math.PI/8));
    const face=use('machinery')({machine:'smelter',mode:lit?'powered':'idle',color:'5d5958',
      trim:'aaa599',accent:shade('ed8729',pulse)});
    // The front layer covers only the central fitting. Expose the model's dyed backing.
    return move(20,22,group('scale(0.6875 0.65625)',compose({body:face,
      mask:'M0 10L10 0H118L128 10V118L118 128H10L0 118Z'})));
  }

  function glass(dye,tank) {
    const {layouts,atlas}=use('extension/layouts');
    const trim=clays[dye],accent=shade(trim,28);
    const layout=tank?'Vertical':'Full';
    const highlight=polygon([[22,44],[23,35],[36,22],[42,23]],'d4eff0')+
      polygon([[32,44],[32,40],[44,28],[42,36]],'f1ffff')+
      polygon([[94,104],[106,91],[104,99],[98,105]],'afd7da');
    const rows=tank?layouts.Vertical[2].map(mask=>[gauge(dye,mask)]):
      atlas({layout,trim,accent,width:16}).map((row,y)=>row.map((body,x)=>y===5&&x===1?'':body+highlight));
    const fusion={type:'fusion:connecting',render_type:'cutout'};
    if(tank) fusion.layout='vertical';
    return {body:rows[0][0],fusion:{...sheet(rows),mcmeta:{fusion},blankCells:tank?[]:[41]}};
  }

  function gauge(dye,mask) {
    const start=mask&1?0:16,end=mask&4?128:112;
    const aperture='M40 '+start+'H88V'+end+'H40Z';
    let body=compose({body:bricks(dye),mask:aperture,reverse:true});
    for(const x of [35,88]) body+=rectangle(x,start,5,end-start,'393539')+
      rectangle(x+1,start,2,end-start,'827973');
    for(const y of [40,80]) body+=strap(33,y,62,8,'786b61',28,0.55);
    if(start) body+=bevel(34,9,60,10,4,3,'90877a');
    if(end<128) body+=bevel(34,109,60,10,4,3,'786d62');
    return body+polygon([[44,33],[44,26],[49,21],[55,21]],'d5e7e7');
  }

  function casting(table,face) {
    const dark='29272b',iron='514c4b';
    let body=rectangle(0,0,128,128,dark)+bevel(1,1,126,126,6,7,iron);
    if(face==='top'&&!table) return compose({body,mask:'M8 8H120V120H8Z',reverse:true});
    if(face==='side') {
      body+=bevel(0,0,128,32,4,5,'5b5754')+rectangle(5,25,118,4,dark);
      for(const x of [0,104]) body+=bevel(x,32,24,96,3,5,'454144')+bolt(x+12,15,7,'898076');
      if(table) return compose({body,mask:'M24 32H104V128H24Z',reverse:true});
      body+=bevel(24,32,80,78,14,8,'383638',-20)+bevel(0,111,128,17,4,4,iron);
      for(const x of [42,64,86]) body+=bevel(x-5,52,10,38,4,3,dark,-17);
      return body;
    }
    body+=bevel(9,9,110,110,8,8,'363438',-25);
    if(face==='bottom') body+=bevel(21,21,86,86,18,8,'403c3e',17);
    else body+=polygon([[17,70],[70,17],[95,17],[17,95]],'ffffff',0.045);
    return body;
  }

  function tap() {
    const faces=[[0,0,10,4],[0,6,4,16],[4,4,8,8],[4,8,8,12],[8,4,12,8],[8,8,12,12],[12,0,16,10],[6,12,16,16]];
    return faces.map(([left,top,right,bottom])=>{
      const x=8*left,y=8*top,w=8*(right-left),h=8*(bottom-top);
      return rectangle(x,y,w,h,'262329')+bevel(x,y,w,h,3,4,'494547',24);
    }).join('')+bevel(33,65,30,30,4,4,'211e22',-24)+rectangle(40,72,16,16,'100f12');
  }

  function drain() {
    let body=bevel(32,32,64,64,8,6,'514b48')+bevel(39,39,50,50,7,6,'2a2628',-31);
    for(const x of [39,89]) for(const y of [39,89]) body+=bolt(x,y,4,'968776');
    return body+polygon(regular(64,64,17,8),'171418');
  }

  function coil(liquid,top,heat,phase) {
    const lit=!!heat;
    const glow=t=>lit?shade(heat,Math.round(29*Math.sin(2*Math.PI*(phase+t)))):'39373a';
    let body=rectangle(0,0,128,128,lit?shade(heat,-76):'18171b');
    if(liquid&&top) {
      for(let side=0;side<4;side++) {
        let quadrant=bevel(0,0,56,56,6,4,glow(side/4));
        for(let i=0;i<3;i++) quadrant+=bevel(5+16*i,5,12,46,4,3,glow(i/4+side/4),lit?43:18);
        body+=turn(90*side,quadrant);
      }
      return body+bevel(53,53,22,22,5,4,lit?'ffb447':'504b49');
    }
    if(top) {
      for(let y=0;y<8;y++) for(let x=0;x<8;x++) {
        body+=bevel(x*16+2,y*16+2,12,12,3,2,glow((x+y)/8),lit?42:17);
      }
      return body;
    }
    for(let x=0;x<128;x+=32) {
      for(let y=0;y<128;y+=liquid?128:32) {
        const color=glow((y+x)/128);
        body+=bevel(x+3,y,10,liquid?122:26,3,2,color)+bevel(x+19,y,10,liquid?122:26,3,2,color);
        if(y===96||liquid) body+=bevel(x+3,116,26,8,2,2,color);
      }
    }
    return body;
  }

  function meat(top) {
    if(!top) return ripples('b65348',39,4,0.94)+compose({body:ripples('e99c83',24,7,0.64),opacity:0.28});
    let body=use('rock')({color:'cf7360',depth:16,count:9});
    for(const [radius,color] of [[25,'a84439'],[21,'efb49c'],[16,'ffe5cf'],[9,'c37667']]) {
      body+=polygon(regular(64,64,radius,7,0.3),color);
    }
    return body;
  }

  function bone() {
    const body=use('rock')({color:'f2daca',depth:13,count:7});
    return compose({body,mask:'M48 0H80V48H128V80H80V128H48V80H0V48H48Z'});
  }
  return {bricks,glass,capacitor,powerLevel,controller,casting,tap,drain,coil,meat,bone};
}

for(const dye of Object.keys(clays)) {
  add(dye+'_fire_bricks','opaque',parts=>parts.bricks(dye),{repeat:['x','y']});
  add(dye+'_foundry_capacitor_front','opaque',parts=>parts.capacitor(dye));
  for(const kind of ['window','tank']) {
    add(dye+'_foundry_'+kind+'_front','cutout',parts=>parts.glass(dye,kind==='tank'));
  }
}
add('foundry_tank_front','cutout',parts=>parts.glass('gray',true).body);
add('power_level','cutout',parts=>parts.powerLevel());
add('foundry_drain_front','cutout',parts=>parts.drain());
add('foundry_tap','cutout',parts=>parts.tap());
add('foundry_controller_front_off','cutout',parts=>parts.controller(false));
animate('foundry_controller_front_on',16,{frametime:5},(parts,index)=>parts.controller(true,index),'cutout',
  {other:'block/foundry_controller_front_off',eachFrame:true,regions:[[2,2,14,14]]});
for(const kind of ['basin','table']) for(const face of ['bottom','side','top']) {
  const cutout=face===(kind==='table'?'side':'top');
  add('casting_'+kind+'_'+face,cutout?'cutout':'opaque',parts=>parts.casting(kind==='table',face));
}
add('fire_clay','opaque',(_, {use})=>use('rock')({color:'ae886f',depth:17,count:14}),{repeat:['x','y']});
add('bone','cutout',parts=>parts.bone());
for(const face of ['top','side']) {
  const top=face==='top';
  add('meat_block_'+face,'opaque',parts=>parts.meat(top));
  for(const [type,heat] of [['high_powered','56a6f1'],['powered','e33524'],['liquid','f58122']]) {
    const liquid=type==='liquid',name=type+'_heating_coil_'+face;
    add(name+'_off','opaque',parts=>parts.coil(liquid,top,null,0));
    animate(name+'_on',liquid?(top?60:31):16,{frametime:3},(parts,i,phase)=>parts.coil(liquid,top,heat,phase),
      'opaque',{other:'block/'+name+'_off',eachFrame:true,regions:[[0,0,8,8],[8,8,16,16]] ,allowOutside:true});
  }
}

for(const flow of [false,true]) {
  const frameCount=flow?16:20;
  const animation=flow?{frametime:3}:{frametime:2,frames:Array.from({length:38},(_,i)=>Math.min(i,38-i))};
  add('fluid/molten_metal'+(flow?'_flow':''),'opaque',(_, {use,sheet})=>{
    const fluid=use('fluid');
    const strip=sheet(Array.from({length:frameCount},(_,i)=>[fluid({color:'c9c9c9',glow:'ffffff',
      depth:34,bands:5,bubbles:flow?10:0,phase:i/(flow?16:38),flow})]));
    if(flow) {
      strip.body=use('core').group('scale(2)',strip.body);
      strip.w*=2;
      strip.h*=2;
    }
    return {...strip,mcmeta:{animation}};
  },{animation,frameCount});
}
module.exports=entries;
