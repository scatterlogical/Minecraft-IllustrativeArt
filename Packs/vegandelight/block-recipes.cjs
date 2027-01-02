'use strict';
const entries=[];
function add(name,draw,alpha='cutout') {
  entries.push({key:'block/'+name,alpha,composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return k.atlas(draw(k,ctx));
  }});
}
for(let i=0;i<8;i++)add('soybean_stage'+i,(k,ctx)=>ctx.use('soybean')(k,[0,0.1,0.35,0.55,0.66,0.76,0.89,1][i]));
add('soybean_plant',(k,ctx)=>ctx.use('soybean')(k,1));
add('wild_soybean',(k,ctx)=>ctx.use('soybean')(k,1,{wild:true,ripe:'a6aa44'}));
function sack(k,face) {
  const {tile,repeat,panel,spin,pen,bauble,shade}=k;
  const cloth=tile('textile',{fabric:'canvas',density:4,color:'a76d43',depth:11});
  const seam=panel(0,0,16,1.86,'a97042',0.33);
  if(face==='bottom')return cloth+repeat(4,i=>spin(90*i,8,8,seam));
  if(face==='top') {
    const rand=k.random(55);
    return cloth+k.r(1,1,14,14,'563822')+repeat(36,i=>{
      const c=shade('e2b365',rand()*58-23);
      const x=1.34+i%6*2.37+rand()*1.16+Math.floor(i/6)%2*0.65,y=1.47+Math.floor(i/6)*2.45+rand()*1.24;
      return bauble(x,y,1.2+rand()*0.55,c)+pen('M'+x+' '+y+'l0.46 0.6',shade(c,-48),0.24);
    })+repeat(4,i=>spin(90*i,8,8,seam));
  }
  const tie=face==='side_tied'?pen('M11 3L12 6L11.43 10L12.2 11','5c3923',0.84)+
    pen('M11 3L11.8 6L11.2 10','bc874d',0.35)+k.move(9,1.4,k.scale(0.29,0.28,k.bow('895636'))):'';
  return cloth+seam+panel(0,2.63,16,1.41,'693f23',0.23)+k.r(0,4,16,0.75,'3a1e17',0.35)+tie;
}
for(const part of ['side','side_tied','top','bottom'])add('soybean_bag_'+part,k=>sack(k,part),'opaque');
for(const milk of [true,false])for(const flow of [true,false]) {
  const animation=milk?(flow?{}:{frametime:1}):flow?{frametime:3}:
    {frametime:2,frames:Array.from({length:38},(_,i)=>Math.min(i,38-i))};
  entries.push({key:'block/'+(milk?'soymilk':'applesauce')+(flow?'_flowing':'_still'),composition:true,
    alpha:milk?'translucent':'opaque',draw(ctx) {
      const k=ctx.use('seasonal')(ctx),count=milk?32:flow?16:20;
      const out=k.animate(count,animation,i=>{
        const body=k.tile('fluid',{color:milk?'e1ded2':'db9032',glow:milk?'fffdf2':'ffda63',
          seed:61,flow,phase:i/(!milk&&!flow?40:count),depth:milk?10:21,bands:4,bubbles:flow?7:0});
        return milk?'<g opacity="0.819608">'+body+'</g>':body;
      });
      return flow?{...out,body:k.scale(2,2,out.body),w:256,h:count*256}:out;
    }});
}
module.exports=entries;
