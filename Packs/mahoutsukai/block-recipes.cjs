'use strict';
const entries=[];
function add(name,draw,alpha='cutout'){
  entries.push({key:'block/'+name,composition:true,alpha,draw(ctx){
    const k=ctx.use('seasonal')(ctx),art=draw(k);
    return typeof art==='string'?k.atlas(art):art;
  }});
}
const blood='810a0a',white='ffffff';
function ring(k,r,c,width,x=8,y=8){
  return k.pen('M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0Z',c,width);
}
for(const fay of [false,true]){
  const name=fay?'fay-':'blood-';
  const color=fay?'903bcf':blood;
  for(const [i,width] of [.48,1.78,.86].entries()){
    const tint=fay&&i?'1384cf':color;
    add(name+'circle'+(i?i+1:''),k=>ring(k,8-width/2,tint,width)+
      ring(k,8-width*.73,k.shade(tint,23),width*.26));
  }
  add(name+'square2',k=>k.pen(k.box(3.625,3.625,8.75,8.75),fay?'5144d6':color,.32));
}
const sockets=[[8,6.125,1.125,'0000ff'],[9.44,9.5,.49,'00ff00'],[6.5,9.5,.255,'ffff00']];
function seal(k,fay,change){
  const color=fay?'1668c0':blood,edge=fay?'833bd6':color;
  let ink=ring(k,7.74,edge,.51)+ring(k,6.42,color,.43)+k.repeat(4,i=>
    k.spin(i*90,8,8,k.disk(8,.52,.55,edge,8)+k.spin(i*22.5,8,8,k.pen(k.box(3.66,3.66,8.68,8.68),color,.44))));
  let keys="";
  for(const [i,[x,y,r,c]] of sockets.entries()){
    ink+=ring(k,i===0?1.76:i===1?1.06:1.33,fay?'0a98a6':color,i===0?.43:.31,x,y);
    if(i===2)ink+=ring(k,.76,color,.25,x,y);
    // MahoujinData compares packed RGBA integers. Avoid antialiased edges on the three keys.
    if(change)for(let row=-Math.floor(r*16);row<r*16;row++){
      const half=Math.round(Math.sqrt((16*r)**2-(row+.5)**2));
      if(half>0)keys+='<rect x="'+(Math.round(x*16)-half)+'" y="'+(y*16+row)+
        '" width="'+(2*half)+'" height="1" fill="#'+c+'"/>';
    }
  }
  return change?{body:k.scale(16,16,ink)+keys,w:256,h:256,fixedResolution:true}:ink;
}
add('mahoujin',k=>seal(k,false,false));
for(const fay of [false,true])add('mahoujin_changeable'+(fay?'_fae':''),k=>seal(k,fay,true));
add('mahoujin_casting',k=>{
  const wheel=(x,y,r)=>ring(k,r,white,.18,x,y)+k.repeat(5,i=>k.spin(i*72,x,y,
    k.move(x,y,k.scale(r,r,k.pen('M0 -1L.59 .81',white,.16/r)))));
  return ring(k,7.8,white,.27)+ring(k,5,white,.19)+wheel(8,8,1.5)+k.repeat(5,i=>
    k.spin(i*72,8,8,k.pen('M8 .25L15.37 5.6L3.45 1.73',white,.17)+wheel(8,2.08,1.65)+wheel(8,5.23,.92)));
});
add('runes',k=>{
  const glyphs=['M1 12L6 3V13','M1 3L6 7L1 12V3','M1 5L5 3V13M1 9H6','M1 3L6 12M1 12L6 3',
    'M6 3L1 8L6 13V7','M1 12V3L6 6L1 9','M1 3V10L6 13V4'];
  return {w:398,h:32,body:k.scale(2,2,k.r(0,0,199,1,white)+k.r(0,15,199,1,white)+
    k.repeat(22,i=>k.move(1+9*i,0,k.pen(glyphs[(i*5+Math.floor(i/7))%7],white,1.44))))};
});
add('barrier_hit',k=>k.fill(white),'opaque');
add('black',k=>k.fill('000000'),'opaque');
add('invisible_barrier',k=>k.pen(k.box(1.5,1.5,13,13),'08090b',1));
add('crosshair',k=>k.repeat(4,i=>k.spin(90*i,8,8,k.pen('M8 1.4V8M4.5 4.5L6 6M5 5.6L6.65 4.42','65ffa4',.51))));
add('gun_pattern',k=>k.fill(white)+k.pen('M2 13V2H14V14H5V7H3M4 4H11V8H9V6H7V12H12V10','737373',1),'opaque');
add('spell_cloth',k=>k.fill('e3dfc7')+k.panel(0,0,16,16,'e5dfc5',.24,13)+
  k.pen(k.box(.7,.7,14.6,14.6),'c6ba96',.14)+k.repeat(4,i=>k.spin(i*90,8,8,k.star(1,1,.74,'c2b086'))),'opaque');
for(const index of [1,2,3])add('circuit'+index,k=>{
  if(index===2)return k.fill('747474')+k.panel(0,0,16,16,'999999',.9)+k.gleam(1,1,14,14,.065);
  const slats=[[0,3],[4,2],[7,2],[10,2],[13,3]];
  if(index===3)return slats.map(([x,w])=>k.panel(x,0,w,16,'919191',.37)).join('');
  return k.crop(k.fill('676767')+k.repeat(6,i=>k.panel(i*3-1,0,2.94,16,'929292',.4)),
    'M0 0H3V10H4V15H0Z M4 0H6V7H7V16H5V9H4Z M7 0H9V5H10V12H9V15H8V6H7Z '+
    'M10 0H12V3H13V10H11V4H10Z M13 0H16V16H9V13H12V11H14V2H13Z');
},index===2?'opaque':'cutout');
for(const flow of [false,true])add('murky_'+(flow?'flow':'still'),k=>
  k.animate(32,flow?{}:{frametime:2},i=>k.tile('fluid',{color:'061d09',glow:'244526',
    depth:9,flow,bubbles:0,bands:4,phase:i/32})),'opaque');
for(const layer of [0,1])add('black_fire_layer_'+layer,k=>{
  const frames=Array.from({length:32},(_,i)=>(i+16)%32);
  return k.animate(32,layer?{}:{frames},i=>{
    const t=i*k.tau/32;
    return k.repeat(6,j=>{
      const a=t+4.2*j+layer*2.7,h=7+2*Math.sin(a)+2.6*Math.cos(2*a+j),x=3.1*j;
      const bend=1.7*Math.sin(a+j),tip=16-h;
      function flame(w,y,c){
        const pt=(u,v)=>[x+w*u+bend*v,16-(16-y)*v];
        return k.p([pt(-1,0),pt(-.95,.35),pt(-.21,.7),pt(-.46,.78),pt(.32,1),pt(.07,.78),
          pt(.49,.62),pt(-.04,.34),pt(.72,.51),pt(1,0)],c);
      }
      return flame(2.64,tip,'080d0b')+flame(2.36,tip+h*.17,'232b27')+
        flame(2.22,tip+h*.43,layer?'353936':'707471')+flame(1.53,tip+h*.66,layer?'525751':'a3a19e')+
        k.star(x+bend,tip-1.1,.62,'1c2420',4,a);
    });
  });
});
module.exports=entries;
