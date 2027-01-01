'use strict';
// Local coordinates are model units. Keep small ornaments, glass bulbs and sprigs legible on narrow UVs.
module.exports=function seasonal({use,sheet}) {
  const {shade,random,polygon:p,rectangle:r,group,move,bevel,facets,wrap}=use('core');
  const {regular,path,compose,tau}=use('surface');
  const {disk,bolt,tube,outline}=use('hardware');
  const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
  const spin=(angle,x,y,body)=>group('rotate('+angle+' '+x+' '+y+')',body);
  const scale=(x,y,body)=>group('scale('+x+' '+y+')',body);
  const place=(x,y,width,height,body)=>move(x,y,scale(width/16,height/16,body));
  const tile=(name,options)=>scale(1/8,1/8,use(name)(options));
  const stone=(color,depth=14,count=11)=>tile('rock',{seed:54,color,depth,count});
  const box=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z';
  const crop=(body,...parts)=>compose({body,mask:parts.map(v=>typeof v==='string'?v:box(...v)).join(' ')});
  const pen=(d,c,width,alpha=1)=>'<path fill="none" stroke="#'+c+'" stroke-width="'+width+
    '" stroke-linejoin="bevel" opacity="'+alpha+'" d="'+d+'"/>';
  const panel=(x,y,w,h,c,lip=0.35,depth=31)=>bevel(x,y,w,h,Math.min(w/3,h/3,1.8*lip),
    Math.min(w/3,h/3,lip),c,depth);
  const fill=c=>r(0,0,16,16,c);
  const gleam=(x,y,w,h,opacity=0.33)=>p([[x,y+h],[x+0.64*w,y],[x+w,y],[x+0.3*w,y+h]],'fffbea',opacity);
  function bauble(x,y,radius,c,glow=false) {
    const shape=regular(0,0,1,9,0.21);
    const dark=glow?shade(c,-21):shade(c,-49);
    const body=facets(shape,shape.map(([a,b])=>[a*0.80-0.06,b*0.77-0.08]),dark,30,c)+
      p([[-0.77,-0.26],[-0.42,-0.73],[0.17,-0.79],[0.4,-0.31],[-0.24,-0.24],[-0.61,0.21]],shade(c,41))+
      (glow?disk(0.01,0,0.54,shade(c,84),6,23):'')+
      p([[-0.65,-0.23],[-0.38,-0.63],[-0.01,-0.53],[-0.29,-0.27]],'ffffed',0.88);
    return move(x,y,scale(radius,radius,body));
  }
  function star(x,y,radius,c,n=5,tilt=0) {
    const points=regular(x,y,radius,2*n,tilt).map(([a,b],i)=>i%2?[x+(a-x)*0.36,y+(b-y)*0.36]:[a,b]);
    return p(points,shade(c,-38))+repeat(2*n,i=>p([[x,y],points[i],points[(i+1)%(2*n)]],
      shade(c,i%2?31:-14)))+disk(x,y,radius*0.20,shade(c,62),5);
  }
  function leaf(x,y,dx,dy,width,c) {
    const length=Math.hypot(dx,dy),u=-dy*width/length,v=dx*width/length;
    const pt=(t,f)=>[x+t*dx+f*u,y+t*dy+f*v];
    const tip=pt(1,0.15),a=pt(0,0),b=pt(0.39,-0.81),d=pt(0.55,0.82);
    return p([a,pt(0.29,-1),pt(0.74,-0.74),tip,pt(0.56,1),pt(0.21,0.89)],shade(c,-29))+
      p([a,b,pt(0.72,-0.54),tip,pt(0.51,-0.15)],shade(c,17))+
      p([a,pt(0.51,-0.15),tip,d,pt(0.22,0.68)],c);
  }
  function sprig(x,y,dx,dy,width,c,seed=0) {
    const roll=random(seed+7),length=Math.hypot(dx,dy),u=-dy*width/length,v=dx*width/length;
    let b=pen('M'+x+' '+y+'l'+dx+' '+dy,shade(c,-25),width*0.27);
    for(let i=0;i<8;i++) {
      const t=i/11,f=(i%2?-1:1)*(0.85+roll()*0.25-t*0.6);
      b+=leaf(x+dx*t,y+dy*t,dx*0.27+u*f,dy*0.27+v*f,width*0.34,shade(c,(roll()-0.5)*44));
    }
    return b+leaf(x+dx*0.68,y+dy*0.68,dx*0.32,dy*0.32,width*0.31,shade(c,12));
  }
  function bow(c) {
    const wing=p([[7.9,5.8],[4.54,1.63],[2.55,2.24],[0.67,5.54],[2.16,7.68],[6.74,9.31],
      [4.1,11.46],[2.7,15.41],[4.74,14.21],[5.96,15.07],[8,9.47]],shade(c,-32))+
      p([[7.61,6.38],[4.54,2.08],[2.71,2.91],[1.26,5.18],[3.42,6.47],[6.4,8.03]],c)+
      p([[6.34,7.28],[4.32,3.64],[2.48,4.65],[3.14,5.84]],shade(c,-48))+
      p([[7.76,8.63],[7.33,10.93],[5.58,14.49],[4.76,13.52],[3.52,14.51],[4.56,11.61]],c)+
      gleam(2.13,2.82,1.94,2.12);
    return wing+move(16,0,scale(-1,1,wing))+panel(5.87,5.22,4.26,4.42,c,0.66)+gleam(6.34,5.72,2.45,2.27);
  }
  const atlas=(body,n=16)=>({body:scale(8,8,body),w:n*8,h:n*8});
  const animate=(count,animation,draw)=>({
    ...sheet(Array.from({length:count},(_,i)=>[atlas(draw(i)).body])),mcmeta:{animation}
  });
  return {use,shade,random,p,r,group,move,scale,bevel,facets,wrap,regular,path,compose,tau,disk,bolt,tube,
    outline,repeat,spin,place,tile,stone,box,crop,pen,panel,fill,gleam,bauble,star,leaf,sprig,bow,atlas,animate};
};
