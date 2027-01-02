'use strict';
// Create 6.0.10. Rectangle has its isolated sprite at (0,3), omni at (0,0).
module.exports=function plates(ctx,mode,draw){
  const k=ctx.use('seasonal')(ctx);
  const omni=mode==='omni',size=omni?8:mode==='rectangle'?4:1;
  const slots=omni?ctx.use('create-omni').layouts():new Map();
  const cells=[];
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const joins=[+(y===1||y===2),+(x===1||x===2),+(y===0||y===1),+(x===2||x===3)];
    const shape=size===1?{joins:[0,0,0,0],diagonals:[]}:omni?slots.get(x+8*y):
      {joins,diagonals:joins.map((v,j)=>v*joins[(j+1)%4])};
    if(!shape)continue;
    const {joins:edges,diagonals}=shape;
    const perimeter=(band,corner)=>k.repeat(4,j=>k.spin(90*j,8,8,!edges[j]?band:
      edges[(j+1)%4]&&!diagonals[j]?corner:''));
    const body=draw(k,perimeter,edges);
    const clipped=k.crop(body,[0,0,16,16]).replaceAll("cut","slot"+x+y+"cut");
    cells.push(k.move(x*16,y*16,clipped));
  }
  return {w:128*size,h:128*size,body:k.scale(8,8,cells.join(''))};
};
