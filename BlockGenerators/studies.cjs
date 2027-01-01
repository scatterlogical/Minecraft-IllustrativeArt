const {palette,faces,modes,positions,variants}=require('./assembly.cjs');
const {turn}=require('./core.cjs');
const panel=require('./panel.cjs');
const timber=require('./timber.cjs');
const storage=require('./storage.cjs');
const device=require('./device.cjs');
const machinery=require('./machinery.cjs');
const joinery=require('./joinery.cjs');
const connected=require('./connected.cjs');
const isDoor=params=>['iron','door','diamond'].includes(params.joineryType);

function applyPalette(params,name) {
  const values=palette(name);
  const roles={color:'color',trim:'trim',metal:'trim',accent:'accent',band:'accent',glaze:'accent'};
  const edits={};
  for(const [key,role] of Object.entries(roles)) {
    if(typeof params[key]==='string') edits[key]=values[role];
  }
  return edits;
}

function blockFaces(key,params) {
  if(key==='machinery') return variants(machinery,params,'face',faces);
  if(key==='timber') {
    const side=timber({...params,endgrain:false,bark:true,angle:90});
    const end=timber({...params,endgrain:true,angle:0});
    return {front:side,right:side,back:side,left:side,top:end,bottom:turn(180,end)};
  }
  if(key==='storage') {
    const side=storage({...params,container:'barrel'});
    const lid=storage({...params,container:'lid'});
    return {front:side,right:side,back:side,left:side,top:lid,bottom:storage({...params,container:'bottom'})};
  }
  if(key==='device') {
    const casing=params.casing||panel({color:'515050',studs:1});
    const cap=panel({color:params.trim,studs:1});
    return {front:device({...params,casing}),right:casing,back:casing,left:casing,top:cap,bottom:cap};
  }
  throw Error('No face plan for '+key);
}
function choices(key,p) {
  const choices=[];
  if(key==='connected') choices.push('Joined wall','Inside corners');
  if(key==='machinery'||key==='device'||key==='timber'&&(p.bark||p.endgrain)||key==='storage'&&p.container==='barrel') {
    choices.push('Six faces');
  }
  if(key==='joinery'&&isDoor(p)) choices.push('Door pairs');
  if(p.mode||p.position||'damaged' in p||'active' in p||'level' in p||'stage' in p) choices.push('States');
  if(key==='lighting') choices.push('Light masks');
  if(key==='industrial'&&['belt','rollers'].includes(p.finishType)) choices.push('Movement');
  return choices;
}
function study(key,draw,p,choice) {
  if(choice==='Joined wall'||choice==='Inside corners') {
    const pattern=choice==='Joined wall'?['111','111','111']:['111','101','111'];
    return {rows:connected.layout(p,pattern),caption:'Automatic borders from the surrounding eight tiles'};
  }
  if(choice==='Six faces') {
    const set=blockFaces(key,p);
    return {rows:[[null,set.top,null,null],[set.left,set.front,set.right,set.back],[null,set.bottom,null,null]],
      caption:'Top above front. Middle row from left to right is left, front, right, back. Bottom below front.'};
  }
  if(choice==='Door pairs') {
    return {rows:['upper','lower'].map(piece=>positions.map(position=>joinery({...p,piece,position}))),
      caption:'Closed, open, damaged. Each column joins the upper and lower halves.'};
  }
  if(choice==='Light masks') {
    return {rows:[false,true].map(emissive=>modes.slice(0,2).map(mode=>draw({...p,mode,emissive}))),
      caption:'Idle and powered. The lower row shows their emissive masks.'};
  }
  if(choice==='Movement') {
    return {rows:[[0,0.25,0.5,0.75].map(phase=>draw({...p,phase}))],caption:'Four steps of the belt cycle'};
  }
  if('stage' in p) return {rows:[0,4].map(start=>[0,1,2,3].map(n=>draw({...p,stage:start+n}))),
    caption:'Growth stages 0 through 7'};
  if('level' in p&&(!('active' in p)||p.kind==='tank'||['gauge','dial'].includes(p.instrument))) {
    return {rows:[[0,0.5,1].map(level=>draw({...p,level}))],caption:'Minimum, half, maximum'};
  }
  const [field,keys,caption]=p.mode?['mode',modes,'Idle, powered, damaged']:
    p.position?['position',positions,'Closed, open, damaged']:
    'damaged' in p?['damaged',[false,true],'Intact, damaged']:['active',[false,true],'Inactive, active'];
  return {rows:[Object.values(variants(draw,p,field,keys))],caption};
}
module.exports={applyPalette,blockFaces,choices,study,isDoor};
