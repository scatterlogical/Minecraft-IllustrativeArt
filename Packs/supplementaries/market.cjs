'use strict';
const ribbons={
  plain:'d7be96',black:'f2d04d',blue:'acd9ff',brown:'278e89',cyan:'c3ece6',gray:'737e80',green:'972521',
  light_blue:'d0f3f2',light_gray:'eeeeef',lime:'ffbf25',magenta:'f0a7d8',orange:'352322',pink:'ffe0d7',
  purple:'9234b7',red:'f37265',white:'d3dcdb',yellow:'cee7fa'
};

function canopy(kit,name,c,side) {
  const {r,p,path,line,shade,repeat,fit,tile,spin,crop,band,bolt,regular}=kit;
  const accent={black:'e2e1d2',blue:'a72948',brown:'e8b599',cyan:'70c8c9',gray:'586164',
    green:'dfebe0',green2:'84963c',light_blue:'e0ffff',light_gray:'d4d0ce',lime:'dbde4c',
    magenta:'f47ddd',orange:'fdecac',pink:'ffdfdc',purple:'31213a',red:'fce9d5',yellow:'995421'}[name];
  let cloth=tile('textile',{color:c,fabric:'satin',density:4,bend:0.36,depth:10});
  const stripe=(x,w)=>r(x,0,w,16,accent,0.87);
  if(name==='orange') {
    cloth+=repeat(4,i=>spin(90*i,8,8,line('M0 2L2 0 4 2H12L14 0 16 2',accent,0.68)));
    cloth+=p(regular(8,8,5,4),'2ba797')+p(regular(8,8,3.3,4),c)+p(regular(8,8,1.1,4),accent);
  } else if(name==='yellow') {
    cloth+=stripe(2,0.8)+stripe(13.2,0.8)+repeat(2,i=>p(regular(8,4+8*i,4,4),accent)+
      p(regular(8,4+8*i,3.1,4),c)+p(regular(8,4+8*i,0.9,4),accent));
  } else if(name==='purple')cloth+=r(0,8,8,8,accent)+r(8,0,8,8,accent);
  else if(name==='gray')cloth+=r(0,7.6,16,0.8,accent)+stripe(7.6,0.8);
  else if(name==='light_blue')cloth+=r(0,0,16,4,accent)+r(0,8,16,4,accent);
  else if(name==='black')cloth+=r(0,0,16,1,accent);
  else if(name==='green'||name==='green2')cloth+=stripe(8,8);
  else if(name==='blue')cloth+=stripe(4,0.94)+stripe(5.35,0.48)+stripe(11,0.94)+stripe(12.35,0.48);
  else if(name==='brown')cloth+=stripe(5,1)+stripe(10,1);
  else if(accent)cloth+=repeat(name==='magenta'?8:2,i=>{
    const pitch=name==='magenta'?2:8;
    return stripe(i*pitch+pitch/2,pitch/2);
  });
  if(!side)return cloth;
  const hem=name==='orange'||name==='brown'||name==='purple'?'M0 0H16V4H0Z':
    'M0 0H16V3.4L14.1 4 12.1 3.2 10 4 8 3.3 6.1 4 4.1 3.1 2 4 0 3.4Z';
  return crop(cloth+r(0,0,16,0.44,shade(c,17))+r(0,3,16,1,shade(c,-26),0.48),hem)+
    r(0,12,2,2,'694428')+r(0,14,16,2,'714e33')+band(0,14,16,2,'8e6c44')+bolt(1,13,0.66,'a98357');
}
function gift(kit,name,c,face) {
  const {r,p,shade,repeat,crop,panel,regular,bolt,line,gleam,tile,disk,spiralAt}=kit;
  const side=face.startsWith('side')||face==='trapped',top=face==='top';
  const cord=ribbons[name],dark=shade(c,-29);
  if(face==='inside')return r(2,2,12,12,c)+panel(2,2,12,12,c,0.1,1.65,-27)+
    panel(3.62,3.62,8.76,8.76,shade(c,-45),0.85,1,-19);
  let paper=tile('textile',{color:c,fabric:'wool',density:3,depth:7})+
    panel(1,1,14,14,c,0.52,0.51,26)+gleam(1.7,1.7,7,12.6);
  const tie=(x,w)=>r(x,0,w,16,shade(cord,-18))+r(x+w*0.15,0,w*0.7,16,cord);
  if(name==='blue')paper+=line('M0 16L16 0M0 0L16 16',cord,1.18);
  else if(name==='lime'&&side)paper+=repeat(7,i=>line('M'+(i*4-13)+' 0l13 16',cord,1.15));
  else if(name==='magenta'&&side)paper+=repeat(3,i=>repeat(6,j=>p(regular(2+j*2.38,6.6+i*3,0.92,4),cord)));
  else if(name==='orange'&&side) {
    paper+=p([[3,6],[6.6,7],[6,9],[3.3,8]],cord)+p([[13,6],[9.4,7],[10,9],[12.7,8]],cord)+
      pathMouth(kit,cord);
  } else if(name==='red'&&side)paper+=repeat(6,i=>kit.spin(i*60,8,10,
    line('M8 10V5.8M6.8 6.8L8 8 9.2 6.8',cord,0.49)));
  else if(['green','gray','brown','pink'].includes(name))paper+=tie(3.9,1.2)+tie(10.9,1.2)+
    (side?'':r(0,4,16,1.1,cord)+r(0,10.9,16,1.1,cord));
  else if(name==='cyan'&&side)paper+=p(regular(8,9,4,5),dark)+spiralAt(8,9,3.4,'8bdcd3');
  else if(name!=='plain')paper+=tie(6.9,2.2)+(side&&name!=='black'?'':r(0,6.95,16,2.1,cord));
  if(side) {
    paper+=r(0,5,16,0.7,dark,0.68)+panel(1,1,14,4,shade(c,9),0.24,0.46)+
      r(6.91,1,2.18,4,cord,0.88)+gleam(2,1.28,3,3.1);
    if(['green','blue','light_blue','yellow','brown'].includes(name)) {
      paper+=panel(5.2,8.7,5.6,2.6,'efdbaf',0.42,0.25)+r(6.2,9.8,3.7,0.28,'ad7950');
    }
    if(face==='trapped')paper+=disk(8,5.5,1.19,'b57746',6)+bolt(8,5.39,0.82,'fff8df');
    if(face==='side_2')paper+=line('M2 13L9 7 14 13','dabb89',1.3);
    return crop(paper,[1,1,14,4],[2,5,12,10]);
  }
  if(top) {
    const knot=name==='red'?'45762e':name==='green'?'e99127':cord;
    paper+=repeat(2,i=>kit.spin(i*180,8,8,p([[7.7,8],[4.7,5],[3.6,6.4],[4.1,9.3],[6.6,9.1]],
      shade(knot,-28))+p([[8,8],[4.7,5],[3.6,6.4],[6,7.9]],shade(knot,19))+
      p([[7.8,8],[6.6,12.4],[5.7,11.5],[4,11.8],[6.8,8]],knot)));
    paper+=disk(8,8,1.5,shade(knot,7),5);
  }
  return crop(paper,[1,1,14,14]);
}
function pathMouth({p},color) {
  return p([[3,10],[5,11],[6.5,10],[7.6,11.4],[10.2,10.5],[12.6,9.7],
    [11.4,12.5],[9,13],[8.1,12.3],[6.9,13.2],[4.5,12.1]],color);
}
function bunting(kit,c,wall) {
  const {move,p,line,shade,r,repeat,group,atlas,panel}=kit;
  const pennant=p([[0,0],[7,0],[6,4.5],[3.4,10.4],[0.75,4.95]],shade(c,-29))+
    p([[0.2,0.1],[6.8,0.4],[5.7,4.3],[3.35,9.5],[1.2,4.65]],c)+
    p([[0.7,0.6],[2.8,1.3],[3.4,7.65],[1.55,4.3]],shade(c,21))+
    p([[3.5,0.7],[6.8,0.4],[5.9,3.1],[5,1.7]],shade(c,-13))+
    r(0,0,7,0.95,shade(c,16));
  if(wall)return line('M0 0.35L3 1.65 7.85 2.4 13 1.65 16 0.35','897866',0.84)+
    line('M0 0.25L3 1.55 7.85 2.3 13 1.55 16 0.25','eadcc4',0.54)+
    move(3.35,2,group('scale(1.33 1.04)',pennant));
  return atlas(pennant+group('translate(14 0) scale(-1 1)',pennant)+panel(2,12,18,2,c)+
    repeat(2,i=>panel(2+10*i,14,8,2,shade(c,-13))),32,16);
}
function book(kit,name,c) {
  const {r,panel,shade,repeat,atlas,spiralAt,bolt,line,disk,regular,p}=kit;
  const old=name==='red1'||name==='light_green',metal=name==='tome'?'bf72df':'d8b374';
  const page=(x,y,w,h)=>r(x,y,w,h,'eddfba')+r(x,y,w,h*0.23,'fff5cd')+r(x,y+h*0.72,w,h*0.14,'c4b292');
  const cover=(x,y)=>panel(x,y,8,10,c,0.23,0.49)+panel(x+0.72,y+0.8,6.56,8.4,shade(c,5),0.5,0.16,-38)+
    p(regular(x+4,y+5,2.6,5),shade(c,-23))+spiralAt(x+4,y+5,2.2,shade(c,27));
  if(old)return atlas(page(7,0,8,7)+r(0,7,22,10,c)+cover(0,7)+cover(12,7)+panel(8,7,4,10,shade(c,12))+
    repeat(2,i=>r(23+i*5,7,1,10,c)+r(25+i*5,7,2,10,c)+r(24+i*5,6,2,1,c)),32,32);
  let body=cover(0,6)+cover(12,6)+panel(8,6,4,10,shade(c,7))+r(20,6,6,10,c)+
    r(22,6,2,10,'f5e8c3')+r(22.3,6,0.28,10,'cebda0')+r(23.2,6,0.16,10,'cebda0');
  for(const x of [0,12])body+=r(x,2,8,1,c)+r(x,5,8,1,c)+page(x?12:1,3,7,2);
  body+=r(8,7.5,4,0.49,metal)+r(8,14,4,0.49,metal)+p(regular(10,11,1.24,4),metal);
  if(name==='enchanted'||name==='tome')body+=r(25,2,4,1,metal)+r(28,3,2,2,metal)+
    r(0,10,26,2,metal)+bolt(10,11,0.9,'df7bd7');
  else if(name==='and_quill')body+=p([[2,2],[4,2],[4,9],[3,8],[2,9]],'b83124');
  else if(name==='gene')body+=line('M1 8L5 10 2 12 6 14M5 8L1 10 6 12 2 14',metal,0.42);
  else if(name==='tattered')body+=line('M2 6L3 8 2.7 9.5 4.3 10.8',shade(c,-32),0.57);
  else if(name!=='written')body+=r(23,2,5,1,metal);
  return atlas(body,32,16);
}
module.exports=(add,cut,dyes)=>{
  for(const [name,c] of Object.entries({plain:'dabe97',...dyes})) {
    const suffix=name==='plain'?'':'_'+name;
    add('awnings/awning'+suffix,k=>canopy(k,name,c,false));
    cut('awnings/awning'+suffix+'_side',k=>canopy(k,name,c,true));
    for(const face of ['bottom','top','inside','side','trapped']) {
      cut('presents/present_'+face+suffix,k=>gift(k,name,c,face));
    }
    if(suffix)for(const wall of [false,true]) {
      cut('buntings/'+(wall?'wall_':'')+'bunting'+suffix,k=>bunting(k,c,wall));
    }
  }
  cut('presents/present_side_2',k=>gift(k,'plain','dabe97','side_2'));
  add('awnings/awning_green2',k=>canopy(k,'green2','476826',false));
  const books={...dyes,and_quill:'763726',written:'713323',gene:'87522b',enchanted:'6b4024',
    tattered:'524e50',tome:'3e2543',light_green:'69a230',red1:'b62523'};
  for(const [name,c] of Object.entries(books))cut('books/book_'+name,k=>book(k,name,c));
};
