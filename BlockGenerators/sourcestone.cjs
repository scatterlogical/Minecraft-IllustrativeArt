'use strict';
const gold='d9ae45',umber='715039';

function stonework(ctx,key) {
  const {shade,rectangle,bevel,polygon,spiral,turn,group}=ctx.use('core');
  const {trim,fill}=ctx.use('surface');
  const {prism}=ctx.use('pilot/flux');
  const {carving,carved}=ctx.use('ribbon');
  const polished=key.includes('smooth'),gilt=key.includes('gilded');
  const color=polished?'643f60':'3f334f',mortar=shade(color,-24);
  if(key.startsWith('grate_')) {
    const base={grate_archwood:'7a7183',grate_sourcestone:color,grate_smooth_sourcestone:color,grate_gold:gold}[key];
    const {ribbon}=carving(286,0.41);
    const curl=ribbon([[8,67],[14,46],[37,46],[40,24],[28,22],[26,34,0.49]],10);
    const bud=ribbon([[11,9],[20,10],[41,9],[61,16],[66,30],[62,65]],9);
    let casting=trim({color:base,width:9,depth:25});
    for(let a=0;a<360;a+=90)casting+=turn(a,carved(curl,base,39)+carved(bud,shade(base,12),32));
    return group('scale(0.5)',casting)+rectangle(64,0,64,12,shade(base,-27))+bevel(64,0,64,12,0,2,base);
  }
  if(!key.includes('_',key.indexOf('sourcestone'))) {
    return ctx.use('rock')({color,depth:polished?8:13,seed:32})+
      spiral(63,69,55,52,1.88,7,mortar,0.3)+spiral(63,65,55,52,1.88,7,shade(color,15),0.3);
  }
  const bond=key.split('sourcestone_')[1];
  const table={
    large_bricks:[2,1,0.5],small_bricks:[4,2,0.5],basketweave:[2,2,0],alternating:[2,2,0],mosaic:[4,4,0]
  };
  const [rows,columns,stagger]=table[bond];
  const style={mortar,rows,columns,edge:rows===2?5:3,stagger,color,depth:polished?18:22,
    chipping:polished?0.22:0.78,bend:polished?0.29:0.78,bounded:true};
  if(bond==='mosaic'||bond==='basketweave') {
    let body=fill(mortar);
    const mosaic=bond==='mosaic',pitch=mosaic?32:64;
    for(let i=0;i<rows;i++)for(let j=0;j<columns;j++) {
      const vertical=(i+j)%2===0;
      const inset=mosaic&&(i+j)%2===0;
      const pieces=inset?1:2;
      for(let k=0;k<pieces;k++) {
        const w=pitch/(vertical?pieces:1),h=pitch/(vertical?1:pieces);
        const x=i*pitch+(vertical?k*w:0),y=j*pitch+(vertical?0:k*h);
        const metal=gilt&&(inset||(!mosaic&&k===0));
        const tone=shade(color,(vertical?3:-4)+k*6);
        body+=bevel(x+0.8,y+0.8,w-1.6,h-1.6,3,mosaic?2:3,tone,19);
        if(inset)body+=bevel(x+5,y+5,22,22,5,3,mortar,-15)+
          prism(x+16,y+16,10,metal?gold:shade(color,8),5);
        else if(metal)body+=bevel(x+5,y+5,w-10,h-10,4,3,umber,-19)+bevel(x+7,y+7,w-14,h-14,3,3,gold);
        else body+=polygon([[x+3,y+2],[x+w*0.72,y+3],[x+w*0.39,y+6],[x+5,y+4]],shade(tone,16));
      }
    }
    return body;
  }
  let body=ctx.use('masonry')(style);
  if(bond==='alternating') {
    for(let i=0;i<4;i++) {
      const insert=i%2===0;
      const ring=bevel(7,7,50,50,7,5,mortar,-26)+bevel(10,10,44,44,6,5,gilt?gold:shade(color,17))+
        bevel(20,20,24,24,5,3,mortar,-20);
      body+=turn(90*i,insert?ring:bevel(31,1,3,62,1,1,mortar));
    }
  } else if(gilt) {
    const h=128/rows,w=128/columns;
    for(let i=0;i<rows;i++)for(let j=0;j<columns;j++) {
      const y=i*h,x=(w*j+w*((i%2)*0.5+0.28))%128;
      body+=bevel(x-10,y+6,20,h-12,4,3,umber,-25)+bevel(x-8,y+8,16,h-16,3,3,gold,36);
      if(rows===2)body+=prism(x,y+h/2,7,'fff1ad');
    }
  }
  return body;
}
module.exports=stonework;
