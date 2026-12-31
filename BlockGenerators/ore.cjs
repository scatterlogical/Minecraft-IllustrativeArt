const {random,polygon,wrap,shade,group}=require('./core.cjs');
const rock=require('./rock.cjs');
module.exports=function ore({seed=91,host=rock(),count=8,color='daa65e',glint='fff2cf',sides=5,
  scale=1,aspect=1,tilt=0,patina=null,scatter=1,crossEdges=false,bend=0.56}={}) {
  const roll=random(seed);
  const shape=random(seed+100);
  let body=host;
  const deposits=[];
  for(let i=0;i<count;i++) {
    const radius=(i<3?14-i:4+roll()*3)*scale;
    let x,y,best=-Infinity;
    const range=crossEdges?128:128-2*(radius*Math.max(aspect,1/aspect)*1.32+4);
    for(let attempt=0;attempt<18;attempt++) {
      const u=64+(roll()-0.5)*range*scatter;
      const v=64+(roll()-0.5)*range*scatter;
      const delta=n=>Math.min(Math.abs(n),128-Math.abs(n));
      const distance=Math.min(...deposits.map(([a,b,r])=>Math.hypot(delta(u-a),delta(v-b))-radius-r));
      if(distance>best) {best=distance;x=u;y=v;}
      if(distance>14 && attempt>4) break;
    }
    deposits.push([x,y,radius]);
    const points=Array.from({length:sides},(_,index)=>{
      const angle=(index+0.5+(shape()-0.5)*bend*0.55)*2*Math.PI/sides;
      const length=radius*(0.91+roll()*0.21);
      return [Math.sin(angle)*length*aspect,-Math.cos(angle)*length/aspect];
    });
    const rim=points.map(([u,v])=>[u*(1.13+shape()*0.21),v*1.24+2]);
    let gem=polygon(rim,'180f19',0.28)+polygon(points,color);
    const centre=[radius*(-0.14+bend*(shape()-0.5)),radius*(0.12+bend*(shape()-0.5))];
    points.forEach((point,j)=>{
      const next=points[(j+1)%sides];
      gem+=polygon([point,next,centre],shade(color,[9,-29,-48,-8,27,45][j%6]));
      if(patina && j>0 && j<4) {
        gem+=polygon([point,next,[point[0]*0.42,next[1]*0.45]],patina,0.88);
      }
    });
    const [a,b]=[points.at(-1),points[0]];
    gem+=polygon([a,b,centre,[a[0]*0.74,a[1]*0.2]],glint,0.94);
    body+=wrap(x,y,group('rotate('+(tilt+roll()*42-21)+')',gem),radius*3+5);
  }
  return body;
};
