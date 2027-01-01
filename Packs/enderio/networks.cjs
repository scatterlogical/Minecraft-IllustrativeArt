'use strict';

// Athena assembles quarters. Keep the inner material identical across the five states.
const pieces=['particle','empty','horizontal','vertical','center'];
function ctm(k,key,color,glass) {
  const {r,repeat,shade,spin,bolt}=k;
  const edge=shade(color,-21),lip=shade(color,28);
  // Carry the diagonal reflection through joined edges, including the opposite corner.
  const gleam=points=>k.p(points,'f9fcf8',0.061);
  let body=glass?'':k.fill(color)+gleam([[0,12],[12,0],[15,0],[0,15]])+
    gleam([[12,16],[16,12],[16,15],[15,16]]);
  if(key==='empty')return body;
  if(key==='horizontal'||key==='particle')body+=r(0,0,16,1,edge)+r(0,0.17,16,0.66,color)+
    r(0,15,16,1,edge)+r(0,15.12,16,0.39,color);
  if(key==='vertical'||key==='particle')body+=r(0,0,1,16,edge)+r(0.16,0,0.58,16,color)+
    r(15,0,1,16,edge)+r(15.16,0,0.3,16,color);
  return body+repeat(4,i=>spin(i*90,8,8,r(0,0,1,1,edge)+bolt(0.49,0.46,0.38,lip)));
}

// The bank's IO information is drawn live. The left and right labels refer to the displayed trim edge.
function display(k,name) {
  const side=name.split('_').at(-1),all=name==='1x1_full',small=name.startsWith('small');
  const row=small&&/[lr]/.test(side),col=small&&/[ud]/.test(side);
  const clips=dir=>all||name!=='full'&&((side!=='lr'&&side.includes(dir))||(/[lr]/.test(dir)?col:row)||
    side==='u'&&dir==='t'||side==='d'&&dir==='b');
  const l=Number(clips('l')),r=Number(clips('r')),u=Number(clips('t')),b=Number(clips('b'));
  const paper='bfc9be';
  return k.r(l,u,16-l-r,16-u-b,paper)+
    (l?k.r(1,u,0.26,16-u-b,'e5ead9'):'')+(u?k.r(l,1,16-l-r,0.28,'dae2d6'):'')+
    (r?k.r(14.62,u,0.38,16-u-b,'87978e'):'')+(b?k.r(l,14.61,16-l-r,0.39,'86948f'):'');
}

function overlays(k,name) {
  const {repeat,spin,p,r,pen,blank}=k;
  if(name==='selected_face')return repeat(4,i=>spin(i*90,8,8,
    p([[0,0],[5,0],[4,2],[2,2],[2,4],[0,5]],'39323e')+pen('M0.82 4V0.82H4','f9fbfa',0.76)));
  const lip=blank(5,5,6,6,'25272b')+r(5.99,6,4.1,4.13,'e3eced');
  const icons=repeat(4,i=>{
    if(name==='disabled')return spin(i*90,8,8,blank(2,2,3,3,'a94441')+r(2.92,2.92,1.16,1.16,'5b272a'));
    const pull=name==='pull'||name==='push_pull'&&i%2===0;
    const arrow=p([[6.1,3.07],[6.1,1.89],[9.9,1.89],[9.9,3.07],[11,3.07],[8,4.85],[5,3.07]],
      pull?'1faaca':'d27a2c')+p([[6.4,2.14],[9.59,2.14],[9.59,2.58],[6.4,2.73]],'fffcef',0.62);
    return spin(i*90,8,8,pull?arrow:spin(180,8,3.36,arrow));
  });
  return k.hole(lip,[6.5,6.5,3,3])+icons;
}

function arrow(k,key) {
  const x=key.startsWith('in_out_')?(key.endsWith('in')?7:17):12;
  const body=k.p([[-2,0],[2,0],[2,5.68],[6,5.68],[1.85,11],[-1.31,11],[-6,5.68],[-2,5.68]],'ffffff')+
    k.p([[-6,5.68],[0.33,9.26],[6,5.68],[1.85,11],[-1.31,11]],'b5b4ba');
  return k.move(x/1.5,0,k.scale(2/3,2/3,key.endsWith('in')?body:k.spin(180,0,5.5,body)));
}

