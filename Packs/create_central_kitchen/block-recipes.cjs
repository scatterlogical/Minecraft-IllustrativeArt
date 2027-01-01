'use strict';

const cloth={'':'d8d8d2',dungeon:'324d62',fiery:'472026',pottery:'955446'};
function toque(k,style,small) {
  const {r,p,shade,spin,repeat,move,scale}=k;
  const width=small?8:10;
  const base=cloth[style],lit=shade(base,25),fold=shade(base,-36);
  const piping=style==='fiery'?'ff9a31':shade(base,-19);
  // Both sizes keep a two-unit puff and a two-unit band. Only the crown scales in both axes.
  const edge=p([[0,0],[10,0],[9.5,0.52],[6.4,0.31],[5,0.67],[3.9,0.29],[0.4,0.55]],lit)+
    repeat(2,i=>move(2.1+i*4.18,0,
      p([[0,0],[1.31,0],[0.79,0.82],[1.02,2.74],[0.21,1.69]],piping)+
      p([[1.31,0],[1.78,0],[1.13,1.12],[1.02,2.74],[0.79,0.82]],style==='fiery'?'ffed85':lit)));
  const crown=r(0,0,10,10,base)+repeat(4,i=>spin(i*90,5,5,edge));
  const puff=r(0,0,10,2,base)+r(0,1.64,10,0.36,fold)+
    repeat(3,i=>move([0,3.06,6.75][i],0,scale([1.02,1.23,1.08][i],1,
      p([[0,0],[0.47,0],[0.27,1.07],[0.58,1.71],[2.55,1.39],[3,2],[0,2]],fold)+
      p([[0.47,0],[2.9,0],[1.3,0.35],[0.51,1.17]],lit)+
      p([[2,0],[3,0],[2.79,1.33],[2.36,1.66]],piping))));
  const band=r(0,0,8,2,fold)+r(0,0.34,8,1.36,base)+r(0,0.45,8,0.22,lit)+
    r(0,1.24,8,0.27,piping)+repeat(2,i=>r(2.55+2.55*i,0,0.4,2,piping));
  return k.atlas(scale(width/10,width/10,crown)+move(0,width,scale(width/10,1,puff))+
    move(1,width+2,scale((width-2)/8,1,band)));
}

const living=['112822','18563a','06995c','62d950','cdf36a','fcffc1'];
const seething=['350e38','791356','bc2489','d966fb','ffaafb','fff0fb'];
function head(k,state) {
  const {r,p,move,scale,repeat,spin}=k;
  const inert=state==='inert',active=state.endsWith('active');
  const [coal,ash,ember,fire,hot,white]=state.startsWith('super')?seething:living;
  // Create's OBJ rods share x=0..2 of the side. Keep the crust running down that strip.
  const crust=r(0,0,8,8,ash)+r(0,0,8,3.1,fire)+
    p([[0,2.81],[1,1.9],[2.43,2.6],[3.29,1.49],[6.39,2.48],[8,1.44],[8,5],[0,5]],ember)+
    p([[0,3.21],[1,4.37],[2.65,3.36],[4,4.84],[6.31,3.34],[8,3.21],[8,5.8],[0,5.7]],ash)+
    p([[0,6.24],[1.52,5.15],[2.26,6.66],[4.53,5.53],[5.1,6.82],[7,5.8],[8,6.24],[8,8],[0,8]],coal)+
    p([[0,0],[8,0],[8,1.26],[5.6,0.8],[4.27,1.8],[1.92,0.77],[0,1.26]],hot)+
    p([[0.28,0],[3.1,0],[1.23,0.51]],white);
  const eye=p([[0,0],[2.94,0.79],[2.7,1.85],[1.12,2.36],[0.18,1.42]],coal)+
    (inert?p([[0.41,0.7],[2.62,1.14],[1.11,1.29]],fire):
      p([[0.43,0.54],[2.61,1.02],[2.08,1.65],[1.04,1.77]],active?white:hot)+
      p([[1.32,0.63],[1.92,0.78],[1.67,1.58]],active?ember:ash))+
    p([[-0.14,-0.88],[1.72,-0.63],[3.12,0.86],[0.13,0.05]],hot)+
    p([[-0.14,-0.88],[2.1,-0.95],[3.12,0.86],[1.26,-0.45]],white);
  // The band occludes the top three units on the full head and two on the inert one.
  const face=crust+move(0,2.1,scale(1,0.73,
    move(0.69,1.89,eye)+move(7.31,1.89,scale(-1,1,eye))+
    p([[1.2,4.39],[4,5.16],[6.8,4.39],[5.47,6.48],[3.33,6.82],[2.08,6.08]],coal)+
    (active?p([[1.8,4.91],[4,5.56],[6.2,4.91],[5.09,6.09],[3.7,5.82],[2.82,6.11]],fire)+
      p([[2.57,5.38],[4.1,5.7],[5.83,5.23],[4.61,5.94]],white):'')));
  const top=r(0,0,8,8,hot)+repeat(4,i=>spin(i*90,4,4,
    p([[0,0],[8,0],[7.13,1.09],[4.6,0.46],[2.4,1.63]],fire)+p([[1,1],[3,2],[1.4,4]],white)));
  const bottom=r(0,0,8,8,coal)+k.disk(4,4,3.26,ash,7)+k.disk(4,4,2.67,coal,6);
  const size=inert?0.75:1;
  return k.atlas(scale(size,size,crust+move(8,0,face)+move(0,8,top)+move(8,8,bottom)));
}

