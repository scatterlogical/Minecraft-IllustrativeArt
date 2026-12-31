const rock=require('./rock.cjs');
const {rectangle,shade,polygon,wrap,random,facets,group}=require('./core.cjs');
const {scatter,regular}=require('./surface.cjs');
module.exports=function soil({seed=42,color='67452e',count=8,depth=19,pebbles=0,roots=0,furrows=0}={}) {
  const roll=random(seed);
  let body=furrows?tilled(seed,color,count,depth,furrows):rock({seed,color,count,depth,openPlanes:false,
    variation:depth,rounded:0.17,gap:0.048,bevel:0.25,
    roughness:0.21,chipping:0.15});
  body+=scatter(seed+9,pebbles,r=>{
    const radius=5+r()*8;
    const shape=regular(0,0,radius,5,r()*3).map(([x,y])=>[x*0.88,y]);
    return polygon(shape.map(([x,y])=>[x+2,y+4]),'201620',0.36)+
      facets(shape,shape.map(([x,y])=>[x*0.58,y*0.49-1]),'777477',25,'888689');
  });
  for(let i=0;i<roots;i++) {
    const root=[[0,0],[10,12],[4,23],[12,36],[25,44],[12,40],[-1,26],[-12,38],[-9,56],
      [-17,38],[-4,20],[2,15]];
    const tint=shade(color,25+roll()*20);
    const twist='rotate('+(roll()*155-80)+') scale('+(0.61+roll()*0.45)+')';
    body+=wrap(roll()*128,roll()*128,group(twist,polygon(root.map(([x,y])=>[x+2,y+3]),shade(color,-27))+
      polygon(root,tint)+polygon([[0,0],[10,12],[4,23],[5,12]],shade(tint,25))),70);
  }
  return body;
};

// Adjacent clods share a fracture. The top and bottom of each clod form the furrow itself.
function tilled(seed,color,count,depth,rows) {
  const roll=random(seed);
  const pitch=128/rows;
  let body=rectangle(0,0,128,128,shade(color,-1.25*depth));
  for(let row=0;row<rows;row++) {
    const columns=Math.max(3,Math.round((row+1)*count/rows)-Math.round(row*count/rows));
    const step=128/columns;
    const offset=roll()*step;
    const fractures=Array.from({length:columns},(_,i)=>{
      const x=step*(i+0.30*roll());
      return [[x,0],[x+step*(roll()-0.5)*0.72,pitch*(0.25+0.45*roll())],
        [x+step*(roll()-0.5)*0.68,pitch]];
    });
    const phase=roll()*Math.PI*2;
    for(let i=0;i<columns;i++) {
      const left=fractures[i];
      const right=fractures[(i+1)%columns].map(([x,y])=>[x+(i===columns-1?128:0),y]);
      const cx=(left[0][0]+right[0][0])*0.5;
      const top=[cx,-pitch*roll()*0.086];
      const bottom=[cx,pitch*(1+roll()*0.095)];
      const path=[left[0],top,...right,bottom,left[2],left[1]];
      const scale=([x,y],sx,sy)=>[(x-cx)*sx,(y-pitch/2)*sy+pitch*0.09*Math.sin(x*Math.PI/32+phase)];
      const pieces=i%3!==row%3?[path]:(i+row)%2?
        [path.slice(0,5),[right[2],bottom,left[2],left[1],left[0]]]:
        [path.slice(2,7),[left[2],left[1],left[0],top,right[0]]];
      for(const piece of pieces) {
        const outline=piece.map(p=>scale(p,1,0.89));
        const mean=axis=>outline.reduce((total,p)=>total+p[axis],0)/outline.length;
        const x=mean(0),y=mean(1);
        const shrink=([u,v],k)=>[x+(u-x)*k,y+(v-y)*k];
        const rim=outline.flatMap(([u,v],j)=>[-1,1].map(sign=>{
          const [a,b]=outline[(j+sign+outline.length)%outline.length];
          const k=0.09+roll()*0.14;
          return shrink([u+(a-u)*k,v+(b-v)*k],0.88);
        }));
        const face=rim.map(p=>shrink(p,0.65+roll()*0.13));
        const tone=shade(color,depth*(roll()-0.5)*0.81);
        const tile=facets(rim,face,tone,depth*0.55)+
          polygon(face.map(p=>shrink(p,0.56)),shade(tone,depth*0.35));
        body+=wrap((cx+offset)%128,(row+0.5)*pitch,tile,100);
      }
    }
  }
  return body;
}