const channels={
  chemical:['728387','dacf45'],pressurized_chemical:['525e61','c9bc39'],ender_chemical:['282a2d','f1e32a'],
  heat:['627984','ffc52c'],me:['544566','9563bc'],dense_me:['332f47','8864c1'],
  fluid:['74898e','b6c5c8'],pressurized_fluid:['526265','809b9a'],ender_fluid:['132f33','339886'],
  energy:['37343a','ff726d'],enhanced_energy:['37343a','ef7526'],ender_energy:['373739','b2c82d'],
  redstone:['413f43','881a20'],redstone_active:['413f43','f34443'],rs:['38424d','35bade'],item:['28262e','19847d']
};

function conduit(k,type,step) {
  const {r,tube,trim,blank,disk,shade,bolt,p,pen,repeat,hole}=k;
  const [alloy,accent]=channels[type];
  const power=type.endsWith('energy');
  const chemical=type.includes('chemical');
  const window=type.endsWith('fluid')||chemical||type==='heat';
  const magical=type==='item'||type==='ender_fluid';
  const network=type==='me'||type==='dense_me';
  // The runtime transformer replaces #missing on a 4 x 13 sleeve and a 6 x 6 core.
  // The window in the sleeve reveals a second fluid model when a level is available.
  let body=k.fill(alloy)+tube(0,0,4,13,alloy,24)+trim(0,0,4,1.59,alloy)+trim(0,11.85,4,1.15,alloy);
  if(!window||chemical)body+=r(0.46,1.5,0.22,10.4,accent)+r(3.32,1.5,0.22,10.4,accent);
  body+=blank(1.17,2.27,1.66,9.16,shade(alloy,-28),0.21,-19);
  if(power)body+=repeat(3,i=>tube(1.55,2.86+i*2.92,0.9,2.2,accent,21));
  else if(!window&&!network&&!magical)body+=tube(1.5,3,1,7.86,accent,19);
  let core=blank(10,10,6,6,alloy,0.42)+blank(10.73,10.73,4.54,4.54,accent,0.29,-24);
  if(power)core+=blank(10.99,10.99,4.02,4.02,alloy,0.28)+
    p([[13.24,11.37],[11.61,13.15],[12.61,13.23],[11.89,14.83],[14.43,12.49],[13.39,12.49],[14.18,11.37]],accent);
  if(chemical||type==='heat') {
    core+=blank(10.75,10.75,4.5,4.5,shade(alloy,-16),0.35,-21);
    if(chemical)core+=p([[13,10.83],[15.19,14.86],[10.86,14.86]],'ef9c29')+
      p([[13,11.43],[14.61,14.47],[11.4,14.47]],'ffdc48')+pen('M13 12.4V13.58M13 13.86V14.2','423528',0.38);
    else core+=p([[11.72,13.84],[11.95,12.21],[12.39,12.87],[12.92,10.92],[14.54,13.24],[14.01,14.68],
      [12.49,14.94]],'ed5720')+p([[12.44,14.25],[12.86,12.49],[13.64,13.76],[13.42,14.58]],'fff054');
  }
  if(network) {
    const dense=type==='dense_me';
    core+=disk(13,13,2.02,'342844',8,-23)+disk(13,13,1.4,'9e77d5',6,27)+disk(13,13,0.7,'e1e3fd',5,32);
    body+=repeat(dense?8:5,i=>r(1.17,3.59+i*(dense?0.93:1.52),1.66,0.31,accent));
  }
  if(magical) {
    const ember=k.tile('fluid',{color:'07534e',glow:'4ec3ac',bands:3,bubbles:8,depth:13,phase:step/38});
    body+=k.crop(ember,[1.41,2.64,1.18,8.04]);
    if(type==='item')core+=k.crop(ember,[11,11,4,4]);
  }
  body+=core+repeat(4,i=>bolt(i%2?15.49:10.51,i<2?10.47:15.43,0.32,accent));
  if(type==='ender_fluid')return hole(body,[11,11,4,4])+r(11,11,4,4,'576768',214/255);
  if(window) {
    const start=type==='ender_chemical'?3.5:chemical?4.25:4;
    const end=type==='ender_chemical'?10.5:11;
    return hole(body,[1.5,start,1,end-start]);
  }
  if(network) {
    const cuts=[[1.5,3.75,1,6.75]];
    if(type==='me') {
      for(const [x,y] of [[12.25,11],[11,12.25],[13,12.25],[12.25,13],[14.25,13],[13,14.25]]) {
        cuts.push([x,y,0.75,0.75]);
      }
    }
    // Eleven staggered lights let the underlying colour layer show through at the stock opacity.
    return hole(body,...cuts)+k.compose({opacity:166/255,body:repeat(11,i=>
      r(i%2?1.5:2,3.75+Math.floor(i/2)*1.25+i%2*0.5,0.5,0.5,'d1bdf5'))});
  }
  return body;
}

