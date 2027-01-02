'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    return ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>paint(name,k,i,n,w,h));
  }
}));
function paint(name,k,i,n){
  const {ink,iron,fill,panel,bauble,repeat,r,disk,spin,pen,ring,shade}=k;
  const steel='585356',lime='aeed38',plate=fill(ink)+panel(0,0,16,16,steel,.71)+k.screws('b9b5aa');
  if(name.startsWith('tinted')){
    const links=name.endsWith('island')?'':name.split('_')[2];
    return r(0,0,16,16,'171b29',92/255)+repeat(4,j=>links.includes('nesw'[j])?'':
      spin(j*90,8,8,r(0,0,16,.82,'17121d')+r(0,.18,16,.2,'48414a')));
  }
  if(name==='solid_xp_block'||name==='fluid_xp')return k.liquid('91bf24','f0ff50',i/n,false,178/255);
  if(name==='dark_oak_stone')return k.tile('masonry',{color:'37261d',mortar:'21171a',columns:2,rows:4});
  if(name.startsWith('fan')){
    if(name.includes('front'))return plate+disk(8,8,7.1,ink,16)+repeat(4,j=>spin(90*j+90*i/n,8,8,
      k.p([[7.7,8],[5,5],[4.8,3.3],[7.6,1.72],[9.1,2.3],[8.56,6.7]],iron)+
      k.p([[7.7,8],[7.6,1.72],[9.1,2.3],[8.56,6.7]],'e2ded7')))+bauble(8,8,1.34,iron);
    if(name.endsWith('back'))return plate+ring(8,8,7,iron)+ring(8,8,4,iron)+
      repeat(4,j=>spin(45+j*90,8,8,r(7.6,1,.8,7,iron)))+bauble(8,8,1.76,steel);
    return plate+(name.endsWith('sides')?k.grate(2,7,12,7,3,steel):'');
  }
  if(name.startsWith('ender')){
    const on=name.endsWith('on');
    return fill(steel)+panel(0,0,12,3,iron)+panel(0,8,12,8,steel)+
      panel(1,9,10,6,ink)+panel(1.6,9.6,8.8,4.8,on?'cd2922':iron)+
      (on?r(2+i,10,.64,4,'ffbb34')+r(1,1,10,.73,'71c3ff'):'')+panel(12,8,3,8,iron);
  }
  if(name.includes('muffler')){
    const dragon=name.startsWith('dragon');
    return k.stone('c4bdaf')+pen('M2 10V6L4 3L8 2L12 3L14 6V10',ink,.86)+
      repeat(2,j=>panel(.61+j*12,6,2.78,6,steel))+panel(3,6,10,7,ink)+
      repeat(2,j=>panel(4+j*5,7.61,3,1.28,name.endsWith('bar')?'3f3747':dragon?'f06aff':'d0ccd1'))+
      panel(5,11,6,1.43,dragon?'ba60ca':'978d8e');
  }
  if(name.startsWith('entity_conveyor')){
    if(name.endsWith('side'))return plate+repeat(3,j=>k.cog(4+j*4,j===1?5:10,3.65,iron));
    return plate+repeat(4,j=>k.move(0,j*8-8-i*8/n,k.p([[2,6],[8,0],[14,6],[11,6],[8,3],[5,6]],'68d132')));
  }
  if(name.startsWith('entity_spawner')){
    if(name.endsWith('bottom'))return plate+k.rim(iron,2.33);
    if(name.includes('top'))return plate+panel(2,2,12,12,ink)+
      (name.endsWith('on')?repeat(9,j=>k.star(4+j%3*4,4+Math.floor(j/3)*4,1.32,'935ecc',4)):'');
    return plate+panel(1,5,14,10,ink)+k.cog(8,10,4.55,iron)+repeat(2,j=>k.cog(3.4+9.2*j,8,2.38,iron))+
      r(2,4,12,2,ink)+(name.endsWith('on')?r(2+i,4.3,3,1.4,lime):'');
  }
  if(name==='absorption_hopper')return fill(ink)+ring(4,4,3.94,steel)+ring(4,4,2.41,'393539');
  if(name.startsWith('xp_tap'))return fill(iron)+repeat(4,j=>panel(0,j*4,16,3.9,'cdc5bc',.62))+
    (name.endsWith('front_back')?panel(10,10,6,6,ink):'')+
    (name.endsWith('top_bottom')?k.port(8,5,1.98,steel,lime):'');
  if(name==='saw_break_particles')return fill(iron)+k.cog(8,8,7.64,steel)+k.screws('67cbdb');
  if(name==='vent')return plate+panel(1,1,14,14,ink)+repeat(2,j=>spin(j*90,8,8,
    repeat(10,t=>panel(1.74+t*1.36,1,.51,14,steel,.11))));
  throw Error(name);
}
