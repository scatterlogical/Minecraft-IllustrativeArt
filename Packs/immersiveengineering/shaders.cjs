'use strict';

// ShaderRegistry applies base, secondary dye, optional decal and fixed straps in order.
// Balloon faces occupy two 6x14 panels plus a separate 3x6 flap. The banner has a
// 20x40 front, a darker reverse and its own pole outside the painted textile.
const white='f6f6f6',ink='232227';
function fabric(t,x,y,w,h,color=white) {
  let body=t.fill(x,y,w,h,color);
  const step=w/3;
  for(let i=0;i<3;i++) {
    const u=x+step*i;
    body+=t.facet([[u,y],[u+0.23*step,y],[u+0.12*step,y+h*0.47],[u+0.32*step,y+h],[u,y+h]],'181818',0.09)+
      t.facet([[u+step*0.3,y],[u+step*0.59,y],[u+step*0.39,y+h]],'ffffff',0.5);
  }
  return body;
}

function bands(t,key,banner) {
  const {fill,line,facet,group}=t;
  const w=banner?42:12,h=banner?41:14;
  const flap=banner?'':fabric(t,13,0,3,6);
  if(key==='0')return banner?fabric(t,0,0,21,h)+fabric(t,21,0,21,h,'dddddd'):fabric(t,0,0,w,h)+flap;
  if(key==='1_0')return fabric(t,0,banner?0:1,w,banner?7:2)+fabric(t,0,h-(banner?6:3),w,banner?6:3);
  if(key==='1_1') {
    let body='';
    for(let i=0;i<(banner?4:3);i++) {
      for(const sign of [1,-1]) {
        const x=banner?(sign===1?1:21):2+6*i;
        const y=banner?6+i*6:(sign===1?0:3);
        const dx=banner?4.8*sign:1.1*sign;
        body+=line([[x,y],[x+dx*0.43,y+0.15],[x+dx,y+(banner?2.4:2.8)]],banner?2.6:0.76,white);
      }
    }
    return body;
  }
  if(key==='whitestripe'||key==='1_2') {
    const thin=key==='whitestripe';
    const pin=banner?[[17,1],[17,21],[20,25]]:[[1.5,14],[1.5,7.7],[3,6.4],[4.5,7.7],[4.5,14]];
    const stripe=banner?[[11,1],[11,29],[15,37],[15,41]]:[[0,5.9],[2.8,2.5],[7,6],[7,14]];
    return thin?line(pin,banner?2:0.9,white):line(stripe,banner?4:1.6,white)+
      line(pin,banner?1.8:0.82,ink)+(banner?'':line([[11,5],[11,14]],1.8,white));
  }
  if(key==='1_3'||key==='1_8') {
    const bottom=key==='1_3';
    return fabric(t,0,bottom?Math.floor(h/2):0,w,Math.ceil(h/2))+(bottom?'':flap);
  }
  if(key==='1_4') {
    if(banner) {
      const leaf=facet([[2,7],[7.4,3.2],[9.8,17],[9.8,26],[6.8,22]],white)+
        facet([[2,18],[6,24.2],[9,29],[4.6,27]],white)+facet([[5,34],[10,30],[9.8,34]],white);
      return leaf+group('translate(176 0) scale(-1 1)',leaf);
    }
    let body='';
    for(let x=3;x<12;x+=6)for(const y of [3.2,9.6])for(let i=0;i<4;i++) {
      const a=i*Math.PI/2;
      body+=facet([[x+0.4*Math.cos(a),y+0.4*Math.sin(a)],[x+2.8*Math.cos(a-0.42),y+2.8*Math.sin(a-0.42)],
        [x+2.2*Math.cos(a+0.38),y+2.2*Math.sin(a+0.38)]],white);
    }
    return body;
  }
  if(key==='1_5') {
    const y=banner?18:7;
    return '<defs><linearGradient id="dip" x1="0%" x2="0%" y2="100%">'+
      '<stop offset="0%" stop-color="#000000" stop-opacity="0.12"/>'+
      '<stop offset="94%" stop-color="#ffffff"/></linearGradient></defs>'+
      '<rect y="'+8*y+'" width="'+8*w+'" height="'+8*(h-y)+'" fill="url(#dip)"/>';
  }
  if(key==='1_6') {
    let body='';
    const radius=banner?2:1.41;
    for(let i=0;i<(banner?6:2);i++)for(let j=0;j<(banner?8:3);j++) {
      const x=banner?4.5+i*6.4+Math.sin(5*j):3+i*6,y=banner?4+j*4.6+Math.sin(i*4):2.5+4*j;
      const r=radius*(1-0.23*((i+j)%2));
      body+=facet([[x,y-r],[x+r*0.25,y-r*0.24],[x+r,y],[x+r*0.25,y+r*0.2],
        [x,y+r],[x-r*0.33,y+r*0.2],[x-r,y],[x-r*0.25,y-r*0.28]],white);
    }
    return body;
  }
  if(key==='1_7') {
    let body='';
    const r=banner?2:1;
    for(let x=0;x<w;x+=r)for(let y=banner?27:0;y<(banner?41:4);y+=r) {
      if((x+y-(banner?27:0))%(2*r))body+=fill(x,y,r,r,white);
    }
    return body;
  }
  throw Error('Unknown secondary shader '+key);
}