module.exports=({add,cut,ping})=>{
  for(const [type,color] of Object.entries({basic:'919d9b',advanced:'495c60',vibrant:'495f53'})) {
    const name=type+'_capacitor_bank';
    for(const key of pieces)add(key==='particle'?name:'ctm/'+name+'_'+key,k=>ctm(k,key,color,false));
  }
  for(const [name,color] of [['clear_glass','c8d3d4'],['fused_quartz','6e817b']]) {
    cut(name,k=>ctm(k,'particle',color,true)+k.gleam(2.69,2.9,4.82,2.38,0.94)+
      k.gleam(8.21,10.79,3.99,2.15,0.92)+k.gleam(5.86,4.68,1.93,1.19,0.84));
    for(const key of pieces.filter(p=>p!=='empty'))cut('ctm/'+name+'/'+key,k=>ctm(k,key,color,true));
  }
  const prefix='capacitor_additionals/';
  for(const id of ['1x1_full','full','side_b','side_t','side_l','side_r','corner_bl','corner_br','corner_tl',
    'corner_tr','small_d','small_l','small_lr','small_r','small_u','small_ud']) {
    add(prefix+id,k=>display(k,id),id==='full'?'opaque':'cutout');
  }
  for(const id of ['full','energy','end'])cut(prefix+'capacitor_bank_bar_'+id,k=>{
    if(id==='energy')return k.tube(7,0,2,16,'964ab4',22)+k.repeat(8,i=>k.r(7,i*2+1.68,2,0.32,'73318f'));
    const body=k.r(6,0,4,16,'363642')+k.tube(7,0,2,16,'14151c',12);
    return id==='full'?body:body+k.trim(6,0,4,1,'4d4c51')+k.trim(6,15,4,1,'4d4c51');
  });
  for(const name of ['pull','push','push_pull','selected_face','disabled'])cut('overlay/'+name,k=>overlays(k,name));
  for(const key of ['in','out','in_out_in','in_out_out'])cut('item_conduit_'+key,k=>arrow(k,key),24);
  cut('conduit_facade_overlay',k=>k.repeat(4,i=>k.spin(90*i,8,8,k.pen('M2.5 8V2.5H7','24252c',0.89)+
    k.bolt(2.45,2.54,0.62,'393a46'))));
  cut('conduit_connector',k=>k.blank(0,0,5.5,5.5,'404048')+k.blank(5.5,0,3.5,3.5,'41434a')+
    k.trim(13,12,3,4,'343840')+k.socket(2.75,2.75,1.92,'686978'),32);
  // This release transforms box geometry only. Keep the remaining panel sizes in their own UV islands.
  const sizes=[[0,0,3,3],[0,3,3,6],[3,0,3,9],[0,9,6,6],[6,0,9,9],[6,9,9,6]];
  add('conduit_box',k=>k.fill('393a40')+sizes.map(area=>k.blank(...area,'48494d')).join(''),'opaque',64);
  for(const type of Object.keys(channels)) {
    const anim=['ender_fluid','item'].includes(type)?ping(20):null;
    const open=['chemical','pressurized_chemical','ender_chemical','fluid','pressurized_fluid','heat','me','dense_me'];
    add('conduit/'+type,(k,i)=>conduit(k,type,i),type==='ender_fluid'?'translucent':
      open.includes(type)?'cutout':'opaque',64,anim);
  }
};
