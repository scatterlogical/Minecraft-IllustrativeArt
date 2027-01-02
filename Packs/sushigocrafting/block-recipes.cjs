'use strict';
const masks=require('./masks.json'),entries=[];
function add(name,draw,n=16,alpha='cutout') {
  entries.push({key:'block/'+name,composition:true,alpha,draw(ctx) {
    const k=ctx.use('seasonal')(ctx),mask=masks[name.split('/').pop()];
    const art=draw(k,ctx);
    return k.atlas(mask?k.crop(k.r(0,0,n,n,'544232')+art,...mask):art,n);
  }});
}
const bark='694a2e',cream='e8d1a2',green='46742e',steel='535362';
function herb(k,name,i) {
  const {panel,pen,leaf,repeat,shade,star}=k;
  if(name==='rice') {
    const base=k.tile('vegetation',{plant:'grass',color:'467823',stage:[1,3,5,6][i],density:6,seed:13});
    if(i<2)return base;
    return base+repeat(3,j=>{
      const x=4+j*4,y=[5.2,2.1,4.2][j]+(3-i)*1.4,sign=j===0?-1:1;
      return pen('M8 16L'+(x-sign*1.6)+' '+(y+2.52)+'L'+x+' '+y+'l'+(2.6*sign)+' 1.8',
        i===3?'b38749':'5d7322',0.55)+repeat(5,t=>leaf(x+sign*0.55*t,y+t*t*0.09,sign*(0.81+t*0.13),
          1.59+t*0.31,0.59,i===3?shade('f8da8d',t%2*21):'899035'));
    });
  }
  if(name==='wasabi')return repeat(3+i,j=>{
    const x=8+(j%2?-1:1)*(1+j*0.74),y=15-(2.13+3*i)*(1-0.071*j);
    return pen('M8 16L'+x+' '+y,'325626',0.52)+leaf(x,y,j%2?-1.5:1.5,-2.27,1.22+i*0.22,'40872d');
  })+(i===3?repeat(4,j=>star(6.8+j*0.87,4+j%2,1.02,'e5f8d1')):'');
  const vine=name==='cucumber',sesame=name==='sesame';
  const count=1+i,height=vine?3.4+i*3.82:2.41+i*3.72;
  const x=t=>8+Math.sin(t*4.31)*0.65,y=t=>16-height*t;
  let body=vine?panel(7,1,2,15,bark,0.17):'';
  body+=repeat(7,j=>pen('M'+x(j/7)+' '+y(j/7)+'L'+x((j+1)/7)+' '+y((j+1)/7),'28511d',0.73));
  body+=repeat(count*2,j=>{
    const t=0.31+0.63*j/(count*2),sign=j%2?-1:1;
    return leaf(x(t),y(t),sign*(2.55+0.68*i),-1.54-i*0.47+Math.sin(j*5),sesame?1.18:1.34+i*0.24,
      shade(green,(j*19)%37-8));
  });
  if(i===3)body+=repeat(3,j=>{
    const a=[5,10.81,7.26][j],b=[6.7,7.3,3.94][j];
    if(vine)return pen('M8 '+(b-1)+'L'+a+' '+b,'385623',0.44)+
      k.spin(j*11-15,a,b,panel(a-0.92,b,1.84,5.68,'819c27')+k.r(a-0.55,b+1,0.29,3.3,'b6ca48'));
    return star(a,b,sesame?1.67:1.26,'f8f2da',5,0.51*j)+k.disk(a,b,0.62,'ecc458',6);
  });
  return body;
}
for(const name of ['soy','sesame','wasabi','rice','cucumber'])for(let i=0;i<4;i++) {
  add(name+'_stage_'+i,(k,ctx)=>name==='soy'?ctx.use('soybean')(k,[0.06,0.42,0.72,1][i],
    {colour:'598123',ripe:'b7c632'}):herb(k,name,i));
}
for(const face of ['','_bottom','_top'])add('avocado_log'+face,k=>k.tile('timber',{
  color:face?'ad814a':bark,angle:face?0:90,bark:!face,endgrain:!!face,boards:7,seed:91,depth:23
}),16,'opaque');
for(const name of ['','_ripe','_logged'])add('avocado_leaves'+name,k=>{
  const crown=k.tile('foliage',{form:'broad',density:6,size:0.88,color:'365a27',variation:34,seed:47});
  if(name==='_logged')return k.crop(crown,[0,0,16,3],[0,13,16,3],[0,3,3,10],[13,3,3,10]);
  if(!name)return crown;
  return crown+k.pen('M11 2L9 5L9.4 7','564225',0.55)+k.disk(9.5,7.5,2.26,'3e5614',7)+
    k.bauble(9,9.63,3.25,'648821')+k.leaf(9.2,4.6,-3.17,-1.43,1.34,'538933');
});
add('avocado_sapling',k=>k.pen('M8 16L7.32 11L8.53 8L7.63 3.5',bark,1.17)+
  k.sprig(7.48,11,-5.94,-5.42,2.46,green,3)+k.sprig(8,9,6.83,-5.33,2.7,green,9)+
  k.sprig(8,6,-1,-5.56,2.36,'5d8a32'));
