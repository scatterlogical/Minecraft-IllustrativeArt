'use strict';
const masks=require('./masks.json');
const recipes=[];
function add(name,draw,w=16,h=w,scale=8,alpha='cutout') {
  recipes.push({key:'block/'+name,alpha,composition:true,draw(ctx) {
    const k=ctx.use('seasonal')(ctx);
    return {w:w*scale,h:h*scale,body:k.scale(scale,scale,draw(k))};
  }});
}
add('burning_sand',k=>k.tile('granular',{color:'505055',bands:3,bend:1.26,depth:16,grit:6}),16,16,8,'opaque');
for(const end of [false,true])add('burning_wood_'+(end?'top':'side'),k=>k.tile('timber',{
  color:end?'555058':'494850',angle:end?0:90,seed:38,boards:6,depth:15,bark:!end,endgrain:end,turns:3.7
}),16,16,8,'opaque');
function fruit({r,p,repeat,move,gleam,disk}) {
  const body=r(0,0,32,56,'ffb916')+repeat(4,i=>move(i%2*16,Math.floor(i/2)*28,
    p([[0,24],[5,26],[13,21],[16,23],[16,28],[0,28]],'de8611')+
    p([[0,4],[4,2],[14,4],[16,12],[9,19],[2,17]],'ffce24')+gleam(2,5,6,12,0.6)+
    p([[0,0],[16,0],[16,4],[10,3],[6,7+i%2],[4,3],[0,4]],'487512')+
    p([[0,0],[16,0],[16,2],[9,1],[6,4],[3,2],[0,2]],'71991f')));
  return body+r(32,0,16,16,'427a17')+disk(40,8,6.89,'5a9318',8)+disk(40,8,3,'315422',7)+
    r(32,16,16,16,'e39212')+disk(40,24,6.6,'ffb916',8)+
    p([[56,64],[58,59],[63,56],[64,57],[60,60],[61,64]],'305715')+
    p([[57,64],[59,59],[63,57],[59.6,60],[59,64]],'64922b');
}
add('creepvine_seed',fruit,64,64,2);
add('crown_stone',k=>k.crop(k.r(0,0,128,128,'343731')+
  masks.crown_stone.map(([x,y])=>k.panel(x,y,6,7,'474a41',1)).join(''),...masks.crown_stone),128,128,1);
function chimney(k,name,c) {
  const {crop,r,disk,place,stone,shade}=k;
  const loose=name==='volcanic_vent',x=loose?17:5,y=loose?4:39;
  const rock=stone(c,24,15)+k.p([[0,6],[6,4],[10,6],[16,2],[16,5],[10,8],[6,6],[0,9]],
    name==='foam_rock'?'d1d4b4':'302c38',name==='foam_rock'?0.55:0.29);
  const shell=r(0,0,35,44,c)+place(1,1,16,16,rock)+place(1,18,16,16,rock)+
    place(18,1,16,16,rock)+place(18,18,16,16,rock);
  const lip=disk(x,y,4,shade(c,24),9)+disk(x,y,3.45,shade(c,-35),9)+
    disk(x,y,2.82,'211f23',8)+disk(x,y+0.4,2.31,'101016',8);
  return crop(shell+lip,...masks[name==='geothermal_deepslate'?'geothermal_vent':name]);
}
for(const [name,c] of [['geothermal_vent','757669'],['geothermal_deepslate','45424a'],['foam_rock','788352']]) {
  add('geothermal/'+name,k=>chimney(k,name,c),35,44,8);
}
add('volcanic_vent',k=>chimney(k,'volcanic_vent','72746a'),21,32,4);
// MagmaFlowSpriteSource allocates width frames for each of eight sprites per layer.
function magma(k,glow) {
  const {r,p,random,move,repeat,shade}=k;
  const roll=random(416);
  let holes='',crust='',heat=r(0,0,128,16,'ff962a');
  const widths=[[12,19,11,14,9,17,14,13,19],[17,11,17,14,21,10,13,16,9]];
  for(const [row,sizes] of widths.entries())for(const [i,width] of sizes.entries()) {
    const x=sizes.slice(0,i).reduce((a,b)=>a+b,row*7)+width/2,y=row*8+roll()*1.36;
    const h=width*0.44;
    const shape=[[-h,-1.44+roll()*2],[-h*0.55,-2.1-roll()*1.55],[h*0.43,-3.54+roll()*1.41],
      [h,-1.3+roll()*2],[h*0.71,1.51+roll()*1.61],[h*(roll()-0.48),2.6+roll()*0.81],[-h*0.8,1+roll()]];
    const local=f=>shape.map(([u,v])=>[u*f,v*f]);
    const c=shade('423339',roll()*19-9);
    const face=p(local(1),'511f20')+p(local(0.85),c)+p([shape[0],shape[1],shape[2],
      [h*0.24,-1.68],[-h*0.54,-1.38]],
      shade(c,29))+p([shape[3],shape[4],shape[5],[2,1.39]],shade(c,-22));
    for(const dx of [x-128,x,x+128])for(const dy of [y-16,y,y+16]) {
      if(dx < -13||dx>141||dy < -5||dy>21)continue;
      holes+='M'+shape.map(([a,b])=>[dx+a,dy+b].join(' ')).join('L')+'Z ';
      crust+=move(dx,dy,face);
      heat+=move(dx,dy,p(local(1.23),'ff5221')+p(local(1.08),'c53915'));
    }
  }
  return glow?k.crop(heat,k.box(0,0,128,16)+holes):heat+crust;
}
for(const glow of [true,false])add(glow?'magma_glow':'magma',k=>magma(k,glow),128,16,2,glow?'cutout':'opaque');
module.exports=recipes;
