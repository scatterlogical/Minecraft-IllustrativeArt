'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    if(name.startsWith('ballast/'))return ctx.use('connected-plates')(ctx,layout[0]===64?'rectangle':'single',
      (k,edge)=>ballast(name,k,edge));
    if(name==='rockcutting_base'){
      const art=ctx.use('placed-art')(ctx,layout,k=>paint(name,k));
      return {w:art.w*2,h:art.h*2,body:ctx.use('seasonal')(ctx).scale(2,2,art.body)};
    }
    return ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
  }
}));
function ballast(name,k,edge){
  const side=name.includes('ballast_all'),inner=name.includes('above');
  const c=side?'989894':inner?'666666':'53504d',trim=k.shade(c,42);
  return k.fill(c)+(side?k.r(0,3,16,4,trim,.15)+k.r(0,10,16,2,'514b46',.16):
    k.pen(inner?'M0 16L16 0M0 8L8 0M8 16L16 8':'M0 0L16 16M0 8L8 16M8 0L16 8',trim,.45,.45))+
    edge(k.panel(0,0,16,1.94,trim)+k.disk(2,1,.54,c,6)+k.disk(14,1,.54,c,6),'');
}
function paint(name,k){
  const {fill,pen,repeat,panel,shade,bauble,brass,iron,ink,ring,port,disk,spin}=k;
  const dark='323137',copper='bc6446',steel='666462',red='df3122',light='a0f6ed';
  const part=name.split('/').pop(),seized=part.endsWith('seized');
  const shell=c=>fill(c)+k.rim(shade(c,-31))+k.screws(shade(c,32));
  const bevels=(c,y)=>repeat(4,j=>panel(j*4,y,4,5,c)+panel(j*4,y,4,.63,shade(c,33)));
  if(name.startsWith('floats')){
    const c=k.use('workshop-dyes')[part.slice(6)];
    return k.tile('textile',{fabric:'canvas',color:c,density:10})+repeat(4,j=>spin(j*90,8,8,
      panel(1.9,0,2,4,shade(c,-33))))+disk(8,8,6.77,shade(c,-27),12)+disk(8,8,5.78,c,12,23,.71);
  }
  if(name.startsWith('arresting')){
    if(name.endsWith('_0'))return fill(dark)+panel(8,3,8,10,steel)+panel(9,4,6,8,ink)+
      panel(3,4,4,8,dark)+repeat(4,j=>panel(0,j*4,3,1,iron));
    return k.compose({opacity:.915,body:fill(steel)+panel(0,8,10,8,dark)+
      port(11,3,3,iron,ink)+panel(14,6,2,9,iron)});
  }
  if(name==='ballast_vent/gear')return fill(dark)+panel(0,4.5,9,3.5,steel)+ring(12,5,3,iron)+
    panel(14.5,0,1.5,2,brass);
  if(name.includes('barometer')){
    if(part.endsWith('details'))return fill(dark)+k.dial(4,4,3,brass,28)+k.dial(4,12,3,iron,-31)+
      panel(8.5,2,6.5,2,brass);
    const c=part.endsWith('frame')?iron:steel;
    return k.compose({opacity:part.endsWith('frame')?.95:1,body:fill(c)+repeat(4,j=>
      ring(4+j%2*8,4+8*(j>>1),3.91,shade(c,-41)))});
  }
  if(name==='command_sub/base_master')return fill(dark)+ring(4,4,4,steel)+panel(8,8,8,8,iron)+
    panel(9,9,6,6,dark)+panel(8,1,8,2,brass)+panel(9,3,6,4,'705039');
  if(name.endsWith('display'))return fill(ink)+repeat(2,j=>panel(0,j*4.5,5,4.5,dark)+
    ring(2.5,j*4.5+2.25,1.95,'629e9d')+pen('M2.5 '+(2.25+j*4.5)+'l1.1 -1',light,.29));
  if(name.includes('pressurizer'))return shell(name.startsWith('iron')?steel:copper)+
    pen(k.box(1.76,1.76,12.48,12.48),light,1.38)+k.gleam(2,1,8,13)+
    panel(0,0,16,1.32,name.startsWith('iron')?iron:'db8564');
  if(name==='creative_oxygenator')return shell('704465')+port(8,8,6,'be86ac','c06084')+
    repeat(3,j=>disk(6+j*2,9-j,1-j*.17,'f4b7e7',8));
  if(name.includes('decompression'))return shell(copper)+(name.endsWith('out')?
    ring(8,8,6.2,steel):panel(2,2,12,12,'8c432e')+ring(8,8,4.94,copper));
  if(name==='bottom_pipe')return fill(dark)+panel(0,4,16,8,steel)+repeat(2,j=>panel(j*13,2,3,12,iron));
  if(name==='encased_chain_drive')return k.barrel('705039',steel)+ring(8,8,6,dark);
  if(part==='electrolyzer'||part==='oxygene_diffuser'){
    const c=part==='electrolyzer'?copper:'bc7756';
    return fill(dark)+repeat(2,j=>panel(0,j*2,2,2,c)+port(1,1+j*2,.92,c,j?light:ink))+
      repeat(3,j=>panel(2,1.625*j,2,1.625,c)+panel(4,1.625*j,2,1.625,steel))+
      repeat(4,j=>panel(0,5+j*.84,6,.8,j%2?dark:c))+panel(6,0,1.5,6,iron)+
      repeat(2,j=>panel(2,j*1.625,2,1.625,c,.12)+panel(2.42,.22+1.625*j,1.16,1.07,'7e3b25',.09)+
        disk(2.22,.61+1.625*j,.1,brass,6)+disk(3.78,.61+1.625*j,.1,brass,6))+
      panel(0,4,2,1.625,c,.1)+panel(2,3.25,2,1.625,c,.1)+panel(2,1.625,2,1.625,c,.1);
  }
  if(name.startsWith('industrial')){
    if(part==='iron_lamp')return fill(dark)+repeat(2,j=>panel(0,6*j,6,6,ink))+panel(10,0,6,6,iron);
    const c=part.endsWith('off')?'731819':red;
    return fill(c)+disk(2,2,2,c,8)+panel(0,4,4,5,c)+k.gleam(.3,4,2,4,part.endsWith('off')?.16:.59);
  }
  if(name==='mine')return fill(dark)+repeat(8,j=>panel(0,j*2,6.75,2,steel)+
    disk(1.5,j*2+1,.54,iron,6)+disk(5,j*2+1,.54,iron,6));
  if(name.startsWith('pump_controller')){
    const c=seized?'b82b21':copper;
    if(part.includes('underside'))return shell(c)+pen('M2 14L14 2',shade(c,26),2.1);
    return fill(c)+panel(8,0,8,8,c)+ring(12,4,3.5,seized?'791b15':dark)+panel(8.5,8,7,7,c)+
      port(12,11.5,3,ink,seized?red:iron)+repeat(3,j=>panel(0,9+j*2.25,8,2.25,j===1?dark:c));
  }
  if(name==='rockcutting_base')return fill(dark)+panel(5.33,.19,5,3.04,iron)+panel(10.66,.19,5,3.04,steel)+
    panel(0,6.5,10,1,iron)+repeat(4,j=>panel(0,8+j*2,10,1.9,steel));
  if(name.startsWith('sonar/')){
    if(part==='sonar_base')return k.r(0,0,16,16,iron,.016)+k.r(0,7,16,2,steel)+panel(0,7,16,2,iron);
    if(part==='sonar_plate')return k.wood('a67d51',90)+k.rim(steel);
    if(part==='sonar_pillar')return fill(steel)+repeat(3,j=>panel(1.375+1.75*j,.125,1.75,.75,iron))+
      panel(5.625,3.125,.625,.625,red);
    if(part==='emissive')return fill('193039')+bevels('297575',6)+pen('M0 10L4 7L8 10L12 7L16 10',light,.54);
    if(part==='sonar_p')return fill(dark)+panel(0,0,8,8,steel)+panel(0,8,8,8,iron)+panel(8,0,2,16,steel);
    return fill(steel)+bevels(dark,6)+repeat(4,j=>panel(4*j,0,4,6,iron));
  }
  if(name.startsWith('steel_cable')){
    if(part.startsWith('connector'))return fill(dark)+panel(6,4,4,9,iron)+ring(8,8,3,brass);
    const turns=part.endsWith('scroll')?8:4;
    return fill(dark)+repeat(turns+1,j=>pen('M0 '+(j*16/turns)+'l16 '+(-16/turns),steel,11/turns)+
      pen('M0 '+(j*16/turns)+'l16 '+(-16/turns),iron,2.5/turns));
  }
  if(name==='water_thruster')return fill(copper)+repeat(2,j=>panel(3.25*j,0,3.25,4,copper)+
    panel(3.25*j,.74,3.25,.58,steel)+panel(3.25*j,2.74,3.25,.58,steel))+port(1.5,6,1.5,dark,iron);
  if(name.startsWith('submarine_propeller')){
    const s=part.startsWith('2')?4:3;
    if(part.endsWith('base'))return fill(steel)+repeat(2,j=>panel(0,j*s,s,s,iron)+
      ring(s/2,s*(j+.5),s*.44,dark))+repeat(4,j=>panel(s,2*j,s,2,steel));
    return fill(steel)+panel(s===3?4:0,0,4,4,iron)+repeat(4,j=>panel(0,4+j,12,1,j%2?steel:iron));
  }
  if(name==='propeller')return fill(steel)+panel(8,0,8,8,iron)+ring(12,4,3.92,dark)+
    panel(8,8,8,8,dark)+port(12,12,3.65,steel,ink)+repeat(4,j=>panel(0,4*j,8,4,iron));
  if(name==='custom_break_particles/propeller')return fill(steel)+panel(0,6,16,4,iron);
  throw Error(name);
}
