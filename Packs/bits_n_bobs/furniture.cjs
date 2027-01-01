'use strict';
const {dyes,atlas}=require('./kit.cjs');

// Two separately upholstered pieces share the back seam. Row 24 is the front apron.
// Preserve the small end returns for the corner, short back and arm meshes.
function chair(t,dye) {
  const {line,facet,stud,rail,shade,iron,dark,brass,clipRegion}=t;
  const cloth=t.dyes[dye];
  const seam=shade(cloth,-32),fold=shade(cloth,-19);
  function cushion(x,y,w,h) {
    let body=line(x,y,w,h,cloth);
    for(let u=x;u<x+w;u+=8)for(let v=y;v<y+h;v+=8) {
      body+=facet([[u,v],[u+8,v],[u+5.9,v+.83],[u+2.8,v+.58],[u+.3,v+3.4]],shade(cloth,22))+
        facet([[u,v],[u+.7,v+5],[u+2,v+7],[u+5.8,v+7.2],[u+8,v+5.3],[u+8,v+8],[u,v+8]],fold)+
        facet([[u,v+8],[u+1.1,v+6.1],[u+4,v+7.7],[u+7,v+7],[u+8,v+8]],seam);
    }
    body+=line(x,y+h-.28,w,.28,seam);
    return clipRegion(x,y,w,h,body);
  }
  let body=rail(0,0,16,2,cloth)+rail(0,2,2,6,cloth)+rail(14,2,2,6,cloth)+rail(16,3,12,5,cloth)+
    cushion(0,8,16,16)+cushion(16,8,13,16)+rail(0,24,16,4,cloth)+rail(0,28,16,2,dark);
  for(const x of [4.5,11.7,20,24.5])for(const y of [12.5,19.5]) {
    body+=facet([[x-1.5,y-1.6],[x,y-.7],[x+1.4,y-1.8],[x+.8,y],[x+1.1,y+1.6],[x,y+.7],
      [x-1.7,y+1.5],[x-.6,y]],fold)+stud(x,y,.68,brass);
  }
  for(const x of [0,13])body+=rail(x,28,3,4,iron)+stud(x+1.5,29.4,.78,brass);
  return body;
}
module.exports=add=>{
  for(const dye of dyes)atlas(add,'chair/chair_'+dye,32,t=>chair(t,dye));
};
