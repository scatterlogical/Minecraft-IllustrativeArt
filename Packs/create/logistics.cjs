'use strict';
const openings=require('./openings.cjs');
const metals={andesite:'858982',brass:'ce9b4d',copper:'ba6846'};

function diode({use},name,state) {
  const {brass,steel,rolled,surround}=use('legacy/rolling-stock');
  const {strap,tube,disk}=use('hardware');
  const {rectangle,bevel,shade}=use('core');
  const active='eb2317',dim='561c1a';
  const golden=name!=='pulse_timer'&&name!=='amethyst_diode_base',band=golden?brass:'9867c0';
  const input=state?.startsWith('powered')?active:dim,output=state?.endsWith('powering')?active:dim;
  let body=rolled(steel);
  for(const y of [0,96])body+=strap(0,y,128,32,'989693',24);
  if(name.startsWith('powered')) {
    body+=surround(0,steel,11,false)+rectangle(0,48,128,32,name==='powered_latch'?active:dim)+
      tube(49,87,30,41,input,27)+bevel(15,22,98,84,12,8,output,21)+bevel(27,32,74,64,10,8,brass,28);
    return body;
  }
  body+=strap(0,31,128,66,brass,31);
  for(const x of [0,105])body+=tube(x,32,23,64,band,36);
  if(!state)return body;
  body+=tube(55,0,18,39,output,23)+tube(51,89,26,39,input,24);
  if(name==='pulse_extender')body+=bevel(29,10,70,42,12,7,output,22)+bevel(39,21,50,25,8,4,steel,18);
  const trim=state==='item'?active:'e1d7c2';
  return body+bevel(29,29,70,70,7,6,trim,24)+bevel(38,38,52,52,5,4,shade(brass,-21),-24)+
    disk(64,64,21,brass,8,36,4);
}

function funnel({use},type,mode) {
  const metal=metals[type];
  const {compose,rolled,bearing,black,iron,surround}=use('legacy/rolling-stock');
  const {rectangle,polygon,shade,bevel,group}=use('core');
  const {tube,strapFace:strap,bolt}=use('hardware');
  const {fit}=compose();
  if(mode==='frame')return surround(0,metal,16,false)+
    [0,90,180,270].map(a=>group('rotate('+a+' 64 64)',polygon([[14,14],[30,14],[14,30]],metal))).join('');
  if(mode==='powered'||mode==='unpowered') {
    const power=mode==='powered'?'bd1711':'581514';
    return strap(0,0,128,16,metal,26)+strap(0,112,128,16,metal,26)+tube(0,15,16,99,metal,25)+
      tube(16,16,32,96,power,27)+tube(64,16,16,96,metal,24)+tube(80,16,16,96,power,28)+
      tube(112,16,8,96,metal,19)+tube(120,16,8,96,power,21);
  }
  if(mode==='neutral'||mode==='push'||mode==='pull') {
    let body=tube(0,0,16,256,metal,29)+tube(112,0,16,256,metal,29)+
      strap(0,0,128,48,metal,29)+strap(0,208,128,48,metal,29);
    for(const y of [23,232])for(const x of [23,102])body+=bolt(x,y,8,metal);
    const side=(x,y,h)=>{
      let part=tube(x,y,48,h,metal,29);
      if(mode!=='neutral') {
        const mid=y+h*0.5;
        let arrow=polygon([[6,mid-25],[35,mid],[6,mid+25],[6,mid+11],[21,mid],[6,mid-11]],shade(metal,-53));
        if(mode==='push')arrow=group('translate(48 0) scale(-1 1)',arrow);
        part+=group('translate('+x+' 0)',arrow);
      }
      return part;
    };
    body+=side(128,0,152)+side(176,0,128);
    if(mode==='neutral') {
      body+=strap(128,160,128,48,metal,26)+strap(128,208,128,48,metal,26);
      if(type==='brass')body+=tube(224,0,32,128,metal,21);
    } else {
      body+=side(176,128,128);
      if(mode==='pull'&&type==='brass')body+=tube(232,80,16,144,metal,18);
    }
    return {w:256,body};
  }
  const rubber='393335';
  let body=rectangle(0,0,256,256,iron)+bearing(48,48,46,iron)+strap(0,94,105,22,iron,17)+
    tube(192,0,40,96,shade(metal,-19),22)+tube(248,16,8,72,metal,23);
  for(const [x,y,w,h] of [[96,0,96,96],[0,128,96,128]]) {
    body+=fit(x,y,w,h,rolled(rubber)+surround(0,metal,15,false))+tube(x+w/2-4,y+10,8,h-20,black,14);
  }
  body+=tube(96,128,16,108,metal,19)+tube(120,128,24,128,metal,19)+tube(144,144,32,96,rubber,22);
  for(let y=96;y<256;y+=20)body+=strap(176,y,80,20,shade(metal,-28),18);
  return {w:256,body:openings('funnel/'+type+'_funnel',body)};
}

