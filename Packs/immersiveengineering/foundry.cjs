'use strict';

// Brick grids run continuously over the two- and three-block cubes used by the stone multiblocks.
function firebox(t,key) {
  const {cut,place,facet,shade,rail,plate,use}=t;
  const alloy=key.startsWith('alloy'),coke=key.startsWith('coke');
  const size=alloy?32:48;
  const brick=coke?'524e52':alloy?'aa8261':'5f2b20';
  function field(color) {
    const course=use('masonry')({rows:4,columns:2,color,mortar:shade(color,-34),variation:15,depth:21,
      joint:2.4,edge:3.7,corner:4.1,seed:122});
    let body='';
    for(let x=0;x<size;x+=16)for(let y=0;y<size;y+=16)body+=place(x,y,16,16,course);
    return body;
  }
  let body=field(brick);
  if(alloy) {
    const frame=field('854034');
    if(key.endsWith('bottom')) {
      for(const x of [0,24])for(const y of [0,24])body+=cut(x,y,8,8,frame);
    } else {
      body+=cut(0,0,32,4,frame)+cut(0,28,32,4,frame)+cut(0,4,4,24,frame)+cut(28,4,4,24,frame);
    }
  }
  if(!key.endsWith('_on')&&!key.endsWith('_off'))return body;
  const x=size/2,y=coke?34:alloy?25:28,r=coke?7:alloy?3.7:3.9;
  const arch=color=>facet([[x-r,y],[x-r,y-r],[x-r*0.65,y-r*1.57],[x-r*0.2,y-r*1.91],
    [x+r*0.32,y-r*1.87],[x+r*0.72,y-r*1.5],[x+r,y-r*0.9],[x+r,y]],color);
  if(coke||alloy) {
    const ring=coke?'6d3426':'8a4131';
    const a=r*1.6;
    body+=plate(x-a,y-r,a*2,r+1.4,ring);
    for(let i=0;i<7;i++) {
      const segment=(step,width)=>[x+width*Math.cos(Math.PI*step/7),y-r-width*Math.sin(Math.PI*step/7)];
      const section=(start,end,b,d)=>[segment(start,b),segment(start,d),segment(end,d),segment(end,b)];
      body+=facet(section(i,i+1,r*0.8,a),shade(ring,-39))+
        facet(section(i+0.07,i+0.95,r*0.88,a-0.17),shade(ring,5*i-10))+
        facet(section(i+0.07,i+0.92,a-0.45,a-0.17),shade(ring,26));
    }
    body+=rail(x-a,y,a*2,1.8,ring);
  }
  body+=arch('171218');
  if(key.endsWith('_on')) {
    for(const [scale,color] of [[1,'bc3421'],[0.76,'ff811d'],[0.48,'ffdf5b'],[0.29,'fff5a2']]) {
      const height=scale*r;
      body+=facet([[-0.96,0],[-0.86,-0.8],[-0.65,-1.32],[-0.5,-0.78],[-0.05,-1.76],[0.24,-1.27],
        [0.47,-0.62],[0.77,-1.08],[0.96,-0.3],[0.86,0]].map(([a,b])=>[x+a*height,y+b*height]),color);
    }
  }
  return body;
}

