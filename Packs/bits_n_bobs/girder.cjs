'use strict';
const {atlas,tools}=require('./kit.cjs');
const rust='5e4c42',studColor='97735d';

function corrosion(t,x,y,w,h) {
  const {facet,clipRegion}=t;
  const tint='46553b';
  const chip=facet([[x,y+h*.4],[x+w*.34,y+h*.3],[x+w*.45,y+h*.7],[x+w*.7,y+h*.84],
    [x+w*.48,y+h],[x,y+h]],tint,.58)+
    facet([[x+w,y],[x+w*.46,y],[x+w*.58,y+h*.24],[x+w*.8,y+h*.18],[x+w*.84,y+h*.4],[x+w,y+h*.54]],tint,.63);
  return clipRegion(x,y,w,h,chip);
}

function girder(t,weathered,attachment) {
  const {iron,steel,black,rail,plate,stud,hub,aperture}=t;
  const shell=weathered?rust:iron;
  const rim=weathered?'6e584c':steel;
  const bolt=weathered?studColor:steel;
  let body=rail(0,0,16,8,shell)+rail(0,8,16,2,rim)+rail(0,10,16,8,shell)+rail(16,0,16,8,shell)+
    plate(16,8,8,8,shell,rim)+aperture(24,8,8,8,shell)+plate(0,18,10,14,shell,shell)+
    rail(10,18,3,14,rim)+rail(13,22,3,10,shell)+plate(16,16,10,10,shell,rim)+
    rail(26,16,attachment?6:5,10,shell)+rail(1,21,8,2,black);
  for(const y of [2,6,12])for(const x of [2,14])body+=stud(x,y,.68,bolt);
  if(weathered) {
    body+=corrosion(t,0,1,11,7)+corrosion(t,10,11,6,6)+corrosion(t,0,26,7,6)+corrosion(t,24,0,8,8);
  }
  return body+hub(21,21,3.65,shell)+stud(28.4,18,.7,bolt)+stud(28.4,24,.7,bolt);
}
function pole(t,mask) {
  let body=t.rail(4,0,8,16,rust);
  for(const x of [4,10])body+=t.rail(x,0,2,16,'4b3d36');
  if(!(mask&1))body+=t.rail(4,0,8,1,rust)+t.stud(5.5,2.4,.74,studColor)+t.stud(10.5,2.4,.74,studColor);
  if(!(mask&4))body+=t.rail(4,15,8,1,rust)+t.stud(5.5,13.6,.74,studColor)+t.stud(10.5,13.6,.74,studColor);
  return body+corrosion(t,4,4,4,7);
}

module.exports=add=>{
  atlas(add,'bracket_plate_weathered_metal',16,t=>t.plate(0,2,14,14,rust,'503e37')+
    t.rail(14,7,1,1,rust)+t.rail(14,8,2,8,rust)+corrosion(t,4,4,6,7)+
    [2,12].map(x=>t.stud(x,4,.6,studColor)+t.stud(x,14,.6,studColor)).join(''));
  atlas(add,'bracket_weathered_metal',16,t=>t.aperture(0,0,8,10,rust)+t.rail(10,1,4,5,rust)+
    t.rail(8,3,2,3,rust)+t.plate(8,6,8,4,rust,rust)+t.rail(0,10,14,3,rust)+t.rail(0,13,14,3,rust)+
    corrosion(t,8,7,5,5));
  atlas(add,'cable',16,t=>t.rail(7,0,2,16,'565854'));
  atlas(add,'cable_attachment',32,t=>t.plate(0,0,8,8,t.iron,t.iron)+t.hub(4,4,2.79,t.iron)+
    t.rail(8,0,8,5,t.iron)+t.rail(0,8,8,8,t.iron)+t.rail(8,9,8,3,t.steel)+t.rail(8,12,6,4,t.iron)+
    t.stud(11,10.5,.94,t.iron)+t.stud(11,14.2,.8,t.steel));
  atlas(add,'weathered_girder',32,t=>girder(t,true,false));
  atlas(add,'girder_attachment',32,t=>girder(t,false,true));
  atlas(add,'weathered_girder_attachment',32,t=>girder(t,true,true));
  atlas(add,'weathered_girder_pole',16,t=>t.plate(0,0,8,16,rust,rust)+t.plate(8,0,8,8,'42312b',rust)+
    t.rail(14,12,2,4,t.iron)+corrosion(t,0,1,7,7)+corrosion(t,10,2,4,5));
  atlas(add,'weathered_girder_pole_side',16,t=>pole(t,0));
  add('weathered_girder_pole_side_connected',ctx=>{
    const t=tools(ctx);
    return t.connected(ctx.sheet,'vertical',mask=>pole(t,mask));
  },'cutout');
  atlas(add,'wooden_girder',16,t=>t.timber(0,0,16,8,t.oak,0,2)+t.timber(0,8,8,8,t.oak,90,2));
  // Early attachment prototypes ship with a pale ceramic cap or a wooden flange.
  atlas(add,'cable_strut_attachment',32,t=>t.plate(0,0,10,10,'edf6f3','b0c7d3')+t.plate(0,10,10,10,'657687',t.iron)+
    ['599ac9','5bc685','dda55b','c05a5a'].map((c,i)=>t.rail(10,i*2,10,2,c)).join(''));
  atlas(add,'wooden_girder_strut_attachment',32,t=>t.plate(0,0,12,12,'38333c',t.iron)+
    t.plate(0,12,10,8,'657687',t.iron)+t.rail(12,0,12,6,t.iron)+t.stud(15,3,1)+t.stud(21,3,1));
};
