'use strict';
const masks=require('./masks.json');
const entries=[];
function add(name,paint,alpha='opaque'){
  entries.push({key:'block/'+name,composition:true,alpha,draw(ctx){
    const k=ctx.use('seasonal')(ctx),art=paint(k,ctx);
    return typeof art==='string'?k.atlas(art):art;
  }});
}
const gold='dbac42',dark='322444',gem='a87de6';
for(const smooth of [false,true]){
  const name=(smooth?'polished_':'')+'sourcestone',c=smooth?'754873':'433353';
  for(const bond of ['','_large_bricks','_small_bricks']){
    add('cracked_'+name+bond,(k,ctx)=>{
      const base=k.scale(.125,.125,k.use('sourcestone')(ctx,(smooth?'smooth_':'')+'sourcestone'+bond));
      const split=bond==='_small_bricks'?'M2 4L3 6L2.5 7L4 8M10 12L12 13L11 14L12 16M9 0L8 3L7 4':
        bond?'M3 0L4 3L3.4 5L5 8M10 8L12 10L11 13L13 16M11 13L8 14':
        'M4 0L4.6 3L2 5L2.5 8M4.6 3L7 4M12 16L11 13L13 12L12 10L15 8';
      return base+k.move(.18,.1,k.pen(split,k.shade(c,24),.33))+k.pen(split,k.shade(c,-34),.34);
    });
  }
  function leaf(k,y,trap){
    const ink=k.shade(c,-27);
    const curl='M2 13L2.3 5L5 2.3L12 2L14 5L13.5 11L11 13.3L6 13L4.6 10L5 6L7 4.7L10.6 5L11 8L9 10L7.6 9L8 7.4';
    const motif=k.move(0,.29,k.pen(curl,k.shade(c,22),.78))+k.pen(curl,ink,.83);
    return k.move(0,y,k.crop(k.tile('rock',{color:c,depth:10,count:7,seed:54+y}),[0,0,16,16])+k.repeat(2,i=>k.panel(i*15,0,1,16,c,.18))+
      (trap?k.place(1,1,14,12,motif):y?motif:k.spin(180,8,8,motif))+
      (trap?k.panel(4,14,8,1.5,gold,.26):''));
  }
  for(const [i,half] of ['top','bottom'].entries())add(name+'_door_'+half,k=>{
    const door=leaf(k,16*i,false)+k.panel(0,0,16,1.3,c,.31)+k.panel(0,30.7,16,1.3,c,.31)+
      k.panel(1,15,14,2,c,.37)+k.disk(13.5,16,1.67,dark,8)+k.bauble(13.5,16,1.3,gold);
    return k.move(0,-16*i,door);
  });
  add(name+'_trapdoor',k=>leaf(k,0,true));
}
function loop(k,x,y,w,h,c){
  const d=k.box(x+.44,y+.44,w-.88,h-.88);
  return k.pen(d,k.shade(c,-32),.87)+k.pen(d,c,.62)+k.move(-.13,0,k.pen(d,k.shade(c,34),.18));
}
function lamp(k,c,phase){
  const lit=phase!==undefined;
  const under=k.r(1,0,4,2,c)+k.r(12,12,4,4,c)+k.r(0,9,6,6,c)+k.r(0,2,6,1,c)+k.r(0,8,6,1,c)+
    k.r(0,3,1,5,c)+k.r(5,3,1,5,c)+(lit?k.r(1,3,4,5,c):'');
  return under+k.panel(1,0,4,2,c,.34)+k.panel(12,12,4,4,c,.52)+k.panel(0,9,6,6,c,.52)+
    k.disk(3,12,2.15,k.shade(c,16),8)+loop(k,11,1,3,4,c)+loop(k,11,6,3,6,c)+
    k.panel(0,2,6,1,c,.22)+k.panel(0,8,6,1,c,.22)+k.panel(0,3,1,5,c,.19)+k.panel(5,3,1,5,c,.19)+
    (lit?k.panel(.45,3,5.1,5,'e88a43',.49)+k.bauble(3,5.5,[2,2.4,2.24][phase],'ffcd66',true)+
      k.pen('M0 3L6 8M0 8L6 3',c,.36):'');
}
for(const [name,c] of Object.entries({archwood:'696271',golden:gold,sourcestone:'433353',
  polished_sourcestone:'754873',soul:'344059',plain:'495366'})){
  const prefix=name==='plain'?'':name+'_';
  add(prefix+'magelight_lantern',k=>lamp(k,c),'cutout');
  if(['plain','soul'].includes(name))continue;
  add(prefix+'lantern',k=>k.animate(3,{frametime:8},i=>lamp(k,c,i)),'cutout');
  add(prefix+'chain',k=>k.repeat(5,i=>k.move(0,5.33*i-2.66,loop(k,3,0,3,3.9,c)+loop(k,0,2.66,3,3.9,c)+
    k.panel(.98,1,1,2.75,c,.22)+k.panel(3.98,3.55,1,2.75,c,.22))),'cutout');
}
add('magebloom_carpet',k=>k.fill('9039c6')+k.repeat(4,i=>k.spin(90*i,8,8,
  k.pen('M8 1H2L1 2V6L3 7L5.6 6V3.5H3V5','bd64ea',.61)+k.star(8,3.9,1.93,'812fae'))));
