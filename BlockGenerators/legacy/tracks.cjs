'use strict';
const {compose,iron,steel,bearing}=require('./rolling-stock.cjs');
const {rectangle,shade,polygon,bevel}=require('../core.cjs');
const {bolt,strap}=require('../hardware.cjs');
const rock=require('../rock.cjs');

// Track model sheets in 32-unit space. The long-running rail sections must have constant end profiles.
function track(color,style,material,finish={}) {
  const {board,fit,clip}=compose();
  const fade=amount=>color.replace(/../g,(part,i)=>{
    const base=parseInt(part,16),light=[216,170,255][i/2];
    return Math.round(base*(1-amount)+light*amount).toString(16).padStart(2,'0');
  });
  const portal=style.startsWith('portal_'),bare=material==='tieless';
  const phantom=material==='phantom',ender=material==='ender';
  const metal=phantom?'3fbe6d':ender?'4a9690':finish.head||'989798';
  const rail=(x,y,w,h,base)=>rectangle(x,y,w,h,shade(base,-47))+
    rectangle(x,y,w,h*0.83,base)+rectangle(x,y+h*0.11,w,h*0.24,shade(base,57))+
    rectangle(x,y+h*0.35,w,h*0.30,shade(base,19));
  function tie(x,y,w,tone,i) {
    if(bare)return '';
    let body;
    if(material==='blackstone') {
      const stone=rock({color:tone,count:6,depth:19,seed:42+i});
      body=clip(x,y,w,32,fit(x,y,128,128,stone)+(w>128?fit(x+128,y,128,128,stone):''));
    }
    else if(phantom)body=bevel(x,y,w,32,3,4,tone)+rectangle(x,y+7,w,2,'9ba7ff');
    else body=board(x,y,w,32,tone,3,15+i);
    if(finish.streaks) {
      const shades=finish.streaks;
      const band=(offset,tint,amplitude)=>polygon([
        [x+6,y+offset],[x+w*0.36,y+offset-amplitude],[x+w*0.75,y+offset+1],[x+w-4,y+offset-1],
        [x+w*0.79,y+offset+4],[x+w*0.54,y+offset+3],[x+w*0.36,y+offset+4-amplitude]
      ],tint,portal?0.26:0.54);
      if(w>=128)body+=band(9,shades[i%shades.length],2)+band(20,shades[(i+1)%shades.length],4);
    }
    if(material==='bamboo'||material==='stripped_bamboo') for(const dx of [36,102,139]) {
      if(dx+7>w)continue;
      body+=rectangle(x+dx,y,5,32,shade(tone,-18))+rectangle(x+dx+5,y,2,32,shade(tone,13));
    }
    return body;
  }
  let body='';
  // Each half tie runs outward from the centre. The three gauges sample the rail at x=124 (+/-16).
  if(style.includes('crossing')) {
    body=rectangle(0,0,256,256,iron);
    for(let i=0;i<7;i++)body+=tie(16,16+32*i,224,color,i);
    if(phantom)body+=bearing(128,128,42,'6072b0');
    for(const x of [36,220])for(const y of [36,220])body+=bolt(x,y,9,finish.pin||steel);
  } else if(style.includes('mip')) {
    if(bare)body=rectangle(0,0,256,256,iron,1/255);
    else for(let i=0;i<3;i++) {
      const y=24+i*64,tone=portal?fade([0.1,0.43,0.81][i]):color;
      body+=tie(0,y,176,tone,0)+tie(176,y,32,tone,1);
      for(const x of [98,150])body+=bolt(x,y+15,5,portal&&i===2?'fbecff':finish.pin||iron);
    }
  } else {
    const tone=portal?fade(0.43):color;
    body=tie(0,0,portal?176:208,tone,0)+tie(0,32,176,tone,1)+tie(0,64,176,shade(tone,-12),2);
    if(!bare)for(const x of [98,150])body+=bolt(x,15,5,finish.pin||iron);
    if(portal)body+=tie(0,224,176,fade(0.71),1);
    // Mount under the rail foot. Its entire 3 by 4 texel UV is sampled on the end cap.
    body+=rectangle(176,32,24,32,'56465f')+strap(176,32,24,32,portal?'bd78fa':iron,31)+bolt(188,48,6,steel);
    body+=rail(0,96,208,32,'574b49')+rail(0,136,192,32,iron)+rail(0,176,192,48,metal);
    if(portal) {
      for(const [y,h] of [[96,32],[136,32],[176,48]])for(let i=0;i<12;i++) {
        body+=rectangle(i*16,y,16,h,'bb6aff',(i+0.5)/14);
        body+=polygon([[i*16,y+5],[i*16+16,y+5],[i*16+16,y+10],[i*16,y+10]],'ffe8ff',i/17);
      }
    } else body+=rail(248,168,8,88,metal);
  }
  // The second frame is intentionally empty. The mod selects visibility using the sprite animation.
  if(phantom)return {body,w:512,h:256,blankCells:[1],mcmeta:{animation:{frametime:10000000}}};
  return {body,w:256,h:256};
}
module.exports=track;
