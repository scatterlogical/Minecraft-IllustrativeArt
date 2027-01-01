'use strict';
const alloys={andesite:'858781',copper:'bc6547',brass:'d49c4d'};

function bars({use},name) {
  const {tube,strap,bolt}=use('hardware');
  const {shade,polygon}=use('core');
  const color=alloys[name];
  let body=tube(56,0,16,128,color,21);
  if(name==='andesite') {
    for(let y=0;y<128;y+=26)body+=strap(0,y,128,11,color,21)+bolt(64,y+6,5,shade(color,12));
  } else if(name==='brass') {
    for(const x of [0,120])body+=tube(x,0,8,128,color,21);
    for(const x of [0,64]) {
      body+=polygon([[x,14],[x+64,14],[x+64,45],[x+56,45],[x+44,29],[x+20,29],[x+8,45],[x,45]],
        shade(color,-17));
    }
    body+=strap(0,0,128,22,color,37);
  } else {
    for(const x of [0,64])for(const y of [24,56,88]) {
      body+=polygon([[x,y],[x+14,y],[x+64,y+26],[x+50,y+28]],shade(color,14))+
        polygon([[x,y+24],[x+50,y],[x+64,y],[x+14,y+28]],shade(color,-12));
    }
    body+=strap(0,0,128,23,color,21)+strap(0,111,128,17,color,23)+tube(55,0,18,128,color,23);
  }
  return body;
}

function scaffold({use,sheet},metal,inside,linked) {
  const {tube,strapFace:strap,bolt}=use('hardware');
  const {shade,polygon,group}=use('core');
  const {connected}=use('legacy/rolling-stock');
  const color=inside?shade(metal,-43):metal;
  function draw(mask) {
    const depth=inside?13:28;
    let body=strap(0,0,128,24,color,depth)+strap(0,48,128,16,color,depth);
    for(const right of [false,true]) {
      if(mask&(right?2:8))continue;
      const side=tube(0,16,16,mask?32:112,color,depth)+
        polygon([[5,47],[40,23],[56,23],[25,49]],shade(color,-12))+
        polygon([[5,47],[40,23],[46,23],[13,48]],shade(color,18))+bolt(12,56,6,metal);
      body+=right?group('translate(128 0) scale(-1 1)',side):side;
    }
    if(mask===10)body+=tube(56,23,16,25,color,depth);
    return body;
  }
  return linked?connected(sheet,'horizontal',draw):draw(0);
}

const patinas={'':'c16a4e',exposed_:'a07860',weathered_:'69906e',oxidized_:'449782'};
function roof({use,sheet},patina,form,linked) {
  const {rectangle,polygon,shade,turn,group,bevel}=use('core');
  const {rolled}=use('legacy/rolling-stock');
  const color=patinas[patina],stem=rolled(color);
  let patinaMarks='';
  if(patina)for(const [x,y,s] of [[4,5,1],[60,42,0.6],[23,90,0.42],[90,98,0.62],[111,24,0.26]]) {
    const fleck=patina==='exposed_'?'60896c':patina==='weathered_'?'4db7a4':'94b98a';
    patinaMarks+=group('translate('+x+' '+y+') scale('+s+')',
      polygon([[2,3],[30,3],[24,12],[36,14],[33,23],[18,29],[16,23],[0,34],[8,18]],fleck,0.52)+
      polygon([[27,30],[36,25],[33,31],[22,38]],fleck,0.67));
  }
  if(form==='roof')return stem+patinaMarks;
  const diamond=form==='tiles';
  let course=rectangle(0,0,128,128,shade(color,-23));
  if(diamond) {
    for(let y=-64;y<160;y+=32)for(let x=(y/32%2?0:-32);x<148;x+=64) {
      course+=polygon([[x,y-27],[x+32,y],[x,y+35],[x-32,y]],shade(color,-27))+
        polygon([[x,y-32],[x+32,y],[x,y+28],[x-32,y]],color)+
        polygon([[x-32,y],[x-5,y+12],[x+24,y+5],[x,y+28]],shade(color,11));
    }
  } else {
    course=use('masonry')({rows:2,columns:2,color,mortar:shade(color,-35),bounded:true,depth:25,edge:6,joint:1.4});
  }
  course+=patinaMarks;
  if(!linked)return course;
  // AllCTTypes.ROOF uses a 3x3 perimeter, two valleys and four internal corners.
  function cell(index) {
    if(index===3)return patina||diamond?'':bevel(40,40,48,48,7,6,color);
    if(index===5)return stem+patinaMarks;
    const fold=polygon([[0,0],[128,128],[112,128],[0,16]],shade(color,-30))+
      polygon([[0,0],[12,0],[128,116],[128,128]],shade(color,29));
    if(index===7||index===11)return course+turn(index===7?0:90,fold);
    if(index>=12)return course+turn((index-12)*90,fold);
    if(index%2===0&&index!==4&&index!==6) {
      const angle=({0:0,2:90,10:180,8:270})[index];
      return turn(angle,course+fold);
    }
    return turn(({1:0,6:90,9:180,4:270})[index],course);
  }
  return sheet(Array.from({length:4},(_,y)=>Array.from({length:4},(_,x)=>cell(x+4*y))));
}

