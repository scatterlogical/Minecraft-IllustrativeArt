'use strict';
// Still textures are selected as 4 * floorMod(z,4) + floorMod(x,4). Every frame is a window
// onto a single periodic field. The renderer uses the unnumbered double-size sprite for flow.
function field({p,r,tau,move},index,flow) {
  const divisions=index===null?1:flow?2:4;
  const column=index%divisions,row=Math.floor(index/divisions);
  const size=flow?256:128,period=divisions*size;
  const count=flow?200:400,columns=flow?10:20;
  const pitch=period/(index===null?(flow?3:2):5);
  const palette=['ffc6c1','ffbadf','d6ccff','c9e7fc','ffcfdd','ffe4cd','fff6cc','fffef3'];
  const widths=[0.11,0.11,0.09,0.10,0.12,0.16,0.14,0.17];
  let body='';
  for(let i=0;i<count;i++) {
    const phase=tau*i/count,travel=flow?period*i/count:0;
    const y=row*size-travel;
    const waves=[];
    for(let x=0;x<=size;x+=8) {
      const a=tau*(column*size+x)/period;
      waves.push([x,pitch*(0.32*Math.sin(2*a+phase)+0.15*Math.cos(3*a-phase)+0.08*Math.cos(5*a+phase))]);
    }
    let layer=r(0,0,size,size,palette[7]);
    const start=Math.floor(y/pitch)-1,end=Math.ceil((y+size)/pitch)+1;
    for(let k=start;k<end;k++) {
      let w=0;
      for(let j=0;j<7;j++) {
        const next=w+widths[j];
        const line=f=>waves.map(([x,dy])=>{
          const a=tau*(column*size+x)/period;
          const b=tau*(k+f)*pitch/period;
          const ripple=pitch*(0.15*Math.cos(a+b*2+phase)+0.08*Math.sin(b*3-a*2-phase));
          return [x,Math.round(((k+f)*pitch+dy+ripple-y)*10)/10];
        });
        const top=line(w),bottom=line(next);
        w=next;
        if(Math.min(...top.map(point=>point[1]))>=size||Math.max(...bottom.map(point=>point[1]))<=0)continue;
        layer+=p(top.concat(bottom.reverse()),palette[j]);
      }
    }
    // Small moving lenses break up the long spectral bands. Their centres wrap in world space.
    const spots=index===null?(flow?7:2):21;
    for(let j=0;j<spots;j++) {
      const x=((0.77+j*0.381966)*period+11*Math.cos(phase+j*2))%period-column*size;
      const v=((0.64+j*0.5317)*period+9*Math.sin(phase+j*3)+travel)%period-row*size;
      const radius=10+6*Math.sin(j*2.7+phase);
      const rim=Array.from({length:11},(_,n)=>{
        const t=n*tau/11,rad=radius*(1+0.17*Math.cos(3*t+phase+j));
        return [rad*Math.cos(t)*1.32,rad*Math.sin(t)*0.71+0.37*rad*Math.cos(t)];
      });
      for(const u of [x-period,x,x+period])for(const b of [v-period,v,v+period]) {
        if(u<-26||u>size+26||b<-26||b>size+26)continue;
        const sheen=p(rim,'fff6db',0.41)+p(rim.map(([a,b])=>[a*0.8,b*0.8]),'fdacbb',0.49)+
          p(rim.map(([a,b])=>[a*0.52,b*0.52]),j%2?'d0d6ff':'fffff5',0.94)+
          p([rim[6],rim[7],rim[8],rim[9],[0,-radius*0.49]],'fffee7',0.85);
        layer+=move(u,b,sheen);
      }
    }
    body+=move(i%columns*size,Math.floor(i/columns)*size,'<g clip-path="url(#field)">'+layer+'</g>');
  }
  const clip='<defs><clipPath id="field"><rect width="'+size+'" height="'+size+'"/></clipPath></defs>';
  const animation={width:size,height:size,frametime:1,frames:[]};
  if(index===0&&!flow)animation.interpolate=false;
  return {w:columns*size,h:count/columns*size,body:clip+body,mcmeta:{animation}};
}
module.exports=function lumisene(add) {
  for(const flow of [false,true]) {
    const prefix='lumisene/lumisene'+(flow?'_flowing':'');
    add(prefix,kit=>field(kit,null,flow));
    for(let i=0;i<(flow?4:16);i++)add(prefix+'_'+i,kit=>field(kit,i,flow));
  }
  add('lumisene/lumisene_overlay',({r})=>r(0,0,16,16,'929292',180/255),'translucent');
  add('lumisene/lumisene_underwater',({compose,tile,p})=>compose({
    body:tile('fluid',{color:'e6ae87',glow:'ffd0a5',depth:11,bubbles:0,bands:3}),opacity:252/255
  })+p([[1,3],[9,2],[14,4],[11,4.9],[6,3.5]],'f5d7b1',1/3),'translucent');
};
