'use strict';
function barrier(k,open,ctm,frame) {
  const {p,repeat,crop}=k;
  const color=open?'5cff38':'36dfff',highlight=open?'abff71':'9afaff';
  if(ctm) {
    const tile=barrier(k,true,false,frame);
    const pair=(a,b)=>[[0,0,a,b],[16-a,16-b,a,b]];
    const corners=[...pair(2,2),[0,14,2,2],[14,0,2,2]];
    const cell=(x,y,regions)=>{
      const unique=tile.replaceAll('cut','cut'+x+'_'+y+'_');
      return k.move(x,y,crop(unique,...regions));
    };
    return cell(16,0,pair(2,16))+cell(0,16,pair(16,2))+cell(16,16,corners);
  }
  const span=16;
  const ribbons=repeat(6,i=>{
    const t=i*8-frame%8;
    const slash=(a,b,c,opacity)=>p([[t+a,0],[t+b,0],[t+b-span,span],[t+a-span,span]],c,opacity);
    return slash(0,4,color,0.27)+slash(0,2.43,color,0.36)+slash(0,0.86,highlight,0.31);
  });
  if(!open)return ribbons;
  const border=(x,y,w,h)=>k.box(x,y,w,h);
  const edge=a=>    [border(0,0,16,a),border(0,16-a,16,a),border(0,a,a,16-2*a),border(16-a,a,a,16-2*a)];
  return '<g opacity="0.82">'+crop(ribbons,...edge(1))+'</g>'+'<g opacity="0.38">'+crop(ribbons,...edge(2))+'</g>';
}
function device(k,name) {
  const {r,p,panel,disk,bolt,repeat,spin}=k;
  if(name==='screen_front')return k.fill('242429');
  if(name==='screen_side')return k.fill('38383d')+panel(0,0,16,16,'434248',0.48)+
    panel(1.04,1.04,13.92,13.92,'39383d',0.52,-14)+repeat(4,i=>spin(i*90,8,8,bolt(1.08,1.08,0.53,'605f64')));
  const housing=k.fill('16171c')+panel(0,0,16,16,'48484c',0.58)+panel(0.86,0.86,14.28,14.28,'29292e',0.45,-17);
  if(name.startsWith('detector')) {
    const active=name.endsWith('_on'),ruby=active?'fc3625':'693733';
    return housing+repeat(4,i=>spin(90*i,8,8,panel(6.79,0,2.42,1.32,ruby,0.32)+
      r(7.7,1.31,0.6,3.64,active?'d0281d':'453331')+bolt(1.69,1.69,0.82,active?'9e3120':'554445')))+
      disk(8,8,3.57,'16171a',8,22)+disk(8,8,2.9,'575158',8,22)+disk(8,8,2.21,ruby,6,15)+
      p([[6.71,7.32],[7.5,6.51],[8.93,6.78],[7.61,7.46]],active?'ffdd85':'af7f78');
  }
  if(name==='loot_crate_opener')return k.tile('timber',{color:'835028',boards:4,angle:90})+
    panel(0.91,0.91,14.18,14.18,'482c19',0.54,-27)+k.pen('M4 12L10.3 5.7','1d1413',2.23)+
    k.pen('M4 12L10.3 5.7','bc8044',1.16)+p([[5,3.12],[10.52,3.28],[13,6],[12.83,11.53],
      [10.71,7.63],[8.58,5.67]],'9b9da0')+p([[5,3.12],[10.52,3.28],[13,6],[10.37,4.27]],'edede2');
  const ports=(color,w,h)=>repeat(4,i=>spin(90*i,8,8,panel(8-w/2,0.62,w,h,color,0.3)));
  if(name==='base_input')return housing;
  if(name==='energy_input')return housing+p([[4,3],[12.87,3],[8.65,6.88],[12.16,6.8],[5.8,14],
    [7.91,9.06],[3.69,9.12],[8,4.78],[4,4.93]],'edc853')+
    p([[4,3],[12.87,3],[10.8,3.98],[4.9,3.98]],'fffbac');
  if(name==='fluid_input')return housing+repeat(2,i=>spin(180*i,8,8,
    panel(2,2,1.25,12,'713442',0.24)+repeat(5,j=>r(3.23,2.11+2.67*j,j%2?1.9:3.16,0.92,'aa5267'))));
  if(name==='item_input')return housing+ports('319ee1',2.71,1.2)+repeat(4,i=>spin(90*i,8,8,
    p([[1,1],[4.59,1],[4,2.29],[2.32,2.29],[2.4,4.06],[1,4.59]],'41acfb')));
  throw Error(name);
}
const keys=['barrier','barrier_open','barrier_open_ctm','base_input','detector','detector_on',
  'energy_input','fluid_input','item_input','loot_crate_opener','screen_front','screen_side'];
module.exports=keys.map(name=>{
  const field=name.startsWith('barrier');
  return {key:'block/'+name,composition:true,alpha:field?'translucent':'opaque',draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    if(!field) {
      const tile=k.atlas(device(k,name));
      return name==='fluid_input'?{body:k.scale(2,2,tile.body),w:256,h:256}:tile;
    }
    const ctm=name.endsWith('_ctm');
    const strip=k.animate(16,{frametime:2,interpolate:true},i=>
      k.scale(ctm?0.5:1,ctm?0.5:1,barrier(k,name!=='barrier',ctm,i)));
    if(ctm)return {...strip,body:k.scale(2,2,strip.body),w:256,h:4096};
    if(name==='barrier_open')strip.mcmeta.ctm={ctm_version:1,type:'CTM',layer:'TRANSLUCENT',
      textures:['ftbquests:block/barrier_open_ctm']};
    return strip;
  }};
});