add('source_spawner',k=>k.repeat(4,i=>k.spin(90*i,8,8,k.r(0,0,16,1.34,dark)+k.panel(0,0,16,1.34,dark,.26)+
  k.panel(3,1,1,14,dark,.19)+
  k.pen('M4 3.5L8 8',dark,.91)))+k.repeat(4,i=>k.spin(90*i,8,8,
    k.panel(2,2,3,3,'62466c',.44)+k.bauble(3.5,3.5,.65,gold)))+k.bauble(8,8,1.7,'9e394b'),'cutout');
add('source_jar',k=>{
  let ink=k.r(0,0,64,64,gold)+k.panel(0,0,12,12,'443b40',1)+k.panel(0,12,12,12,'3e3537',1)+
    k.panel(0,24,10,10,'494144',.82)+k.panel(10,32,8,8,'423b3c',.56)+k.panel(32,0,10,10,'484042',.7)+
    k.panel(32,10,8,8,'413a3e',.67)+k.panel(32,18,12,6,'4b4041',.73);
  for(const x of [12,22])for(const [y,h] of [[0,11],[11,11],[22,10]]){
    ink+=k.panel(x,y,10,h,'c2e7e6',.78)+k.r(x+1,y+1,8,h-2,'f1ffff');
  }
  for(const [x,y] of [[0,24],[32,0]])ink+=k.disk(x+5,y+5,3.87,dark,8)+k.bauble(x+5,y+5,2.5,gem)+
    k.star(x+5,y+5,1.72,'e6fff9');
  ink+=k.panel(32,24,8,3,gold,.5)+k.panel(32,27,8,3,gold,.5)+k.panel(32,30,10,2,gold,.37);
  for(const [x,y,w] of [[18,32,12],[30,32,10],[0,34,10],[18,34,10]]){
    ink+=k.r(x,y,w,2,'3d3036')+k.panel(x+1.75,y,w-3.5,2,gold,.33)+k.bauble(x+w/2,y+1,.78,'fff1a2');
  }
  return k.atlas(k.crop(ink,...masks.source_jar),64);
},'cutout');
add('warp_nexus',k=>{
  let ink=k.r(0,0,64,64,gold)+k.repeat(12,i=>k.panel(i*4,0,4,49,gold,.53))+
    k.repeat(9,i=>k.r(0,3+i*5,48,.7,'b87d24',.72)+k.r(0,3.7+i*5,48,.4,'fff395',.65));
  for(const [x,y,w,h] of [[22,0,12,6],[23,18,12,6],[23,24,12,6],[23,30,12,6],[21,6,12,12],[11,20,12,12]]){
    ink+=k.panel(x,y,w,h,dark,.57)+k.crop(
      k.place(x+.41,y+.41,w-.82,h-.82,k.stone('493757',14,7)),[x+.41,y+.41,w-.82,h-.82])+
      k.move(x+w/2,y+h/2,k.star(0,0,h*.28,'604a74'));
  }
  for(const [x,y] of [[23,36],[31,36],[37,9],[37,24],[39,32],[39,40]]){
    ink+=k.panel(x,y,8,8,gem,.93)+k.bauble(x+.62,y+.62,.58,'efccff',true);
  }
  return k.atlas(k.crop(ink,...masks.warp_nexus),64);
},'cutout');
module.exports=entries;
