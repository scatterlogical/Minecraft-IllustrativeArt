'use strict';
function earth(k,style,wet) {
  const {tile,disk,move,spin,p}=k;
  const clods=tile('granular',{color:'684325',depth:37,stones:54,farmland:true,moisture:wet?1:0});
  const rich=style.includes('rich'),healthy=style.includes('healthy'),stable=style.includes('stable');
  const flecks=[[1.78,4.41],[8.12,9.17],[6.2,2.5],[12.27,11.81],[3.2,11.1],[13.6,5.87],[9,14.76]];
  const growth=flecks.map(([x,y],i)=>move(x,y,spin(i*117,0,0,
    k.scale(0.8+(i%3)*0.14,0.9+(i%2)*0.21,
      p([[-0.65,0.28],[-0.29,-0.49],[0.73,-0.21],[0.31,0.29]],'372214')+
      p([[-0.62,0.12],[-0.39,-0.57],[0.64,-0.36],[0.12,0.05]],rich?'c28b38':'618035')+
      p([[-0.61,0.1],[-0.4,-0.55],[0.18,-0.41]],rich?'e1b554':'97b252'))))).join('');
  const gravel=[[4.1,7.52],[10.68,4.14],[4.8,13.13],[14.39,9.37],[1.54,1.22],[9.35,9.58]];
  const grit=gravel.map(([x,y],i)=>move(x,y,spin(33*i,0,0,
    disk(0,0,0.54,'432915',5,21)+disk(0,-0.14,0.45,wet?'83715a':'ab9275',5,21)))).join('');
  return clods+(healthy||rich?growth:'')+(stable?grit:'');
}
function market(k,roof) {
  const {tile,r,p,pen,repeat}=k;
  if(roof)return k.fill('989699')+repeat(4,i=>k.move(i*4,0,
    r(0,0,3.86,16,'bbb8b3')+p([[0,4],[0.37,0],[3.86,0],[3.86,3.42],[0.83,4.12]],'efe8dc')+
    p([[0.16,4],[1.28,4.47],[0.45,15.5],[0.16,16]],'9d9a96')+r(3.58,0,0.25,16,'d6d1ca')))+
    r(0,3.82,16,0.32,'817e7d')+r(0,0,16,0.32,'dedad4');
  return tile('timber',{color:'785034',boards:4,grain:2})+r(4,0,8,16,'992d26')+
    repeat(4,i=>k.move(4+2*i,0,p([[0,0],[1.87,0],[1.43,9],[2,16],[0.18,16],[0.41,6]],'ad372e')))+
    repeat(2,i=>pen('M'+(4.49+i*7.02)+' 0v16','e09457',0.19));
}
const entries=[];
function add(key,draw) {
  entries.push({key:'block/'+key,composition:true,alpha:'opaque',draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(draw(k));
  }});
}
for(const style of ['rich','healthy','stable','rich_stable','healthy_stable'])for(const wet of [false,true]) {
  add('fertilized_farmland_'+style+(wet?'_moist':''),k=>earth(k,style,wet));
}
add('market_roof',k=>market(k,true));
add('market_top',k=>market(k,false));
module.exports=entries;