function vault({use,sheet},face,size) {
  const {shade,rectangle,polygon,turn}=use('core');
  const {tube,bolt,strap}=use('hardware');
  const {connected,iron,steel,rolled,surround}=use('legacy/rolling-stock');
  const bottom=face==='bottom',front=face==='front',medium=size==='medium';
  const color=bottom?'292833':face==='top'?'4a5871':'424960';
  function draw(mask) {
    const x=mask&10,y=mask&5;
    if(size==='large'&&(!x||front&&!y))return '';
    if(medium&&(x===10||front&&(y===5||Boolean(x)!==Boolean(y))))return '';
    let body=rolled(color);
    if(front) {
      body+=surround(mask,iron,18,false)+surround(mask,steel,7,false);
      for(let i=0;i<4;i++)if(!(mask&(1<<i))&&!(mask&(1<<((i+1)%4)))) {
        body+=turn(i*90,polygon([[83,7],[121,7],[121,45],[98,34]],iron)+bolt(106,22,8,steel));
      }
      if(x&&y&&x!==10&&y!==5)body+=bolt(x===2?94:34,y===4?94:34,7,steel);
      return body;
    }
    if(bottom) {
      body+=tube(0,0,16,128,iron,20)+tube(112,0,16,128,iron,21);
      if(x===10||medium&&x===8)body+=polygon([[19,0],[35,0],[109,110],[109,128]],iron)+
        polygon([[19,116],[102,0],[111,0],[34,128],[19,128]],iron);
    } else {
      for(let u=11;u<126;u+=26)body+=rectangle(u,0,4,128,shade(color,8));
      if(size!=='small'&&x!==10)body+=bolt(x===2?98:30,y===4?84:44,6,steel);
    }
    for(const side of [0,2])if(!(mask&(1<<side))) {
      body+=turn(side*90,rectangle(0,0,128,20,iron)+strap(0,3,128,12,bottom?iron:steel,19));
    }
    if(medium&&!x&&!bottom)body+=tube(37,19,10,90,steel,22)+tube(81,19,10,90,steel,22);
    return body;
  }
  return size==='small'?draw(0):connected(sheet,'rectangle',draw);
}

module.exports=function structures(add) {
  for(const [material,color] of Object.entries(alloys)) {
    add('bars/'+material+'_bars',ctx=>bars(ctx,material),'cutout');
    add('bars/'+material+'_bars_edge',({use})=>use('hardware').tube(56,0,16,128,color,24),'cutout');
    for(const inside of [false,true])for(const linked of [false,true]) {
      const path='scaffold/'+material+'_scaffold'+(inside?'_inside':'')+(linked?'_connected':'');
      add(path,ctx=>scaffold(ctx,color,inside,linked),'cutout');
    }
  }
  for(const patina of Object.keys(patinas)) {
    const prefix='copper/'+patina+'copper_';
    add(prefix+'roof_top',ctx=>roof(ctx,patina,'roof'));
    for(const form of ['shingles','tiles']) {
      add(prefix+form,ctx=>roof(ctx,patina,form));
      add(prefix+form+'_top_connected',ctx=>roof(ctx,patina,form,true),'cutout');
    }
  }
  for(const face of ['top','bottom','side','front'])for(const size of ['small','medium','large']) {
    add('vault/vault_'+face+'_'+size,ctx=>vault(ctx,face,size),size==='small'?'opaque':'cutout');
  }
  for(const name of ['standard_track','standard_track_mip','portal_track','portal_track_mip',
    'standard_track_crossing'])add(name,({use})=>use('legacy/tracks')('71533c',name,'spruce'),
      name.endsWith('crossing')?'opaque':'cutout');
};
