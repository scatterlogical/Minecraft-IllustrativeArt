'use strict';
const footprints=require('./footprints.json');
module.exports=Object.entries(footprints).map(([name,layout])=>({
  key:'block/'+name,composition:true,alpha:layout[4][0]?.length===0?'blank':'mapped',
  draw(ctx){
    return ctx.use('placed-art')(ctx,layout,(k,i,n,w,h)=>drawLayer(name,k,i,n));
  }
}));
function drawLayer(name,k,i,n){
  const opacity={otherglass:15,dimensional_matrix:98,spirit_attuned_crystal:184,stable_wormhole_center_unlinked:204,
    spirit_grindstone_faces:214,spirit_grindstone_sides:214}[name];
  const body=paint(name,k,i,n);
  return opacity?k.compose({body,opacity:opacity/255}):body;
}
const glyphs=[
  'M4 5L8 2L12 5L8 8Z M4 8L8 11L5 15M9 12L14 10','M3 4L7 1L11 5L8 8L5 5M2 14L6 10L11 14L14 9',
  'M1 4H15M3 1L6 3L10 1M4 8H11L5 14H12','M7 2L2 7L5 14L9 11L4 4M11 2V8L14 12',
  'M2 14L8 2L14 14M3 10H13M8 8V15','M3 3H12L8 7L12 10L7 14L3 10L7 6Z',
  'M2 6L6 2V12L11 8V2M8 14L14 11','M2 1L8 8L14 1M8 8V14M2 11L5 14M11 14L14 11',
  'M3 4L8 2L13 5L10 9L5 7L3 4M10 9L13 14M2 14L5 11','M2 2H14L4 14H12M2 7H10',
  'M3 13L5 2L12 8L2 8M10 11L14 14','M7 2L2 8L7 14M9 4H14L10 8L14 13',
  'M3 4L8 2L14 6L9 11L6 7L2 11L8 15','M1 7L7 2L14 7L7 12ZM4 5L11 14'
];
function paint(name,k,i,n){
  const {fill,r,pen,panel,bauble,shade,repeat,spin,ink,iron,brass,stone,tile}=k;
  const blue='59cada',cream='e4c9aa',dark='332e38',violet='a581d1';
  const metals={gold:brass,golden:brass,copper:'df9464',silver:'c4d1de',platinum:'84d7eb',
    iesnium:blue,eldritch:violet};
  const trim=metals[name.split('_').pop()]||cream;
  const base=name.startsWith('dark')||name.endsWith('dark')||name.includes('otherrock')?dark:'d0c1b7';
  if(name.includes('candle'))return fill(name.endsWith('white')?'ede9df':'ead398')+r(0,0,16,1,cream);
  if(name.startsWith('chalk'))return {free:true,body:pen(glyphs[+name.split('/')[1]],'f7fbff',1.38)};
  if(name.startsWith('crop/')){
    const stage=+name.slice(-1),len=3+stage*2.25;
    return {free:true,body:k.sprig(8,16,1,-len,1.2+stage*.47,'678837',2)+
      pen('M8 16L9 '+(16-len),'795332',.72)+(stage>3?repeat(stage-2,j=>
        bauble(8+(j%2?-3:3),14-j*3,.72+j*.12,'fff7ba',true)):'')};
  }
  if(name.includes('sacrificial'))return fill(base)+panel(0,0,10,6,base)+panel(0,0,10,1,trim,.18)+
    panel(0,4.81,10,1.19,trim,.22)+k.star(5,2.94,1.75,trim,4)+panel(0,6,5,1,trim)+
    panel(0,7,5,1,trim)+panel(7,7,8,8,base)+
    pen(k.box(7.6,7.6,6.8,6.8),trim,.42)+k.disk(11,11,2.95,shade(base,-42),8);
  if(name.endsWith('chalice')){
    const c=name==='celestial_chalice'?'ede8d9':'544056';
    return fill(c)+repeat(3,j=>panel(0,j*5,16,1,brass,.21))+k.star(3,3,2.23,blue,4)+
      k.star(9,3,2.23,blue,4);
  }
  if(name.startsWith('actuator')){
    const c=name.includes('inert')?iron:name.includes('iesnium')?blue:brass;
    return fill(base)+panel(0,0,5,6,shade(c,-41))+k.star(2.5,3,2,c)+
      repeat(3,j=>panel(5,j*2,5,2,c))+panel(0,6,5,4,c)+repeat(2,j=>k.port(10,10+j*4,1.9,base,ink));
  }
  if(name.includes('wormhole_frame')){
    const c=name.includes('entity')?shade(blue,name.endsWith('dark')?-75:13):base;
    return fill(c)+repeat(4,j=>spin(j*90,8,8,panel(3,1,10,3,c)+k.star(8,2.5,1.33,shade(c,52),4)));
  }
  if(name==='dimensional_mineshaft_portal'){
    const random=k.random(302);
    return fill('100d23')+repeat(92,j=>k.star(random()*16,random()*16,.05+.14*random(),
      shade(j%2?blue:violet,Math.cos((j+i)*1.57)*54),4));
  }
  if(name.startsWith('lamp')||name==='dimensional_mineshaft_top'){
    const c=name==='lamp_red'?'c24045':'8a5d40';
    return fill(c)+repeat(4,j=>panel(j*4,0,1.14,16,shade(c,37)))+repeat(3,j=>panel(0,j*5,16,1,brass))+
      k.port(13,2,1.98,c,'ffcc81');
  }
  if(name.startsWith('pedestal')||name==='ol'||name==='dimensional_extractor'){
    return fill(base)+panel(0,0,2.5,5.5,base)+panel(3,0,4,4,base)+k.star(5,2,1.68,blue,4)+
      panel(9,0,7,7,shade(base,-39))+k.port(12.5,3.5,3,base,name.includes('extractor')?violet:cream)+
      repeat(3,j=>panel(0,7+j*3,16,2.92,base));
  }
  if(name.includes('spirit_fire')||name==='spirit_campfire_fire'){
    const color=['fee7c8','fbddff','fc76da','301848'][Number(name.slice(-1))||0];
    return {free:true,body:repeat(6,j=>{
      const x=2+j*2.4,y=3+2.7*Math.sin(i/n*k.tau+j)+Math.abs(j-2.5)*1.95;
      return k.p([[x-2,16],[x-1.5,11],[x+1,y+2],[x-.4,y],[x+2.1,10],[x+1.94,16]],shade(color,9*j-20));
    })+k.star(8,13,3.1,shade(color,42),5)};
  }
  if(name==='spirit_campfire_log_lit')return k.wood('625368')+repeat(3,j=>pen('M0 '+(j*5+2)+'l6 1l3 -2l7 1',
    shade(violet,18*i),.65));
  if(name==='spirit_lantern')return fill('725e61')+panel(0,2,6,7,'a89274')+bauble(3,5.6,2.19+i*.16,'edccff',true);
  if(name==='spirit_torch')return fill('775837')+panel(7,6,2,2,'f1ddff');
  if(name.includes('spirit_grindstone'))return stone('b7b7c4')+
    (name.endsWith('faces')?k.ring(8,8,6,'735e77'):repeat(3,j=>panel(0,2+5*j,16,2,iron)));
  if(name.includes('skull'))return fill(name.startsWith('wither')?dark:'bfb3a7')+
    repeat(2,j=>r(4.4+j*1.76,11,1.32,1.76,ink))+r(5.5,13,.91,1.62,ink);
  if(name.includes('ore')&&!name.startsWith('other'))return tile('ore',{color:name.startsWith('silver')?'ded9dd':blue,
    host:k.use('rock')({color:name.includes('deep')?'363341':'89828a'})});
  if(name.includes('anvil'))return fill('396676')+panel(1,0,14,16,'5a99ad')+k.gleam(2,2,10,9);
  if(name.includes('otherworld'))return k.use('grove')(k,name,'41363a','93769b','d1c0cc');
  if(name.startsWith('otherplanks'))return k.wood('8b719b',name.includes('door')?90:0)+
    (name.includes('door')?k.rim(dark,1.62)+(name.endsWith('top')?k.star(8,8,4,violet):bauble(2,4,.81,brass)):'');
  if(name==='otherglass')return fill('e7d7fe')+k.gleam(1,1,6,5);
  if(name==='otherflower')return {free:true,body:k.sprig(8,16,-1,-10,2.61,'4d8043')+k.star(7,5,4,blue,6)};
  if(name.includes('bricks'))return tile('masonry',{color:base,mortar:shade(base,-42),
    cracks:name.startsWith('cracked')?5:0})+(name.includes('chiseled')?pen('M8 1L15 8L8 15L1 8Z',iron,1):'');
  if(name==='debug_block')return fill(ink)+pen('M4 2V14H9L13 10V6L9 2Z',brass,2);
  if(name.includes('other')||name==='old_gold')return stone(name==='old_gold'?'c69a53':base,16,
    name.includes('cobble')?19:6)+(metals[name.split('_').pop()]?panel(0,6,16,4,trim)+k.star(8,8,3,trim):'')+
    (name.startsWith('polished')?k.gleam(1,1,11,14):'');
  if(name==='dimensional_matrix'||name.includes('unlinked')||name==='spirit_attuned_crystal'){
    return tile('crystal',{color:violet,habit:'matrix'})+k.star(8,8,5.22,'e0caff',4);
  }
  if(name.endsWith('_block')){
    const c=name.includes('iesnium')?blue:name.includes('tallow')?'eee1d4':'cbc9d3';
    return name.startsWith('raw')?stone(c,24,19):fill(c)+panel(0,0,16,16,c,1.4)+k.gleam(1,1,12,14);
  }
  throw Error(name);
}
