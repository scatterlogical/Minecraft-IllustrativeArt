'use strict';
// Stable branch positions across growth stages. Breaking the stems into tapered segments keeps buds attached.
const {move,group,shade,polygon}=require('../core.cjs');
const {regular}=require('../surface.cjs');
const {leaf,branch,fruit}=require('./grove.cjs');
const grain=require('../vegetation.cjs');
function floret(x,y,color,heart,r) {
  let head='';
  for(let j=0;j<5;j++) {
    const petal=polygon([[-3,1],[-6,-5],[-2,-11],[4,-10],[6,-4],[3,0]],shade(color,-34))+
      polygon([[-2,1],[-5,-5],[-2,-10],[4,-9],[3,-4],[1,-1]],shade(color,j*8-6));
    head+=group('rotate('+(71*j+9)+')',petal);
  }
  return move(x,y,group('scale('+r+')',head+polygon(regular(0,0,4,5),heart)));
}
function flowering({age,color,petals,heart,bushy=false,seed=481}) {
  const lanes=bushy?[[59,54,13],[61,24,40],[63,89,29],[61,17,72],[64,101,70]]:
    [[32,27,24],[87,97,16],[51,48,8],[74,69,30],[51,19,65],[76,104,67]];
  const growth=[0.22,0.52,0.81,1][age-1];
  let body='',heads='';
  for(const [i,[base,tip,high]]of lanes.entries()) {
    if(i>=age+2)break;
    const height=(128-high)*growth;
    const x=base+(tip-base)*growth;
    const y=128-height;
    const mid=base+(x-base)*0.5+(i%2?1:-1)*Math.min(8,height/6);
    const stem=bushy?'88573b':shade(color,14);
    body+=branch(seed+i,[[base,131,1],[mid,129-height*0.48,0.79],[x,127-height*0.82,0.7],[x,y,0.29]],
      bushy?4.3:3,stem);
    for(let j=0;j<age+1;j++) {
      const f=(j+1)/(age+2);
      const side=(j+i)%2?1:-1;
      const px=f<0.5?base+(mid-base)*2*f:mid+(x-mid)*2*(f-0.5);
      const py=128-height*f;
      body+=leaf(px,py,shade(color,j*6-10),(53+j*6)*side,(0.29+growth*0.47)*(bushy?1.09:0.84));
      if(bushy&&age===4&&j>1)heads+=fruit(px+side*6,py+1,'ac1927',5+j*0.6);
    }
    if(age===4&&!bushy) {
      heads+=floret(x,y,petals,heart,1.03)+floret(x+8,y+10,petals,heart,0.65);
    } else if(age===3&&bushy)heads+=floret(x,y,petals,heart,0.74);
    else heads+=leaf(x,y+5,shade(color,16),20-i*6,0.24);
  }
  return body+heads;
}
function paddy(age) {
  const stage=[1,3,5,7][age-1];
  return grain({plant:'grass',color:'467c35',seed:25,stage,density:9})+
    grain({plant:'rice',color:age===4?'92aa43':'69a03d',bloom:'daca60',seed:27,stage,density:6});
}
module.exports={flowering,floret,paddy};
