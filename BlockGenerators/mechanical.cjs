const {profile}=require('./spur.cjs');
const {turn,polygon,bevel,shade,facets}=require('./core.cjs');
const {regular}=require('./surface.cjs');
const {tube,strap,rim,disk,bolt}=require('./hardware.cjs');
module.exports=function mechanical({part='gear',color='b58445',trim='574736',depth=35,teeth=12,
  spokes=5,hub=17,tilt=0}={}) {
  let body='';
  if(part==='shaft') {
    body=tube(64-hub,0,2*hub,128,color,depth);
    for(const y of [25,80]) body+=strap(56-hub,y,2*hub+16,23,trim,depth)+bolt(64,y+11,7,color);
    return turn(Math.round(tilt/90)*90,body);
  }
  if(part==='bearing') {
    body=bevel(5,5,118,118,22,7,trim,depth);
    for(let i=0;i<4;i++) body+=turn(i*90,bolt(22,22,9,color));
    body+=disk(64,64,51,color,12,-depth,7)+disk(64,64,43,shade(trim,-24),12);
    for(let i=0;i<spokes*2;i++) body+=turn(180*i/spokes,disk(64,30,Math.min(9,49/spokes),color,8,depth)+
      polygon(regular(62,28,2.6,5),'fffbe9',0.54));
  } else if(part==='axle') {
    body=disk(64,64,51,trim,8,depth,8)+disk(64,64,42,color,8,-depth,4);
    for(let i=0;i<spokes;i++) body+=turn(i*360/spokes,bolt(64,32,6,trim));
  } else {
    const gear=part==='gear'||part==='pinion';
    const {root,tooth}=profile(teeth);
    const radius=gear?root:60;
    if(gear) {
      const edge=tooth.map(([x,y])=>[64+(x-64)*0.57,y+(64-y-root)*0.2]);
      const raised=facets(tooth,edge,color,depth);
      for(let i=0;i<teeth;i++) body+=turn(i*360/teeth,raised);
    }
    for(let i=0;i<spokes;i++) {
      const spoke=strap(gear?69-radius:16,57,gear?radius:53,14,trim,depth,0.36+i*0.052);
      body+=turn(360*i/spokes,spoke);
    }
    if(part==='pinion') body+=disk(64,64,radius-3,trim,12,-depth);
    body+=rim(radius,radius-13,color,gear?teeth*6:16,depth);
    for(let i=0;i<spokes;i++) body+=turn(360*i/spokes,bolt(70-radius,64,3.4,trim));
  }
  body+=disk(64,64,hub+5,trim,10,-depth,4)+disk(64,64,hub,color,8,depth,4)+
    disk(64,64,hub*0.57,shade(trim,-21),5,-depth,3,Math.PI)+
    polygon(regular(64,64,hub*0.33,5,Math.PI),'211914',0.59);
  return turn(tilt,body);
};