function details(t) {
  const {fill,plate,stud,rail,iron,steel,polished,black,amber,brass,copper,socket,line,facet,shade}=t;
  function beam(x,y,w,h,color=steel) {
    let body=plate(x,y,w,h,color);
    const horizontal=w>h,span=Math.max(w,h),gauge=Math.min(w,h);
    const count=Math.max(2,Math.round(span/8));
    for(let i=0;i<count;i++) {
      const along=span*(i+0.5)/count;
      body+=stud(x+(horizontal?along:gauge/2),y+(horizontal?gauge/2:along),Math.min(gauge/4,0.74),polished);
    }
    return body;
  }
  function tread(x,y,count,vertical=false) {
    let body='';
    for(let i=0;i<count;i++) {
      const u=x+(vertical?0:6*i),v=y+(vertical?6*i:0),w=vertical?8:6,h=vertical?6:8;
      body+=plate(u,v,w,h,iron)+plate(u+1,v+1,w-2,h-2,black,-29)+rail(u+1,v+1,w-2,0.55,steel);
    }
    return body;
  }
  function terminals(x,y,color=amber) {
    return plate(x,y,16,16,iron)+plate(x+1,y+1,14,14,steel)+socket(x+8,y+8,5.8,polished)+
      rail(x+6,y,4,2.6,color)+rail(x+6,y+13.4,4,2.6,color);
  }
  function wiring(points) {
    return line(points,3.8,black)+line(points,2.2,copper)+
      line(points.map(([x,y])=>[x-0.32,y-0.28]),0.61,'ffb560');
  }
  function ieStamp(x,y,s) {
    let body='';
    for(const [u,v,w,h] of [[0,0,3,1],[1,0,1,5],[0,4,3,1],[4,0,3,1],[4,0,1,5],[4,2,2.2,1],
      [4,4,3,1],[0,6,7,0.6]])body+=fill(x+u*s,y+v*s,w*s,h*s,black);
    return body;
  }
  function ornamental(x,y,w,h) {
    const pts=[[1,2],[4,1],[7,2],[7,4],[5,5],[4.5,4],[5.5,3.2],[4,3],[3,5],[4.5,7],[7,8]];
    let body=plate(x,y,w,h,'6f1a1e');
    for(const flip of [true,false]) {
      const points=pts.map(([a,b])=>[x+a*w/8,y+(flip?17-b:b)*h/17]);
      body+=line(points,w/6,'492322')+line(points,w/9,'efb444');
    }
    return body+stud(x+w*0.53,y+h*0.5,w*0.13,brass);
  }
  function hub(x,y,w,h) {
    const cx=x+w/2,cy=y+h/2;
    let body=plate(x,y,w,h,iron);
    for(const [dx,dy] of [[0,0],[1,0],[1,1],[0,1]]) {
      const a=x+dx*w,b=y+dy*h;
      body+=facet([[a,b],[dx?cx:x+w,b],[cx,cy]],shade(steel,dy?-14:25));
      body+=facet([[a,b],[a,dy?cy:y+h],[cx,cy]],shade(steel,dx?-36:4));
    }
    return body+socket(cx,cy,Math.min(w,h)*0.112,steel);
  }
  return {beam,tread,terminals,wiring,ieStamp,ornamental,hub};
}

