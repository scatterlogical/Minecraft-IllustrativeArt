'use strict';
// Six independent translucent surfaces cover a smaller opaque cube.
function jelly(k) {
  const {place,repeat,fill,disk,p,gleam}=k;
  function foam(index,core) {
    const roll=k.random(41+index);
    const bubbles=repeat(core?4:8,i=>{
      const radius=i===0?3.79:0.75+roll()*1.68;
      const x=i===0?7.63:radius+roll()*(16-radius*2);
      const y=i===0?8.15:radius+roll()*(16-radius*2);
      return disk(x,y,radius,core?'95bb84':'77996d',9,26)+
        gleam(x-radius*0.67,y-radius*0.73,radius*0.98,radius*0.8,0.36);
    });
    const face=fill(core?'668966':'90b381')+bubbles+
      p([[0,15],[4,14.43],[11,15.1],[16,13.57],[16,16],[0,16]],'557556',0.48);
    return core?face:'<g opacity="'+157/255+'">'+face+'</g>';
  }
  const shell=[[0,0],[4,0],[8,0],[0,4],[4,4],[0,8]];
  const centre=[[4,8],[8,4],[6.5,8],[9,6.5],[9,9],[4,10.5]];
  return repeat(6,i=>place(...shell[i],4,4,foam(i,false))+place(...centre[i],2.5,2.5,foam(i,true)));
}
function silk(k) {
  const {p,repeat,move,pen,r}=k;
  function wrap(x,y,i) {
    const bands=repeat(4,j=>{
      const level=0.24+j*0.66,dy=(i+j)%2?-0.22:0.24;
      return p([[0,level],[1.04,level+dy],[3,level-dy],[3,level+0.23-dy],[1.26,level+0.49+dy],
        [0,level+0.39]],j%2?'f5f3f8':'c6c4d7');
    });
    return move(x,y,r(0,0,3,3,'dedce7')+bands+
      p([[0,0.16],[0.31,1.22],[0.05,2.1],[1.36,2.64],[3,2.17],[3,3],[0,3]],'9895b6',0.48));
  }
  const ring=pen('M4.83 3L4.4 4.26 3.1 5.01 1.38 4.17 0.97 2.63 1.86 1.35 3.21 0.97 4.47 1.72Z',
    'd8d6e5',0.97);
  const hanger=p([[12,0],[15,0],[14.14,0.88],[13.88,1.52],[14.52,2.5],[12.42,2.5],
    [13.14,1.31],[12.91,0.71]],'b7b5ca')+p([[12.33,0],[14.14,0],[13.51,1.29],[13,2.5],[12.49,2.5],
    [13.24,1.25]],'f9f7fc');
  const web=pen('M0.13 2.5L0.1 0.14 0.71 1.42 2.39 2.38M0.1 0.72L1.81 2.47M0.16 1.46L1 2.5',
    'e0dfef',0.23);
  const mouth=k.disk(10.5,4.5,1.28,'bebacf',8,-22)+k.disk(10.5,4.5,0.91,'686384',7,-29);
  return ring+hanger+repeat(6,i=>wrap(6+(i%2)*3,Math.floor(i/2)*3,i))+wrap(12,3,7)+mouth+
    move(4,11,web)+move(4,13.5,web);
}
module.exports=[
  ['sea_bunny_slime_block','translucent',jelly],['silk_cocoon','cutout',silk]
].map(([name,alpha,draw])=>({
  key:'block/'+name,alpha,composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    const density=draw===jelly?4:2;
    return k.atlas(k.scale(density,density,draw(k)),16*density);
  }
}));
