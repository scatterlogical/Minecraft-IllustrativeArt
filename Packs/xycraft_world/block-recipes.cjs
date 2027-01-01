'use strict';
const recipes=[];
function add(name,alpha,draw) {
  recipes.push({key:'block/'+name,alpha,composition:true,draw:ctx=>draw(ctx.use('xycraft')(ctx))});
}
const cut=(name,draw)=>add(name,'cutout',draw);
const solid=(name,draw)=>add(name,'opaque',draw);
function pair(name,alpha,draw,sizes) {
  for(const single of [false,true])add('connected/'+name+(single?'_single':''),alpha,k=>
    k.matrix(single,state=>draw(k,state),sizes));
}

const aluminum='c9d7d7',basalt='28272c',iron='89898c';
const large=[256,512];
const steel=(k,color)=>k.fill(color)+k.gleam(11,33,0.17)+k.gleam(55,14,0.11);
const masonry=(k,color,tiles,options)=>k.bond(color,{rows:tiles?4:2,columns:tiles?2:1,
  edge:tiles?4:7,corner:tiles?5:8,joint:5,depth:color===basalt?12:25,...options});

// Each host has the same fracture planes as its barren neighbour. The Xychorium
// material is drawn behind it by the mod, through irregular mineral pockets.
solid('kivi',k=>k.host('kivi'));
for(const host of ['kivi','stone','deepslate']) {
  solid('aluminum_ore_'+host,k=>k.use('ore')({
    host:k.host(host),color:aluminum,glint:'ffffff',count:7,seed:85
  }));
  cut('xychorium_ore_'+host,k=>k.atlas(k.cutCrystals(k.host(host),
    [[32,38,21],[89,32,17],[77,66,16],[41,90,20],[100,99,15]],54,
    host==='stone'?'797477':host==='kivi'?'27242f':'44444e'),256));
}
solid('raw_aluminum_block',k=>k.use('rock')({
  aggregate:true,count:19,gap:0.11,color:'a6babb',depth:41,variation:39,rounded:0.16
}));

for(const [material,color] of [['aluminum',aluminum],['kivi',basalt]]) {
  for(const tiles of [false,true]) {
    const name=material+(tiles?'_tiles':'_bricks');
    for(const cloud of [false,true])add(name+(cloud?'_cloud':''),cloud?'cutout':'opaque',
      k=>k.atlas(masonry(k,color,tiles,{openMortar:cloud}),tiles?256:128));
  }
  cut(material+'_pillar',k=>k.tube(0,0,27,128,color,18)+k.tube(101,0,27,128,color,18)+
    k.repeat(4,i=>k.plate(34,3+32*i,60,26,color,5,16)));
  cut(material+'_pillar_top',k=>{
    const frame=k.hole(k.plate(0,0,128,128,color,9,18),k.box(26,26,76,76)+
      k.repeat(4,i=>k.box(i%2?105:6,i<2?6:105,17,17)));
    return frame+k.plate(33,33,62,62,color,9);
  });
}
for(const tiles of [false,true])cut('inverted_'+(tiles?'tiles':'bricks')+'_cloud',k=>{
  const h=tiles?32:64,w=2*h;
  return k.atlas(k.repeat(128/h,j=>k.r(0,h*j,128,7,'17151a')+
    k.r(0,h*j,128,1,'37323c')+k.repeat(128/w,i=>k.tube(w*i+(j%2)*h,7+h*j,7,h-7,'272331',10))),tiles?256:128);
});
const gems={blue:['275fac','52b6d7','85ebf0'],dark:['201c25','474670','8076aa'],
  green:['199531','48a552','81e48d'],light:['e9efe5','d7bfb8','fff7da'],red:['b42621','bb414f','f68a69']};
for(const [tone,[color,shine,lip]] of Object.entries(gems)) {
  solid('matte_xychorium_bricks_'+tone,k=>masonry(k,color,false,{variation:8,joint:4,depth:19}));
  for(const stack of [false,true])solid('matte_xychorium_'+(stack?'layers':'bricks')+'_shiny_'+tone,k=>
    masonry(k,shine,false,{stagger:stack?0:0.5,mortar:k.shade(shine,-16),edge:8,depth:32,joint:4})+
    k.gleam(12,26,0.24,lip)+k.gleam(46,9,0.25,lip));
}

