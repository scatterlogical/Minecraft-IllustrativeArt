'use strict';
// Bits mark openings in a face viewed from outside. Retain small corner clips on fully joined glass.
module.exports=function sealedGlass(use,{open,metal,stripes=false,shine='dcedfa',width=7}) {
  const {rectangle,polygon,turn,shade}=use('core');
  const {repeat,band}=use('decor/instruments');
  const {bolt}=use('hardware');
  const warning=repeat(4,i=>{
    const x=18+i*27;
    return polygon([[x,0],[x+7,0],[x+1,width+3],[x-6,width+3]],'e9c944');
  });
  const side=band(metal,width)+(stripes?warning:'');
  const rim=[1,8,2,4].map((bit,i)=>open&bit?'':turn(90*i,side)).join('');
  const clip=polygon([[0,0],[10,0],[8,6],[4,9],[0,10]],shade(metal,-19))+bolt(3,3,3,metal);
  const latch=rectangle(0,0,6,6,shade(metal,-21))+polygon([[0,0],[5,0],[1,4],[0,4]],metal);
  const catches=[5,9,10,6].map((mask,i)=>turn(90*i,(open&mask)===mask?latch:clip)).join('');
  const glints=polygon([[33,53],[57,29],[65,29],[33,61]],shine,.71)+
    polygon([[68,85],[85,68],[91,68],[70,89]],shine,.48);
  return rim+catches+glints;
};
