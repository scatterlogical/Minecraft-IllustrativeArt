'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    const art=ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
    if(name==='pressure_chamber/window')art.mcmeta={ctm:{ctm_version:1,type:'ctm',layer:'CUTOUT',
      textures:['pneumaticcraft:block/pressure_chamber/window_ctm']}};
    return art;
  }
}));
function paint(name,k,i,n){
  const {ink,iron,brass,fill,r,panel,pen,repeat,spin,bauble,shade}=k;
  const steel='494449',edge='716a6b',aqua='59dbd5';
  const plate=fill(ink)+panel(0,0,16,16,steel,.81)+k.screws(edge);
  if(name.startsWith('fluid/')){
    const flow=name.endsWith('flow'),[c,a]=name.includes('memory')?['929498',flow?180:233]:
      name.includes('oil')?['242126',243]:name.includes('plastic')?['99989f',255]:['ddd9d6',224];
    return k.liquid(c,shade(c,44),i/n,flow,a/255);
  }
  if(name.startsWith('pressure_chamber/')){
    const id=name.slice(17);
    if(id.startsWith('window'))return fill(steel)+repeat(4,j=>spin(j*90,8,8,panel(0,0,16,1,edge,.15)));
    if(id.includes('valve')){
      const hard=id.startsWith('reinforced'),formed=id.endsWith('formed');
      return plate+k.ring(8,8,formed?6.44:5,hard?'486386':iron)+
        (id.endsWith('side')?k.grate(5,5,6,6,3,edge):k.disk(8,8,2.86,formed?'352f30':ink,8))+
        repeat(4,j=>spin(j*90,8,8,bauble(8,2.72,.65,hard?'6e97cc':edge)));
    }
    if(id.includes('interface'))return id==='interface'?fill(iron)+panel(0,0,10,2,steel):
      plate+k.grate(2,3,12,10,4,ink);
    if(id==='center')return fill(steel)+k.rim('363238',.5);
    if(id==='pressure_chamber_wall')return plate+panel(3,3,10,10,steel,.69,-25);
    const horizontal=id==='middle_horizontal',vertical=id==='middle_vertical';
    const left=id.endsWith('left'),top=id.startsWith('top');
    const rail=panel(0,5.84,16,4.32,'302a30',.56)+panel(0,6.7,16,2.6,edge,.36);
    if(horizontal||vertical)return fill(steel)+spin(horizontal?0:90,8,8,rail)+bauble(8,8,.63,iron);
    if(!/^(top|bottom)_(left|right)$/.test(id))throw Error(id);
    return fill(steel)+k.crop(rail,[left?8:0,5,8,6])+k.crop(spin(90,8,8,rail),[5,top?8:0,6,8])+
      k.port(8,8,3.17,edge,iron);
  }
  if(name.startsWith('chest/')){
    const smart=name.endsWith('smart');
    return fill(steel)+panel(1,1,14,14,'292132')+panel(2,2,12,12,'1e1830')+
      (name.includes('front')?panel(6,2,4,5,smart?aqua:brass)+bauble(8,5,.68,ink):
      name.includes('top')?k.ring(8,8,5,'514465'):panel(1,4,14,1.3,edge));
  }
  if(name.startsWith('generic/'))return plate+(name.includes('top')?k.ring(8,8,5,edge):
    name.includes('side')?panel(0,4,16,1.31,ink):name.includes('bottom')?k.grate(3,3,10,10,5,steel):'');
  if(name.startsWith('plastic_brick')){
    const side=name.slice(14),j=['top','right','bottom','left'].indexOf(side);
    return fill('ddd9d6')+panel(0,0,16,16,'e9e5df',.51)+k.gleam(1,1,8,14,.19)+
      (j<0?'':spin(j*90,8,8,panel(0,0,16,1.45,'bcb6be')));
  }
  if(name.includes('spawner'))return fill('1e2a3d')+repeat(4,j=>spin(j*90,8,8,panel(0,0,16,1.11,'394c68')+
    panel(3,0,.86,16,steel)))+(name.startsWith('pressurized')?k.ring(8,8,4,iron):'');
  if(name.includes('aphorism'))return fill('d3ccc5')+k.rim(iron,.9);
  if(name==='thermal_lagging')return r(0,0,16,16,ink,.53)+repeat(2,j=>spin(j?45:-45,8,8,
    repeat(10,t=>r(-6,t*2.48-4,28,.28,edge))))+k.rim(iron,1);
  if(name.includes('iron_block'))return fill(ink)+panel(0,0,16,16,edge)+k.grate(2,2,12,12,3,iron)+
    k.rim(name.includes('creative')?'dd8bdd':'a79f96',1.3);
  if(name.startsWith('compressed')||name.startsWith('reinforced')){
    const hard=name.startsWith('reinforced'),c=hard?'827a7c':'514b4d';
    const body=name.includes('pillar')?name.endsWith('top')?panel(0,0,16,16,c)+
      repeat(3,j=>pen(k.box(j*2+.73,j*2+.73,14.54-4*j,14.54-4*j),ink,.61)):
      repeat(4,j=>panel(j*4,0,4,16,c)):name.includes('bricks')?k.tile('masonry',{color:c,mortar:ink}):
      name.includes('tile')?panel(0,0,16,16,c,.81):k.stone(c,10);
    return fill(ink)+body+(hard&&!name.includes('pillar')?pen('M0 0L16 16M16 0L0 16',ink,1):'')+
      (name.endsWith('side')?panel(0,7.58,16,.84,iron,.2):'');
  }
  if(name.includes('elevator'))return plate+panel(2,2,12,10,ink)+(name.endsWith('front')?
    panel(3,3,10,7,'4ccd85')+repeat(3,j=>bauble(4+3*j,13,.81,j?ink:'dc4942')):'');
  if(name.includes('drone'))return plate+k.grate(2,3,12,10,3,iron)+k.rim(name.endsWith('on')?aqua:ink);
  if(name.endsWith('_top'))return plate+k.dial(8,8,5.55,iron,name.startsWith('aerial')?-38:52);
  if(name.endsWith('_front'))return plate+repeat(6,j=>panel(3,2+j*2,2,1.72,shade('b43a45',j*5)))+
    (name.startsWith('aerial')?k.grate(6,4,8,9,3,ink)+bauble(10,5,2,aqua):k.dial(10,9,5,iron,51));
  throw Error(name);
}