// These two shared multiblock sheets are sampled directly by several independent OBJ models.
function common(t,key) {
  const {panel,planked,plate,rail,wood,drum,dial,lamp,grille,ribs,stud,iron,steel,navy,blue,green,red,oak,
    amber,brass,polished,socket}=t;
  const {beam,tread,terminals}=details(t);
  if(key==='multiblock_base') {
    let body='';
    for(const [x,w] of [[0,80],[80,48]]) {
      body+=planked(x,0,w,48,oak,iron)+panel(x,48,w,48,iron,steel);
      for(const y of [0,45,48,93])body+=beam(x,y,w,3,steel);
      for(const u of [x,x+w-3])for(const y of [3,51])body+=beam(u,y,3,42,steel);
    }
    for(const [y,w] of [[96,80],[104,80],[112,80],[120,48]])body+=tread(0,y,Math.ceil(w/6));
    // Machine outlets span the components sheet above and this lower chassis rail.
    for(const [x,y] of [[32,104],[16,120]])body+=t.cut(x,y,16,8,terminals(x,y-8,amber));
    return body+panel(80,96,16,32)+panel(96,96,16,16)+panel(96,112,16,16)+panel(112,96,16,16,steel,iron)+
      stud(104,120,2,steel);
  }
  let body=panel(0,0,48,24)+dial(8,7,3.7)+dial(8,14,3.1)+grille(13,3,11,15,5,polished)+
    rail(14,18,9,2,brass)+lamp(40,7,2.5,green)+lamp(40,14,2.5,red)+panel(0,24,48,24)+
    panel(0,48,48,16)+lamp(24,56,3,amber)+panel(0,64,16,16)+lamp(8,72,3,amber)+
    terminals(48,0,blue)+terminals(48,16,blue)+terminals(48,32,amber)+
    wood(64,0,32,32)+socket(80,16,4,iron)+wood(64,32,32,4,oak,0)+rail(96,0,3,48,iron)+
    panel(99,0,16,16)+lamp(107,8,3,blue)+panel(99,16,16,16)+lamp(107,24,3,amber)+
    plate(48,48,20,32,steel)+lamp(52,51,1.9,blue)+lamp(58,51,1.9,amber)+
    socket(53,59,3.7,steel,false)+dial(53,69,3.66)+
    rail(64,36,4,12,oak)+plate(90,56,6,8)+drum(68,36,14,24,steel)+drum(68,60,14,16,iron)+
    panel(82,36,14,14)+ribs(82,50,8,36,2,steel)+
    panel(96,48,16,16)+lamp(104,56,2.3,red)+panel(96,64,12,16)+lamp(102,72,2.2,red);
  for(const x of [0,16,32,48]) {
    body+=panel(x,80,16,24)+grille(x+1,88,14,15,3,iron);
    if(x===16)body+=grille(x+1,80,14,10,3,polished);
  }
  return body+dial(54,86,3.5)+dial(60,86,2.8)+plate(64,80,10,10,navy)+stud(69,85,1.6,polished)+
    ribs(64,90,10,12,4,navy);
}

