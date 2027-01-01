// Beeswax, dripping honey, joined hive fronts and neutral woods for runtime colour multiplication.
'use strict';
const {polygon,rectangle,bevel,shade,move,turn,facets}=require('../core.cjs');
const {disk,bolt,strap}=require('../hardware.cjs');
const {fill,compose}=require('../surface.cjs');
const timber=require('../timber.cjs');
const {circuit,radial}=require('./flux.cjs');

function cells(color,rim,columns=4,depth=26,offset=0) {
  const pitch=128/columns;
  const shape=[[0,-0.635],[0.5,-0.32],[0.5,0.32],[0,0.635],[-0.5,0.32],[-0.5,-0.32]];
  let body=fill(rim);
  const polygonAt=scale=>shape.map(pair=>pair.map(x=>x*pitch*scale));
  for(let j=-1;j<=columns;j++)for(let i=-1;i<=columns;i++) {
    const x=pitch*(i+0.5*(j&1)),y=pitch*j;
    const tone=shade(color,((i+columns+j*2+offset+20*columns)%columns/columns-0.4)*depth);
    const section=facets(polygonAt(0.94),polygonAt(0.74),rim,depth,tone)+
      polygon([[0,-pitch*0.46],[pitch*0.34,-pitch*0.22],[-pitch*0.08,-pitch*0.18]],shade(tone,-depth),0.66)+
      polygon([[-pitch*0.28,pitch*0.1],[-pitch*0.07,pitch*0.29],[-pitch*0.23,pitch*0.23]],shade(tone,depth));
    body+=move(x,y,section);
  }
  return body;
}

function drip(x,y,width,length) {
  const right=x+width,middle=x+width*0.61;
  const pool=[[x,y+1],[right-5,y-3],[right,y+4],[middle+6,y+8],[middle+2,y+length-4],[middle-2,y+length],
    [middle-6,y+10],[x+width*0.15,y+7]];
  const lip=polygon(pool,'a35313')+polygon([[x,y+1],[right-5,y-3],[right-2,y+2],[middle+3,y+6],
    [middle,y+length-3],[middle-4,y+8],[x+4,y+5]],'f2a31c');
  return lip+polygon([[x+4,y],[right-8,y-2],[middle+4,y+2],[middle-3,y+3],[middle-2,y+length-10],
    [middle-7,y+4],[x+8,y+4]],'ffdd59')+polygon([[middle-6,y+1],[middle-1,y+2],[middle-3,y+7]],'fffac2');
}

function mouth(x,y,width,color) {
  return bevel(x-width/2-2,y-4,width+4,15,5,2,shade(color,-34),-22)+
    bevel(x-width/2,y-2,width,10,3,2,shade(color,-106),-30)+
    polygon([[x-width/2-3,y+9],[x+width/2+3,y+9],[x+width/2-2,y+14],[x-width/2+4,y+14]],shade(color,-8))+
    polygon([[x-width/2-3,y+9],[x+width/2+4,y+9],[x+7,y+11]],shade(color,24));
}

function pins(species,part,direction) {
  if(part==='end') {
    let body='';
    const centered=species==='aspen';
    const points=centered?[[64,12],[116,64],[64,116],[12,64]]:[[20,20],[108,20],[108,108],[20,108]];
    for(const [x,y] of points) {
      if(direction==='back'&&y<33||direction==='front'&&y>95||direction==='left'&&x>95||
        direction==='right'&&x<33)continue;
      body+=bolt(x,y,5,centered?'624958':'625644');
    }
    return body;
  }
  const rows=species==='spruce'?[12]:species==='yucca'?[12,36]:
    direction==='up'?[12,44,76,108]:part==='front'?[60,108]:[76,108];
  let body='';
  for(const x of [12,116])for(const y of rows) {
    if(direction==='left'&&x===116||direction==='right'&&x===12)continue;
    if(species==='spruce'&&!direction&&x===12)continue;
    body+=bolt(x,y,5.3,'84807c');
  }
  return body;
}