function tunnel({use,sheet},type,mode) {
  const {connected,surround,rolled,compose,iron}=use('legacy/rolling-stock');
  const {rectangle,polygon,shade}=use('core');
  const {tube,strap,bolt}=use('hardware');
  const color=metals[type],brass=type==='brass';
  function lid(mask) {
    let body=rolled(color)+surround(mask,color,14,false);
    if(mask)body+=bolt(64,64,11,shade(color,13));
    return body;
  }
  if(mode==='top')return lid(0);
  if(mode==='top_connected')return connected(sheet,'vertical',lid);
  if(mode==='top_window')return surround(0,color,22,false)+(brass?
    surround(0,'add1d2',31,false)+surround(0,color,22,false)+
      polygon([[76,93],[92,76],[93,84],[83,94]],'edfaff'):
    tube(32,22,16,84,iron,17)+tube(80,22,16,84,iron,17));
  const {fit}=compose();
  let body=rectangle(0,0,256,168,brass?'9ac5c8':iron)+fit(0,0,128,168,lid(0))+
    strap(0,0,128,48,color,24)+strap(128,0,128,48,color,24)+strap(128,136,128,32,color,23);
  for(const x of [128,233])body+=tube(x,48,23,88,color,21);
  if(!brass)body+=tube(160,55,16,68,iron,22)+tube(208,55,16,68,iron,22);
  return {w:256,body:openings('tunnel/'+type+'_tunnel',body)};
}

module.exports=function logistics(add) {
  for(const name of ['amethyst_diode_base','brass_diode_base'])add('diodes/'+name,ctx=>diode(ctx,name));
  for(const name of ['powered_latch','powered_toggle_latch','pulse_extender','pulse_repeater','pulse_timer']) {
    const states=['idle','powering'];
    if(name!=='powered_latch')states.push('powered','powered_powering');
    if(name.startsWith('pulse'))states.push('item');
    for(const state of states)add('diodes/'+name+'/'+state,ctx=>diode(ctx,name,state));
  }
  for(let n=0;n<=6;n++) {
    add('indicator/'+n,({use})=>{
      const {tube,strap}=use('hardware');
      let body=tube(0,0,32,96,'521714',21);
      for(let i=0;i<n;i++)body+=strap(0,80-16*i,32,16,'ef2619',25);
      return body;
    },'cutout');
    if(n===6)continue;
    add('threshold_switch/level_'+n,({use})=>{
      const {tube,strap}=use('hardware');
      const {brass,compose}=use('legacy/rolling-stock');
      const {rectangle}=use('core');
      let body=rectangle(0,0,128,128,'59362a')+compose().board(0,0,128,128,'593628')+
        strap(0,0,128,65,brass,29)+strap(0,113,128,15,brass,29)+tube(48,24,32,80,'501316',22);
      for(let i=0;i<n;i++)body+=strap(48,88-16*i,32,16,'e42c18',29);
      return body;
    });
  }
  for(const type of ['andesite','brass']) {
    for(const mode of ['','frame','neutral','powered','unpowered','push','pull']) {
      add('funnel/'+type+'_funnel'+(mode?'_'+mode:''),ctx=>funnel(ctx,type,mode),'cutout');
    }
    for(const mode of ['','top','top_connected','top_window']) {
      add('tunnel/'+type+'_tunnel'+(mode?'_'+mode:''),ctx=>tunnel(ctx,type,mode),
        !mode||mode==='top_window'?'cutout':'opaque');
    }
  }
  add('funnel/copper_funnel_frame',ctx=>funnel(ctx,'copper','frame'),'cutout');
  for(const prefix of ['','funnel/'])for(const mode of ['open','closed']) {
    add(prefix+'funnel_'+mode,({use})=>{
      const {rectangle,bevel}=use('core');
      const {tube}=use('hardware');
      return rectangle(24,24,80,80,'1d181c')+(mode==='open'?bevel(24,24,80,80,9,8,'171416',-19):
        tube(24,24,39,80,'40393a',16)+tube(65,24,39,80,'40393a',16));
    },'cutout');
  }
  add('funnel/funnel_back',({use})=>{
    const {tube,strapFace:strap}=use('hardware');
    let body=tube(128,64,16,72,'433b36',22);
    for(const [x,w,h] of [[0,120,136],[160,96,128]]) {
      body+=strap(x===0?0:128,0,x===0?120:128,32,'554938',22)+tube(x,120,w,h,'332b26',17)+
        strap(x,88,w,32,'4b4138',21)+strap(x+8,56,w-16,32,'4b4138',24);
    }
    return {w:256,body};
  },'cutout');
};