function thermal(t,key) {
  const {iron,steel,polished,amber,navy,blue,red,black,brass,enamel,plate,panel,rail,drum,stud,lamp,cut,place,
    use,grille,socket,dial,wood,ribs}=t;
  const {beam,tread,wiring,terminals}=details(t);
  const refractory=()=>use('masonry')({color:'5a281d',mortar:'2d1919',variation:14,rows:4,columns:2});
  function brick(x,y,w,h,rotated=false) {
    let body='';
    for(let u=x;u<x+w;u+=16)for(let v=y;v<y+h;v+=16){
      body+=place(u,v,16,16,rotated?t.turn(90,refractory()):refractory());
    }
    return cut(x,y,w,h,body);
  }
  if(key==='blast_furnace_advanced')return brick(0,0,64,64)+rail(0,0,24,4,iron)+beam(0,26,32,6)+
    socket(33,5,5,iron)+plate(32,32,16,16,iron)+grille(33,32,14,16,2,steel)+
    socket(55,32,6.5,iron)+socket(38,55,5.1,iron)+socket(8,56,7.6,iron)+rail(16,58,12,6,iron);
  if(key==='blast_furnace_preheater') {
    let body=plate(0,18,32,30,iron)+rail(0,44,16,4,steel)+drum(32,6,15,43,polished)+
      beam(32,30,15,7,enamel)+plate(35,6,10,10,polished)+stud(40,11,2,amber)+
      rail(49,34,15,14,steel)+rail(52,25,8,9,polished)+plate(16,32,16,16,enamel)+
      rail(14,38,2,10,enamel);
    body+=plate(16,48,16,16,enamel);
    for(const y of [36,39,42]) {
      body+=plate(19,y-0.65,10,2.3,black,-24)+rail(20,y,8,1,amber)+plate(19,y+15.35,10,2.3,black,-24);
    }
    return body+terminals(0,48,steel)+terminals(32,48,steel)+
      panel(48,48,16,16,polished,steel)+stud(56,56,1.2);
  }
  if(key==='arc_furnace') {
    let body=brick(0,0,128,48)+rail(0,5,17,6,steel)+brick(0,11,16,36,true)+rail(0,11,3,36,iron)+
      panel(16,0,44,48,iron,steel)+panel(76,0,48,48,iron,steel)+brick(19,3,38,42)+brick(79,3,42,42,true)+
      brick(60,8,16,30,true)+rail(49,43,33,5,'fa9a54')+rail(124,0,4,48,iron)+
      panel(0,48,48,16,black,iron)+wiring([[3,58],[12,58],[12,55],[36,55],[36,50]])+
      beam(0,64,48,7)+panel(0,71,48,57)+rimmedDoor()+panel(48,48,32,16,steel,iron)+
      panel(48,64,16,16)+grille(64,64,16,8,2,iron)+panel(48,80,16,16)+panel(48,96,16,16)+
      lamp(56,104,2.3,red)+terminals(48,112,amber)+panel(64,80,16,16)+brick(64,96,16,16)+
      terminals(64,112,steel)+beam(80,48,8,80)+panel(88,48,16,40)+panel(88,88,16,40)+
      beam(104,48,16,80)+tread(120,48,14,true)+panel(64,72,16,8);
    for(const x of [30,42])body+=socket(x,20,3.8,polished);
    for(const x of [22,50])for(const y of [19,31])body+=lamp(x,y,2,blue);
    for(const x of [52,64,76])body+=dial(x,53,3.2)+lamp(x,60,1.8,'8bbc49');
    // Electrode presence selects three rods. Active adds hot sleeves at the lower ends and the lit vent.
    body+=rail(124,0,4,48,'35333b')+plate(124,28,4,4,iron)+rail(120,40,4,8,'343138')+
      rail(120,43,4,5,'682a21')+rail(120,45,4,3,'ba411d')+rail(120,46.6,4,1.4,'ee8a34')+
      plate(118,0,6,8,black);
    for(const y of [0,3,6])body+=rail(118,y,6,1.7,amber)+rail(118.8,y+0.3,4.4,0.88,'ffcd52');
    return body+socket(36,29,3.7,polished);
    function rimmedDoor() {
      return panel(12,111,24,17,black,iron)+lamp(23,121,2.3,amber)+rail(28,117,3,8,steel);
    }
  }
  if(key==='silo'||key==='tank') {
    const silo=key==='silo',h=silo?64:32;
    let body=ribs(0,0,48,17,14,polished)+rail(0,14,48,3,steel)+ribs(0,17,48,h,14,polished)+
      rail(0,17,48,2,iron)+rail(0,15+h,48,2,iron)+rail(0,23,48,16,silo?enamel:navy);
    for(const x of [3,45])for(const y of [25,37])body+=stud(x,y,0.68);
    if(silo)return body+wood(48,17,6,48)+grille(54,17,16,16,3,polished)+terminals(54,33,steel)+
      panel(54,49,16,16,polished,steel);
    return body+panel(18,21,12,24,navy,navy,false)+plate(21,24,6,18,brass)+dial(34,32,3.3)+
      terminals(48,0,steel)+wood(48,16,6,36);
  }
  if(key==='refinery')return panel(0,0,24,24)+drum(24,0,24,24,iron)+socket(36,4,3.5,steel)+
    drum(0,24,24,24,steel)+drum(24,24,24,24,steel)+dial(12,36,5)+lamp(12,44,2,t.green);
  if(key==='fermenter')return panel(0,0,30,30)+drum(30,0,30,30,iron)+rail(30,30,30,4,steel);
}

module.exports=function foundry(add,atlas) {
  atlas('multiblocks',firebox,{
    32:['alloy_smelter_bottom','alloy_smelter_top','alloy_smelter_off','alloy_smelter_on','alloy_smelter_side'],
    48:['blast_furnace','blast_furnace_off','blast_furnace_on','coke_oven','coke_oven_off','coke_oven_on']
  });
  atlas('multiblocks',common,{128:['multiblock_base','multiblock_components']});
  atlas('multiblocks',thermal,{
    48:['refinery'],64:['blast_furnace_advanced','blast_furnace_preheater','tank','fermenter'],
    96:['silo'],128:['arc_furnace']
  });
};
module.exports.details=details;

module.exports.thermal=thermal;
