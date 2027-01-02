'use strict';
// Work in a 16-unit viewport. Preserve the source atlas footprint independently of the new design.
module.exports=function placed(ctx,layout,paint){
  const k=ctx.use('seasonal')(ctx);
  const {panel,fill,shade,disk,repeat,spin,bauble,r,pen,gleam,move,scale}=k;
  const [w,h,columns,animation,frames]=layout;
  const iron='89868a',brass='db9d47',bronze='bd6947',ink='27212a';
  const rim=(c,width=1.5)=>repeat(4,i=>spin(i*90,8,8,panel(0,0,16,width,c,.26)));
  const screws=(c,d=1.44,size=.57)=>repeat(4,i=>spin(i*90,8,8,disk(d,d,size,c,6,15,.3)));
  const wood=(color,angle=0,boards=4)=>k.tile('timber',{color,angle,boards,depth:17});
  const barrel=(c,band)=>wood(c,90,6)+repeat(2,i=>panel(0,2+i*10.26,16,1.74,band,.25)+
    repeat(3,j=>bauble(2+j*6,2.85+i*10.26,.41,shade(band,24))));
  const ring=(x,y,s,c)=>disk(x,y,s,ink,12)+disk(x,y,s*.93,c,12,15,.55)+disk(x,y,s*.71,ink,12);
  const port=(x,y,s,c,light)=>ring(x,y,s,c)+bauble(x,y,s*.65,light);
  const grate=(x,y,a,b,n,c)=>panel(x,y,a,b,c,.45)+repeat(n,i=>
    panel(x+.73,y+(i+.25)*b/n,a-1.46,b/n*.52,ink,.18,-39));
  const cog=(x,y,s,c,n=8)=>move(x,y,scale(s/8,s/8,repeat(n,i=>spin(i*360/n,0,0,
    panel(-1.24,-7.98,2.48,3.67,c,.34)))+ring(0,0,6,c)+disk(0,0,3.76,c,8)+disk(0,0,1.87,ink,6)));
  const dial=(x,y,s,c,angle)=>move(x,y,scale(s/8,s/8,ring(0,0,8,c)+disk(0,0,5.7,'ecddb8',12)+
    repeat(9,i=>spin(-120+30*i,0,0,r(-.21,-5.31,.42,1.1,ink)))+
    spin(angle,0,0,k.p([[-.69,1],[0,-4.81],[.69,1]],'ad3430'))+bauble(0,0,.84,ink)));
  const liquid=(color,glow,phase,flow,opacity=1)=>k.tile('fluid',{color,glow,phase,flow,opacity});
  const tools={...k,iron,brass,bronze,ink,rim,screws,wood,barrel,ring,port,grate,cog,dial,liquid};
  const cells=frames.map((mask,i)=>{
    const art=paint(tools,i,frames.length,w,h);
    if(!art)throw Error('Missing placed design');
    let body=typeof art==='string'?art:art.body;
    if(!body)throw Error('Empty placed design');
    if(mask&&!art.free){
      if(!mask.length)body='<g/>';
      else body=scale(16/w,16/h,k.crop(scale(w/16,h/16,body),...mask));
    }
    return scale(8,8,body);
  });
  if(animation!==null){
    if(w!==h||columns!==1)throw Error('Explicit frame layout needed');
    return {...ctx.sheet(cells.map(c=>[c])),mcmeta:{animation}};
  }
  const unit=Math.max(2,Math.round(128/Math.min(w,h)));
  return {body:scale(w*unit/128,h*unit/128,cells[0]),w:w*unit,h:h*unit};
};
