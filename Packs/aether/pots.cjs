'use strict';
// Source berry models explicitly use vanilla pot UVs. The BDcraft atlas has holes in those slots.
// Both plants already use the stem sheet. Reserve its unused first four rows for clay.
function model(ripe) {
  const elements=[];
  const plant='aether:block/natural/potted_berry_bush';
  const textures={flowerpot:plant+'_stem',stem:plant+'_stem',dirt:'minecraft:block/dirt',particle:'#flowerpot'};
  function clay(from,to,ends) {
    const [x,,z]=from,[a,,b]=to;
    const rim=[x-5,z-5,a-5,b-5].map((v,i)=>i%2?0.5+v/2:8+v);
    const faces={up:{texture:'#flowerpot',uv:rim},down:{texture:'#flowerpot',uv:rim,cullface:'down'}};
    const wall=(left,right)=>({texture:'#flowerpot',uv:[left-4,0.5,right-4,3.5]});
    faces.north=wall(16-a,16-x);
    faces.south=wall(x,a);
    if(ends) {
      faces.west=wall(z,b);
      faces.east=wall(16-b,16-z);
    }
    elements.push({from,to,faces});
  }
  for(const x of [5,10])clay([x,0,5],[x+1,6,11],true);
  for(const z of [5,10])clay([6,0,z],[10,6,z+1],false);
  elements.push({from:[6,0,6],to:[10,4,10],faces:{
    down:{texture:'#flowerpot',uv:[9,1,13,3],cullface:'down'},up:{texture:'#dirt'}
  }});
  const rotation={angle:45,axis:'y',origin:[8,8,8]};
  for(const across of [false,true])for(const trunk of [true,false]) {
    const [left,right,low,high]=trunk?[7,9,4,6]:[1,15,6,16];
    const side={texture:'#stem',uv:trunk?[7,14,9,16]:[1,4,15,14]};
    const from=across?[8,low,left]:[left,low,8],to=across?[8,high,right]:[right,high,8];
    elements.push({from,to,rotation,faces:across?{east:side,west:side}:{north:side,south:side}});
  }
  if(ripe) {
    textures.bush=plant;
    const side={texture:'#bush',uv:[3,3,13,13]};
    const faces={up:{texture:'#bush'},down:{texture:'#bush'},east:side,south:side,north:side,west:side};
    elements.push({from:[3,6,3],to:[13,16,13],faces});
  }
  return {parent:'minecraft:block/block',render_type:'minecraft:cutout',textures,elements};
}

module.exports=function pots(ctx,branches) {
  const {rectangle,move,bevel,group}=ctx.use('core');
  const {compose}=ctx.use('surface');
  const stem=move(16,34,group('scale(0.75 0.715)',branches));
  const clay=rectangle(6,2,52,28,'80432d')+bevel(8,4,48,24,0,3,'a85c3e',25)+
    bevel(7,3,50,8,0,2,'bf7250',24)+rectangle(62,2,52,28,'a5573d')+bevel(64,4,48,24,0,3,'bf7152',20);
  const body=clay+compose({body:stem,mask:'M8 32H120V112H72V128H56V112H8Z'})+rectangle(56,111,16,17,'544629');
  return {body,models:{potted_berry_bush:model(true),potted_berry_bush_stem:model(false)}};
};