function sponsor(t) {
  // Slanted signwriter strokes, with no dependency on the installed fonts.
  const letters={
    N:[[0,5],[0.6,0.25],[2.6,4.9],[3.4,0.17],[4.2,0.42]],
    u:[[0,1.8],[0.25,4.8],[1.4,4.7],[2.6,1.6],[2.3,4.9],[3.4,4.3]],
    k:[[0,4.9],[0.66,0],[0.3,3.6],[2.8,1.9],[1.2,3.2],[2.6,4.7],[3.4,4.4]],
    a:[[2.4,2.8],[1.7,1.9],[0.56,2.5],[0.17,4.6],[1.1,4.9],[2.5,2.05],[2.4,4.9],[3.5,4.3]],
    C:[[3,1.4],[2.4,0.1],[1,0.7],[0,3.5],[0.7,4.9],[2.4,4.8],[3.2,3.9]],
    o:[[2.6,2.8],[1.5,2],[0.3,2.6],[0.1,4.5],[1.7,4.9],[2.8,2.35],[3.5,2.2]],
    l:[[0,4.1],[1.8,1.2],[1.2,0.2],[0.18,1.8],[0.3,4.9],[1.7,4.1]]
  };
  let body='';
  for(const [word,y] of [['Nuka',0],['Cola',6.6]]) {
    let x=y?2.4:1.9;
    for(const letter of word) {
      body+=t.line(letters[letter].map(([u,v])=>[x+u-v*0.31,y+v]),0.6,'ffffff');
      x+=letter==='l'?1.8:3.5;
    }
  }
  return body;
}

function decal(t,key,banner) {
  const {rail,plate,wood,line,facet,place,round}=t;
  const fit=(x,y,w,h,body)=>place(x,y,w,h,body);
  if(key==='uncoloured') {
    if(!banner)return rail(12,6,4,8,t.dark)+rail(0,14,6,2,t.iron);
    let body=wood(44,2,8,42,'7c5c39',90,2)+wood(1,42,41,4,'7c5c39',0,1)+rail(46,0,4,3,t.dark)+
      rail(44,2,8,3,t.brass);
    for(const x of [7,10,31,34])body+=rail(x,42,2,4,t.brass);
    return body;
  }
  if(key==='sponsor')return banner?fit(1,8,20,33,sponsor(t)):fit(6,41,37,37,sponsor(t));
  if(key==='fusion') {
    const cell=plate(0,0,16,16,'e3ae15')+rail(0,4,16,1.1,'9d3715')+
      rail(0,12,16,4,'38331d')+round(8,8.5,2.9,'9d3715',7)+round(8,8.5,1.59,'f7be21',7);
    return banner?fit(6,13,10,16,cell):fit(0,1,12,6,cell)+rail(13,0,3,6,'38331d');
  }
  if(key==='shark') {
    const hull=facet([[0,2],[4,4],[8,2.3],[15,3.8],[12,12],[7,15],[2,11]],ink)+
      facet([[1,4],[8,6],[14,4.5],[10,12.5],[6,13]],'981a29');
    let teeth='';
    for(let x=2;x<14;x+=3)teeth+=facet([[x-1,4],[x+1.9,4.4],[x+0.4,9]],white);
    for(let x=3;x<12;x+=3)teeth+=facet([[x,11.4],[x+1.7,7.4],[x+2.7,12.6]],white);
    return banner?fit(1,20,20,8,hull+teeth):fit(0,3,12,6,hull+teeth);
  }
  if(key==='pipes') {
    let body='';
    for(const [color,points] of [
      ['8c6654',[[1,2],[1,4],[10,4],[10,2],[15,2]]],['4f3a41',[[1,8],[10,8],[10,10],[14,12]]],
      ['b7b5b1',[[1,10],[4,10],[4,12],[8,12],[8,15],[15,15]]],['625256',[[5,0.6],[5,6],[15,6]]]
    ])body+=line(points,1.25,ink)+line(points,0.9,color)+line(points,0.25,'d4b396');
    return banner?fit(1,1,20,39,body):fit(1,0,10,7,body);
  }
  if(key==='circuit') {
    let body='';
    for(let i=0;i<4;i++) {
      const track=line([[0,2],[3,2],[3,5],[5,5],[5,2],[10,2],[10,4],[8,4],[8,3]],0.48,white)+
        line([[2,7],[6,7],[6,5],[8,5]],0.37,white)+round(2,7,0.72,white,8,5);
      body+=t.turn(90*i,track);
    }
    return banner?fit(0,1,42,40,body):fit(0,0,12,14,body)+fit(13,0,3,6,body);
  }
  return bands(t,key,banner);
}

module.exports=function shaders(add) {
  const dyes=Array.from({length:9},(_,i)=>'1_'+i);
  for(const banner of [true,false])for(const key of ['0',...dyes,'uncoloured','sponsor','fusion','shark',
    'pipes','circuit','whitestripe']) {
    const size=banner?64:key==='sponsor'?128:16;
    add('shaders/'+(banner?'banner_':'balloon_')+key,t=>({
      w:8*size,h:8*size,body:decal(t,key,banner)
    }),'cutout');
  }
};
