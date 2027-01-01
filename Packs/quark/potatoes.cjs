'use strict';
const black='24212a',white='f6f2ea',violet='9452b0',pink='ed95be',red='c83239',blue='2676c5',yellow='f3d942';
const flags={
  ace:[black,'949197',white,violet],agender:[black,'aaa9ad',white,'b2e485',white,'aaa9ad',black],
  aro:['338348','a7cb61',white,'aaa9ad',black],bi:['d44b89','d44b89','955195',blue,blue],
  genderfluid:[pink,white,'b34ab6',black,blue],lesbian:['c74320','ed8d52',white,'cb6c95','a8276d'],
  pan:['e04e90',yellow,'49afe5'],pride:[red,'ea973f',yellow,'509750',blue,violet],
  trans:['6fc3e8',pink,white,pink,'6fc3e8'],wire:['f3e586',white,violet,black]
};
const colors={default:'dc9286',angry:'b45c47',tomato:'c73532',aureylian:'d04595',bob:'201b24',
  bosnia:'143f99',gray:'959598',halloween:'c58471',robo:'26202e',sus:'88b3bf'};
module.exports=function potato(ctx,name) {
  const {rectangle,polygon,bevel,shade,move}=ctx.use('core');
  const {slots}=ctx.use('composition/workcase');
  const {disk,strap}=ctx.use('hardware');
  const stripe=flags[name],color=colors[name]??stripe?.[0];
  if(!color)throw Error('Unknown potato '+name);
  let body=rectangle(0,0,128,128,color)+bevel(32,0,32,32,0,3,color)+
    bevel(64,0,32,32,0,3,stripe?.at(-1)??shade(color,-15));
  if(stripe)body+=stripe.map((c,i)=>rectangle(0,32+i*48/stripe.length,128,49/stripe.length,c)).join('');
  else body+=slots(4,i=>bevel(i*32,32,32,48,0,3,color,19));
  if(name==='bosnia')body+=polygon([[19,32],[65,32],[65,78]],yellow)+
    slots(5,i=>disk(17+i*10,35+i*10,2.2,white,5));
  if(name==='sus')return body+bevel(34,39,28,15,3,3,black)+strap(39,41,16,5,'bdeeff',17);
  if(name==='tomato')body+=slots(5,i=>polygon([[46,14],[34+6*i,3+i%2*24],[52,21]],'4f8538'));
  if(name==='robo')body+=slots(4,i=>strap(i*32,48,32,9,'7754a7',20));
  const angry=name==='angry'||name==='halloween';
  const ink=angry?'571c1a':name==='bob'?'f2b735':name==='robo'?'cea6f2':black;
  const face=slots(2,i=>disk(40+15*i,51,3.3,ink,5))+(angry?
    polygon([[39,47],[38,43],[48,48],[58,42],[57,47],[48,51]],ink)+strap(42,63,12,4,ink,18):
    polygon([[42,59],[47,63],[54,58],[53,63],[48,66],[44,65]],ink));
  return body+move(0,-1,face);
};