for(const head of [true,false])entries.push({key:head?'block/seaweed':'block/seaweed_plant',composition:true,
  alpha:'cutout',draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.animate(20,{frametime:2},frame=>{
      const sway=y=>1.61*Math.sin((y/16+frame/20)*Math.PI*2),x=y=>8+sway(y);
      const stem=k.repeat(16,i=>k.pen('M'+x(i)+' '+i+'L'+x(i+1)+' '+(i+1),'485819',1.1));
      const blades=k.repeat(head?4:8,i=>{
        const y=15-i*1.86;
        return k.leaf(x(y),y,((i%2?-1:1)*3.92)+sway(y)/2,-3.89,1.13,i%3?'748423':'586e13');
      });
      return (head?k.crop(stem,[0,7,16,9]):stem)+blades;
    });
  }});
for(const side of ['top','bottom','side'])add('dried_seaweed_'+side,k=>
  k.tile('textile',{fabric:'canvas',color:'303816',density:4,depth:8})+k.panel(7.33,0,1.34,16,'858463')+
    (side==='side'?'':k.panel(0,7.33,16,1.34,'9a977b')),16,'opaque');
add('cutting_board',k=>k.tile('timber',{seed:3,color:'b38349',boards:4,angle:90})+
  k.panel(3,1,10,1,cream)+k.pen('M4 4L12 4L12 14L4 14Z','80502a',0.27)+
  k.repeat(3,i=>k.p([[5,8+i],[11,6+i],[7,8.1+i]],'98612f')));
add('roller',k=>k.repeat(14,i=>k.panel(3,2+i*2,26,2,i%3?'cca35d':'ba9050',0.28))+
  k.repeat(4,i=>k.panel([5,10,21,26][i],2,1,28,'f5e5bf',0.17)),32);
add('roller_texture',k=>k.fill('fafafa')+k.gleam(1,1,10,14,0.53),16,'opaque');
add('fermentation_barrel',k=>{
  const staves=k.tile('timber',{boards:4,color:'987040',angle:90,seed:18,depth:15,groove:2});
  return k.repeat(8,i=>{
    const x=i%4*12,y=Math.floor(i/4)*14;
    return k.crop(k.place(x,y,12,14,staves),[x,y,12,14])+k.repeat(2,j=>
      k.panel(x,y+2+7*j,12,1.64,'963f2e')+k.bolt(x+3,y+2.82+7*j,0.67,cream));
  })+k.repeat(2,i=>k.place(i*12,28,12,12,staves)+k.panel(i*12+4,32,4,4,'6a4b31'));
},64);
add('cooler_box',k=>{
  const band=(x,w)=>k.panel(x,0,w,14,'4d709c')+k.panel(x,0,w,2.66,'ddecf2')+
    k.gleam(x+1,3,w*0.62,9.5,0.14);
  return k.r(0,0,64,64,'49658e')+band(0,15)+band(15,15)+band(30,13)+band(43,13)+
    k.panel(5.7,1.36,3.6,4.35,steel)+k.bolt(7.5,3.59,1.18,'a4b9c1')+
    k.repeat(6,i=>k.spin(i*60,7.5,9,k.pen('M7.5 9L7.5 6.2M6.6 6.9L7.5 7.62L8.4 6.9','d6eeff',0.43)))+
    k.panel(0,14,15,13,'ddecf2')+k.panel(1,15,13,11,'b1cadb')+
    k.panel(0,27,18,2,'e5f5ff')+k.panel(0,29,15,2,'d9e8f2');
},64);
add('rice_cooker',k=>k.r(0,0,64,64,steel)+k.repeat(4,i=>k.panel(14*i,0,14,12,'9be2bd')+
  k.panel(14*i,0,14,2,'dce6db')+k.panel(14*i,10,14,2,steel)+k.gleam(i*14+1,2,7,8,0.14))+
  k.panel(0,12,14,14,steel)+k.panel(14,12,14,14,'acddc8')+k.panel(0,26,12,12,'434047')+
  k.disk(6,32,4.92,'302e35',10)+k.panel(12,26,4,4,steel)+k.panel(12,30,2,2,'f66d31')+k.bolt(13,31,0.77,'ffe693')+
  k.panel(3,38,6,1,'a8402a')+k.panel(0,39,8,2,'bb4d28'),64);
for(const fish of ['salmon','tuna'])add('rewards/'+fish+'_back',k=>{
  const c=fish==='salmon'?'f87540':'9a223c';
  return k.fill('f3e8d9')+k.r(0,0,8,8,c)+k.panel(0,0,8,8,c)+k.repeat(3,i=>k.p([[0,1+i*2],[4,2.3+i*2],[8,i*2],
    [4,3+i*2]],k.shade(c,36)))+k.r(8,5,6,1,'ec8459')+k.panel(0,8,4,3,'213027')+
    k.repeat(14,i=>k.disk(0.65+i*3.2%15,11.67+i*1.43%4,0.64,'dfd6c4',7));
});
module.exports=entries;