// Core assembles a face independently in each quadrant. Keep the reflection
// anchored to the glass, even when one half samples a different quadrant state.
const windows=[
  ['',8,'498cdc'],['_dire',5,'262529',0,null,true],['_dark',11,'68606a',108,large],
  ['_glowing',13,'ffef54'],['_glowing_clear',13,'ffef54',0,null,true],
  ['_immortal',26,'37343d',0,large],['_reinforced',15,'46305a',0,large],
  ['_silicon',8,'fcffff',0,large],['_phantom',8,'508fce',93],
  ['_phantom_dark',10,'605560',105,[256,256]],['_phantom_glowing',13,'ffef54',93],
  ['_rgb',8,'35323a',0,null,true]
];
for(const [name,width,accent,alpha=0,sizes,clear] of windows) {
  const trim=name==='_silicon'?'a3aaa9':name==='_reinforced'?'49484a':'201f26';
  const color=name.includes('dark')?'342932':'a8978b';
  pair('glass_viewer'+name,alpha?'translucent':'cutout',(k,i)=>k.glass(i,trim,width,accent,
    {color,alpha,clear}),sizes||undefined);
}
add('connected/glass_viewer_rgb_base','translucent',k=>
  k.r(0,0,128,128,'ecefff',80/255)+k.gleam(17,28,75/175,'ffffff'));
add('connected/glass_viewer_rgb_frost','translucent',k=>k.matrix(false,i=>
  k.compose({body:k.joint(i,'d4d6db',8)+k.gleam(45,9,0.48,'4e4a58'),opacity:80/255})));
cut('connected/glass_viewer_rgb_frost_single',k=>k.glass(0,'9c9c9f',9,'ffffff'));
pair('lamp_rgb_glowing','cutout',(k,i)=>k.glass(i,'211f26',13,'ff3f3b'));
pair('xychorium_storage','cutout',(k,i)=>k.joint(i,'333333',15,'414141'));
pair('aurey_cloud','cutout',(k,i)=>k.joint(i,'d0d4d6',12,'ffffff'));
pair('light','cutout',(k,i)=>k.glass(i,'17161c',16,'96909d'),large);
pair('aluminum_storage','opaque',(k,i)=>steel(k,aluminum)+k.joint(i,'a0a8aa',11,'ffffff'));
pair('iron_plate','opaque',(k,i)=>steel(k,iron)+k.joint(i,'68656a',7,'aaaaaa'));
pair('smooth_kivi','opaque',(k,i)=>k.host('kivi')+k.joint(i,'19171e',7,'2c2930',12));
pair('kivi_rajan','opaque',(k,i)=>k.host('kivi')+k.joint(i,'3f3b42',16,'16151c',15));
for(const name of ['aluminum_trim','kivi_trim','kivi_trimmed','immortal_aluminum','immortal_stone']) {
  const silver=name.includes('aluminum'),engraved=name.startsWith('immortal');
  const trim=silver?'9f9da4':'1d1b20',width=engraved?18:name==='kivi_trimmed'?6:11;
  pair(name,'cutout',(k,i)=>{
    const base=silver?steel(k,aluminum):k.host('kivi');
    let body=k.inlay(i,base,trim,width);
    if(!engraved)return body;
    // Engraved angular links run only across the exposed outer lips.
    for(const edge of [[0,1,2,3],[],[1,3],[0,2],[]][i]) {
      const strip=k.repeat(3,j=>k.move(22+28*j,0,
        k.path(
          'M0 9L5 3L21 4L24 10L20 15L10 13L9 8L14 9L17 12L20 9L17 6L6 7L4 15Z',silver?'706c74':'67616d')));
      body+=k.turn(90*edge,strip);
    }
    return body;
  },engraved?(silver?large:[512,512]):undefined);
}