function frame(color,direction,end) {
  const openings=end?['back','left','front','right']:['up','left','down','right'];
  let body='';
  for(let i=0;i<4;i++) {
    if(direction===openings[i])continue;
    const edge=shade(color,i===0||i===3?4:-20);
    body+=turn(90*i,polygon([[0,0],[128,0],[117,10],[11,10]],edge)+
      polygon([[0,0],[128,0],[116,3],[13,3]],shade(edge,12))+
      polygon([[9,9],[119,9],[95,12],[67,10],[54,15],[49,10]],shade(edge,-20)));
  }
  return body;
}

// Hive fronts and honey overlays use the very same entrance anchors.
function hive(species,style,part,direction,color='dedede') {
  const {grain,bays,mouths,cap,brace}=style;
  if(part==='honey') {
    let overlay=mouths.map(([x,y,w],i)=>drip(x-w/2,y,w,Math.min(125-y,22+(i?11:5)))).join('');
    if(style.lip)overlay+=drip(10,style.lip,108,18);
    return overlay;
  }
  const end=part==='end';
  const seed=style.seed;
  let body=timber({color,boards:bays,depth:19,grain:2,groove:4,seed,
    angle:grain==='vertical'?90:0,knot:grain==='knot',endgrain:end&&cap==='ring',turns:3.5});
  if(grain==='woven'&&!end)body=cells(shade(color,-17),color,4,18);
  if(end&&cap==='coffer') {
    const plate=bevel(20,20,88,88,6,7,shade(color,-11),-22);
    body+=compose({body:plate,mask:'M30 27H98L101 31V98L97 101H31L27 98V31Z',reverse:true});
  }
  if(end&&cap==='cross')body+=radial(circuit([[34,8],[34,28],[60,48],[50,63]],shade(color,-38),9));
  if(end&&cap==='rails')body+=rectangle(58,0,12,128,shade(color,-28));
  if(end&&cap==='diamond')body+=radial(circuit([[21,48],[49,21],[64,32]],shade(color,-33),8));
  if(!end) {
    const deep=shade(color,-42);
    if(brace==='post')body+=bevel(56,7,16,114,3,3,shade(color,-10),19);
    if(brace==='twin')for(const x of [25,88])body+=bevel(x,8,15,113,3,3,deep,20);
    if(brace==='cross')body+=circuit([[12,21],[64,85],[116,21]],deep,13)+
      circuit([[14,18],[64,80],[114,18]],shade(color,8),6);
    if(brace==='bow')body+=circuit([[17,42],[48,29],[76,29],[109,42]],deep,11);
    if(brace==='truss')body+=circuit([[15,99],[15,46],[63,29],[113,46],[113,99]],deep,12);
    if(brace==='rails')for(const y of [29,96])body+=bevel(8,y,112,12,2,2,deep,19);
    if(brace==='lattice')for(let x=31;x<110;x+=32)body+=bevel(x,13,9,102,1,2,deep,13);
    if(style.lip)body+=bevel(5,style.lip-8,118,13,3,3,deep,-18);
  }
  body+=frame(color,direction,end);
  if(part==='front')for(const opening of mouths)body+=mouth(...opening,color);
  return body;
}

function bamboo(end,color,flipped=false) {
  const {tube}=require('../hardware.cjs');
  let body=fill(shade(color,-40));
  for(let i=0;i<4;i++) {
    const x=32*i;
    if(end)for(let y=16;y<128;y+=32) {
      body+=disk(x+16,y,16,color,5,24,4,i*0.4)+disk(x+16,y,9,shade(color,-33),5,-28,2,i*0.4);
    } else {
      const y=19+((i*31)%81);
      body+=tube(x,0,32,128,color,29)+polygon([[x,y],[x+14,y-5],[x+31,y],[x+28,y+6],[x+2,y+3]],shade(color,30));
    }
  }
  if(!end)for(const y of [36,84])body+=strap(0,y,128,9,'d8d2c2',23);
  return flipped?turn(180,body):body;
}
module.exports={cells,drip,mouth,pins,frame,hive,bamboo};
