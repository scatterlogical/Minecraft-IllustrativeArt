'use strict';
// All five pipe families put the core and the visible end cap on the same island.
const glass={energy:'f05a24',fluid:'17d6ef',gas:'73ec36',item:'f3d527',universal:'747987'};
module.exports=Object.entries(glass).map(([type,color])=>({
  key:'block/'+type+'_pipe',alpha:'cutout',composition:true,
  draw(ctx) {
    const {atlas,r,repeat,move,spin,bolt,panel,shade,disk}=ctx.use('seasonal')(ctx);
    function conductor(width) {
      return r(0,0,width,2,color)+r(0,0,width,0.39,shade(color,53))+r(0,1.49,width,0.51,shade(color,-39));
    }
    const tube=r(0,0,5,6,'343440')+r(0,0.23,5,0.48,'585762')+r(0,5.19,5,0.81,'22212c')+
      move(0,2,conductor(5));
    function face(x,y,size,extract) {
      const c=size/2;
      const corner=extract?bolt(1.16,1.16,0.71,'9591a1'):panel(0.26,0.26,1.46,1.46,'464652',0.29);
      return move(x,y,r(0,0,size,size,'22212b')+panel(0,0,size,size,'3a3943',0.38)+
        repeat(4,i=>spin(i*90,c,c,corner+move(0,c-1,conductor(c))))+
        (extract?disk(c,c,2.21,'6c6970',8,23)+
        disk(c,c,1.65,color,7,26):r(c-1,c-1,2,2,color)));
    }
    const lip=r(0,6,1,8,'34343f')+panel(0,6,1,8,'686570',0.19)+move(0,9,conductor(1));
    return atlas(tube+lip+face(10,0,6,false)+face(8,6,8,true));
  }
}));