// Vanilla and the reference parent both request the central stem. The wider
// PureBDcraft cap has independent end faces in the two upper-left squares.
for(const metal of ['aluminum','copper'])cut(metal+'_torch',k=>{
  const copper=metal==='copper';
  const rim=copper?'b96237':aluminum,light=copper?'92ff2e':'fff9df';
  return k.r(48,28,4,4,rim)+k.tube(60,0,4,20,rim,22)+k.tube(56,33,16,95,'926133',32)+k.tube(56,24,16,25,light,18)+
    k.tube(52,44,24,32,rim,28)+k.strap(52,48,24,13,light,18)+
    k.r(0,0,24,24,rim)+k.disk(12,12,11,'745640')+k.r(24,0,24,24,rim)+k.disk(36,12,11,light);
});
const soil=k=>k.use('rock')({count:14,depth:19,color:'806150',variation:36});
solid('geyser_side',soil);
solid('geyser_top',k=>soil(k)+k.disk(64,64,50,'785743',9,-24)+
  k.disk(64,64,33,'563a31',9,-30)+k.disk(64,64,20,'2a1e1d',9,-22));
cut('geyser_chunks',k=>k.repeat(8,i=>{
  const color=['ac9172','80554a','927760','704e46'][i%4];
  return k.move(32*(i%4),32*Math.floor(i/4),k.r(0,0,32,32,color)+
      k.p([[0,0],[19,0],[11,5],[7,4],[0,13]],k.shade(color,13)));
}));

// OBJ model dimensions in source texels. Keep coloured debugging rectangles off
// full-face glass UVs and let the mod apply its own colour multiplication.
function lens(k,x,y,w,h,alpha=185) {
  const core=k.r(x,y,w,h,'bbbcc2')+k.gloss(x-w*0.25,y,w,h,0.48)+k.gloss(x+w*0.25,y,w*0.82,h,0.37);
  return k.compose({body:core,mask:k.box(x,y,w,h),opacity:alpha/255});
}
const base=(k,x,y,size)=>k.r(x,y,size,size,'27252b')+k.plate(x,y,size,size,'353239',7,15)+
  k.plate(x+7,y+7,size-14,size-14,'27252b',5,-19);
function lamp(k,x,y,w,h,color,border,alpha=185) {
  const bw=border;
  return k.hole(k.r(x,y,w,h,color)+k.plate(x,y,w,h,color,bw*0.8),k.box(x+bw,y+bw,w-bw*2,h-bw*2))+
    lens(k,x+bw,y+bw,w-2*bw,h-2*bw,alpha);
}
add('lamp_cube','translucent',k=>lamp(k,0,0,128,128,'c3d4cf',16));
add('lamp_flush','translucent',k=>lamp(k,0,0,64,64,'65616b',8)+base(k,64,0,64)+
  k.repeat(4,i=>k.tube(i*16,64,16,64,'302d32',13))+base(k,64,64,64));
add('lamp_flush_xl','translucent',k=>({
  w:256,h:256,body:k.hole(k.r(8,8,112,112,'353239'),k.box(16,16,96,96))+
    lamp(k,16,16,96,96,'505059',8)+base(k,144,16,96)
}));
add('lamp_lantern','translucent',k=>k.hole(k.r(0,0,128,128,'292730'),k.box(8,8,48,56))+
  lamp(k,8,8,48,56,'3e3c45',8,154)+base(k,72,8,48)+base(k,72,72,48)+
  k.repeat(3,i=>k.tube(i*8,64,8,40,'888586',27)));
for(const xl of [false,true])cut('lamp_mount'+(xl?'_xl':''),k=>{
  const edge=xl?8:24,size=128-edge*2;
  return base(k,edge,edge,size)+k.corners('636067',3,edge+6);
});
add('lamp_pillar','translucent',k=>({
  w:256,h:256,body:lens(k,0,0,64,256)+lens(k,64,0,64,64)+lens(k,64,64,64,64)+
    lamp(k,128,0,128,128,'454249',11)+lamp(k,156,154,72,72,'66616a',7)
}));
solid('lamp_pole_base',k=>base(k,0,0,128)+k.disk(64,64,23,'141318',8,-16)+k.disk(64,64,13,'d1d2d5',8));
add('lamp_pole_light','translucent',k=>k.hole(
  lens(k,48,0,32,128,160)+lens(k,80,0,32,32,160)+lens(k,80,96,32,32,160),
  k.box(56,8,16,112)+k.box(88,8,16,16)+k.box(88,104,16,16)));
module.exports=recipes;