function scroll(k,superheated) {
  const [,,ember,fire,hot,white]=superheated?seething:living;
  const {p,move,repeat}=k;
  const contour=[[0,7.2],[1.73,7.01],[2.56,5.4],[2.83,6.52],[2.46,7.38],[4,7.1],
    [5.34,6.02],[5,4.93],[6.42,5.74],[7,7.16],[8.51,6.79],[9.3,5.32],[11.26,4],
    [10.31,5.77],[11.09,7.01],[12.13,7.42],[13.9,6.42],[13.24,7.49],[16,7.2]];
  const plume=p([...contour,[16,9.91],[13,10.57],[11.34,9.48],[7.9,10.26],[4.77,9.61],
    [1.6,10.52],[0,9.91]],ember)+
    p([...contour,[16,8.71],[14.3,8.42],[12.17,9.12],[9.88,7.86],[7,9.73],[4.33,8.37],
      [2.31,8.12],[1,9.14],[0,8.71]],fire)+
    p([[0,7.2],[1.73,7.01],[2.56,5.4],[2.28,7.33],[0,7.76]],hot)+
    p([[13.24,7.49],[16,7.2],[16,7.76],[11.64,8.17],[9.71,6.81],[8.47,7.94],[6.31,8.32],
      [4.7,7.39],[5.7,6.3],[5,4.93],[6.42,5.74],[7,7.16],[8.51,6.79],[9.3,5.32],[11.26,4],
      [10.05,6.22],[11.09,7.01],[12.13,7.42],[13.9,6.42]],hot)+
    p([[7.2,7.56],[9.03,6.49],[9.63,5.29],[9.7,6.38],[8.85,7.6]],white)+
    p([[3.09,4.8],[3.74,4.18],[3.59,5.33],[3.21,5.58]],hot);
  return k.atlas(repeat(4,i=>move(i%2*16,Math.floor(i/2)*16,plume)),32);
}

const recipes=[];
function add(name,draw,alpha='cutout') {
  recipes.push({key:'block/'+name,alpha,composition:true,draw:ctx=>draw(ctx.use('seasonal')(ctx))});
}
for(const style of Object.keys(cloth))for(const small of [false,true])
  add((style?style+'_':'')+'chef_hat'+(small?'_small':''),k=>toque(k,style,small));
for(const state of ['inert','idle','active','super','super_active'])
  add('dungeon_blaze_'+state,k=>head(k,state),state==='inert'?'cutout':'opaque');
for(const hot of [false,true])
  add('dungeon_blaze_burner_flame_'+(hot?'super_heated_':'')+'scroll',k=>scroll(k,hot));
module.exports=recipes;
