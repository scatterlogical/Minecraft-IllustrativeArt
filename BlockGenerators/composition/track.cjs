'use strict';
// The straight and south-east return share a gauge, rail profile and terminal tangent.
const {polygon,rectangle,shade,group}=require('../core.cjs');
const {bolt,strap}=require('../hardware.cjs');
function track({steel='858181',timber='645040',corner=false,gauge=76,width=20,spacing=32}={}) {
  if(!(gauge>width&&gauge+width<128&&128%spacing===0))throw Error('Invalid track layout');
  let body='';
  const sleeper=(y,length=116)=>strap(64-length/2,y-9,length,18,shade(timber,4),18,0.33)+
    polygon([[14,y-6],[74,y-6],[39,y-4],[27,y-1]],shade(timber,18))+
    bolt(64-length/2+5,y,4,'63594e')+bolt(64+length/2-5,y,4,'63594e');
  if(corner) {
    // Narrow the ties inside the turn. A rectangular tie cuts through both connecting edges.
    const tie=polygon([[9,117],[109,126],[113,128],[109,130],[9,139],[6,135],[6,121]],shade(timber,-19))+
      polygon([[10,120],[107,127],[107,129],[10,136],[8,134],[8,122]],timber)+
      polygon([[11,119],[107,126],[70,124],[14,122]],shade(timber,18))+bolt(13,128,4,'65574d');
    for(const a of [15,35,55,75])body+=group('rotate('+a+' 128 128)',tie);
  } else for(let i=spacing/2;i<128;i+=spacing)body+=sleeper(i);
  const stations=[[1,-51],[0.78,-25],[0.61,5],[0.36,27],[0.24,9]];
  for(const sign of [-1,1]) {
    const mid=64+sign*gauge/2;
    for(const [size,level] of stations) {
      const offset=width*size/2;
      if(!corner)body+=rectangle(mid-offset,0,offset*2,128,shade(steel,level));
      else {
        const arc=r=>Array.from({length:17},(_,i)=>{
          const a=i*Math.PI/32;
          return [128-r*Math.cos(a),128-r*Math.sin(a)];
        });
        body+=polygon(arc(mid+offset).concat(arc(mid-offset).reverse()),shade(steel,level));
      }
    }
  }
  return body;
}
module.exports=track;
