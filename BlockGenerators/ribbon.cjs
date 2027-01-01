const {random,shade,polygon,move}=require('./core.cjs');
const {regular}=require('./surface.cjs');

// A single set of stations controls both banks, the chipped lip and its cast shadow.
function carving(seed,irregularity) {
  const roll=random(seed+17563);
  const jitter=()=>irregularity*(roll()-0.5);
  function ring(x,y,r,n,phase=0) {
    return regular(x,y,r,n,phase).map(([a,b])=>{
      const scale=1+jitter()*0.26;
      return [x+(a-x)*scale+jitter()*2,y+(b-y)*scale+jitter()*2];
    });
  }
  function ribbon(nodes,width,{closed=false,edge=false}={}) {
    const stations=[];
    for(let i=0;i<nodes.length;i++) {
      const [x,y,w=1]=nodes[i],next=nodes[(i+1)%nodes.length];
      const fixed=edge&&(i<2||i>=nodes.length-2);
      const wobble=fixed?0:Math.min(2.8,width*0.33);
      stations.push([x+wobble*jitter(),y+wobble*jitter(),w*(1+(fixed?0:jitter()*0.35))]);
      if(i===nodes.length-1&&!closed) break;
      const [u,v,z=1]=next;
      const length=Math.hypot(u-x,v-y);
      if(length<16||fixed&&i!==1) continue;
      const t=0.48+jitter()*0.3,offset=jitter()*Math.min(length*0.2,6);
      const a=x+(u-x)*t-(v-y)*offset/length,b=y+(v-y)*t+(u-x)*offset/length;
      const span=w+(z-w)*t;
      stations.push([a,b,span*(1+0.62*jitter())]);
      if(length>25) stations.push([a+(u-x)*0.13,b+(v-y)*0.13,span*(1-0.32*irregularity)]);
    }
    const n=stations.length;
    const vertices=stations.map(([x,y,w],i)=>{
      const a=stations[i-1]||(closed?stations[n-1]:stations[i]);
      const b=stations[i+1]||(closed?stations[0]:stations[i]);
      const normal=(u,v)=>{
        const dx=v[0]-u[0],dy=v[1]-u[1],length=Math.hypot(dx,dy)||1;
        return [-dy/length,dx/length];
      };
      const [ax,ay]=normal(a,[x,y]),[bx,by]=normal([x,y],b);
      if(edge&&(i===1||i===n-2)) {
        const [nx,ny]=i===1?[ax,ay]:[bx,by];
        return [x,y,nx*width*w*0.5,ny*width*w*0.5];
      }
      const radius=width*w*0.5/Math.max(0.76,1+ax*bx+ay*by);
      return [x,y,(ax+bx)*radius,(ay+by)*radius];
    });
    if(closed) vertices.push(vertices[0]);
    const side=f=>vertices.map(([x,y,dx,dy])=>[x+dx*f,y+dy*f]);
    const band=(l,r,color,opacity)=>polygon(side(l).concat(side(r).reverse()),color,opacity);
    return {band,side};
  }
  return {ring,ribbon,jitter};
}
function carved(shape,color,depth) {
  const {band,side}=shape;
  const outside=side(1),inside=side(-1),centre=side(0.32);
  let body=band(-1,1,shade(color,-depth*0.64));
  for(let i=1;i<outside.length;i++) {
    const [x,y]=centre[i-1],[u,v]=centre[i];
    const light=(u-x-0.7*(v-y))/(Math.hypot(u-x,v-y)||1);
    for(const edge of [inside,outside]) {
      const tone=shade(color,depth*light*(edge===inside?1:-1));
      body+=polygon([edge[i-1],edge[i],centre[i],centre[i-1]],tone);
    }
  }
  return body;
}
function lit({band},color,glow,depth,power) {
  return move(2,3,band(-1.24,1.19,shade(color,-depth),0.8))+
    band(-1.19,1.25,shade(glow,-depth*1.28),0.91)+band(-0.98,0.64,glow,0.54+power*0.46)+
    band(-0.74,-0.14,shade(glow,50),power*0.78)+band(-0.49,-0.29,shade(glow,112),power*0.76);
}
module.exports={carving,carved,lit};
