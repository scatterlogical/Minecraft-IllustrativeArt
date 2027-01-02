'use strict';
// Constant edge across the four random yaw choices. Apply alpha once to the finished mineral.
module.exports=[{
  key:'block/phantom_block',alpha:'translucent',composition:true,
  draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    const {fill,facets,p,move,spin}=k;
    function fissure(x,y,angle) {
      return move(x,y,spin(angle,0,0,
        p([[0,0],[0.72,-1.61],[2.89,-1.16],[3.72,0.42],[5.6,0.67],[3.11,1.16],[2.12,-0.31]],'401951')+
        p([[0,0],[0.94,-1.44],[2.72,-1.04],[3.11,0.47],[1.81,-0.58]],'813498')+
        p([[0.94,-1.44],[1.67,-1.25],[1.92,-0.82],[0.76,-0.72]],'ac58ba')));
    }
    const shard=facets([[1.05,6.54],[4.78,1.36],[10.61,2.68],[14.7,8.44],[10.84,14.49],[4.28,13.03]],
      [[1.63,6.37],[4.98,2.03],[10.09,3.19],[13.89,8.52],[10.49,13.67],[4.51,12.26]],'252533',9);
    return k.atlas('<g opacity="'+140/255+'">'+fill('191923')+shard+
      p([[3,6],[5.28,2.44],[10.14,3.57],[7.2,3.9]],'363544')+
      fissure(1.64,3.27,18)+fissure(14.71,6.13,135)+fissure(8.32,13.84,205)+'</g>');
  }
}];
