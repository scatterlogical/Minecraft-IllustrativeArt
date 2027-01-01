'use strict';

// The 1/16-block drawing units also match the UV grid in the large OBJ layouts.
// The clips contain placement boundaries only. Each component supplies its own paint.
const apertures=require('./apertures.json');
const palette={
  iron:'4e4c52',steel:'727274',polished:'aaaba7',black:'242029',oak:'693b28',dark:'45241c',
  brass:'ce9346',copper:'bf6645',blue:'4978ae',amber:'e98a35',red:'b52b2c',cream:'ead7ac',
  cold:'8ec7df',navy:'394c69',enamel:'74242b',lead:'51516b',green:'439259',glass:'d5edf4'
};

module.exports=function components(ctx) {
  const {use}=ctx;
  const {polygon,rectangle,move,group,turn,shade,bevel}=use('core');
  const {tube,strap,bolt,disk}=use('hardware');
  const {compose,rolled,surround,cylinder}=use('legacy/rolling-stock');
  const {fit,clip}=compose();
  const {iron,steel,polished,black,oak,brass,copper,amber,cold}=palette;
  const scale=draw=>(x,y,w,h,...args)=>draw(x*8,y*8,w*8,h*8,...args);
  const place=scale(fit),cut=scale(clip),fill=scale(rectangle);
  const facet=(points,color,alpha)=>polygon(points.map(([x,y])=>[8*x,8*y]),color,alpha);
  const stud=(x,y,r=0.55,color=polished)=>bolt(8*x,8*y,8*r,color);
  const round=(x,y,r,color=steel,n=9,depth=36)=>disk(x*8,y*8,8*r,color,n,depth);
  const opacity=(value,body)=>'<g opacity="'+value+'">'+body+'</g>';
  function line(points,width,color,alpha=1) {
    const path=points.map(([x,y])=>x*8+' '+y*8).join('L');
    return '<path d="M'+path+'" stroke="#'+color+'" fill="none" stroke-linejoin="bevel" stroke-width="'+
      width*8+'" opacity="'+alpha+'"/>';
  }
  const rail=scale((x,y,w,h,color=steel,depth=27)=>w<h?tube(x,y,w,h,color,depth):strap(x,y,w,h,color,depth));
  const drum=scale((x,y,w,h,color=steel,ends=3)=>cylinder(x,y,w,h,color,ends));
  const plate=scale((x,y,w,h,color=steel,depth=24)=>{
    const e=Math.min(w/7,h/7,8);
    return rectangle(x,y,w,h,shade(color,-30))+bevel(x,y,w,h,e,e,color,depth);
  });
  const satin=(x,y,w,h,color=steel)=>place(x,y,w,h,rolled(color));
  const rim=(x,y,w,h,color=steel,thickness=13)=>place(x,y,w,h,surround(0,color,thickness,false));
  function panel(x,y,w,h,color=iron,edge=steel,studs=true) {
    const d=Math.min(1.3,w/6,h/6);
    let body=plate(x,y,w,h,edge)+satin(x+d,y+d,w-2*d,h-2*d,color);
    if(studs)for(const i of [x+d*0.65,x+w-d*0.65])for(const j of [y+d*0.65,y+h-d*0.65]) {
      body+=stud(i,j,d*0.39,shade(edge,19));
    }
    return body;
  }
  function wood(x,y,w,h,color=oak,angle=90,count) {
    const boards=count||Math.max(1,Math.round((angle?w:h)/4));
    return place(x,y,w,h,use('timber')({color,angle,boards,grain:2,groove:13,chipping:0.9,depth:21}));
  }
  function planked(x,y,w,h,color=oak,edge=steel,angle=90) {
    return wood(x,y,w,h,color,angle)+place(x,y,w,h,surround(0,edge,12,true));
  }
  function ribs(x,y,w,h,count,color=steel,vertical=true) {
    let body=fill(x,y,w,h,shade(color,-32));
    for(let i=0;i<count;i++)body+=vertical?rail(x+i*w/count,y,w/count,h,color):
      rail(x,y+i*h/count,w,h/count,color);
    return body;
  }
  function grille(x,y,w,h,count=4,color=steel) {
    let body=plate(x,y,w,h,color);
    const step=h/(count+1);
    for(let i=1;i<=count;i++)body+=plate(x+w*0.18,y+step*(i-0.36),w*0.64,step*0.72,black,-29);
    return body;
  }
  function socket(x,y,r,color=polished,hole=true) {
    return round(x,y,r,color,8)+round(x,y,r*0.74,iron,8,-30)+
      round(x,y,r*0.56,hole?'18141c':copper,hole?9:6,hole?-12:36);
  }
  function lamp(x,y,r,color=amber) {
    return round(x,y,r,iron,8,-29)+round(x,y,r*0.76,color,7,44)+
      facet([[x-r*0.51,y],[x-r*0.25,y-r*0.52],[x+r*0.22,y-r*0.46],[x-r*0.14,y]],'fff7ce',0.76);
  }
  function lanternGlass(x,y,w,h,active=true,cage=false) {
    const [base,mid,core,spark]=active?['b5431c','ea7935','ffc960','fff7b3']:['373739','5b5d65','838987','adb4b1'];
    const pane=(points,color)=>facet(points.map(([u,v])=>[x+u*w,y+v*h]),color);
    let body=plate(x,y,w,h,base)+pane([[0,0],[1,0],[1,0.67],[0.4,0.89],[0,0.72]],mid)+
      pane([[0,0],[1,0],[1,0.38],[0.7,0.66],[0.23,0.67],[0,0.48]],core)+
      pane([[0.15,0],[0.72,0],[0.62,0.32],[0.29,0.54],[0.14,0.47]],spark)+
      pane([[0.28,0.84],[0.71,0.59],[0.66,0.71],[0.3,0.93]],core);
    if(cage)body+=fill(x,y,w,2.8,black)+fill(x+w*0.14,y,w*0.7,2.05,mid)+fill(x+w*0.36,y,w*0.3,2.05,core);
    return body;
  }
  function dial(x,y,r) {
    return round(x,y,r,brass,10)+round(x,y,r*0.8,cold,9,-23)+
      line([[x-r*0.44,y-r*0.21],[x-r*0.14,y-r*0.48],[x+r*0.32,y-r*0.38]],r*0.12,'fffde8')+
      line([[x+r*0.42,y-r*0.35],[x,y+r*0.22]],r*0.1,black)+stud(x,y+r*0.23,r*0.16,iron);
  }
  function assembly(key,body,w=16,h=w) {
    if(!body)throw Error('Missing design for '+key);
    const areas=apertures[key];
    if(areas) {
      const path=areas.map(([x,y,a,b])=>'M'+8*x+' '+8*y+'h'+8*a+'v'+8*b+'h-'+8*a+'Z').join('');
      body='<defs><clipPath id="uv"><path d="'+path+'"/></clipPath></defs><g clip-path="url(#uv)">'+body+'</g>';
    }
    return {w:w*8,h:h*8,body};
  }
  return {...palette,shade,move,group,turn,opacity,place,cut,fill,facet,stud,round,line,rail,drum,plate,
    satin,rim,panel,wood,planked,ribs,grille,socket,lamp,lanternGlass,dial,assembly,use};
};
