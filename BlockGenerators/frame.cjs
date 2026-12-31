const {shade,polygon,rectangle,turn,bevel}=require('./core.cjs');
const {stud}=require('./panel.cjs');
module.exports=function frame({fill='',color='644224',trim='999283',width=12,plates=24,
  edges=[true,true,true,true],brace=false,bolts=true,chipping=0.82}={}) {
  let body=fill;
  if(brace) for(const angle of [0,90]) {
    body+=turn(angle,polygon([[0,0],[16,0],[128,112],[128,128],[112,128],[0,16]],shade(color,-26))+
      polygon([[0,0],[14,0],[128,114],[128,128],[118,128],[0,10]],color)+
      polygon([[0,0],[12,0],[128,116],[128,120]],shade(color,23)));
  }
  for(let i=0;i<4;i++) if(edges[i]) {
    const w=width;
    const a=edges[(i+3)%4]?w:0,b=edges[(i+1)%4]?128-w:128;
    const rail=polygon([[0,0],[128,0],[b,w],[a,w]],color)+
      rectangle(0,0,128,2,shade(color,-29))+
      rectangle(a,w-3,b-a,3,shade(color,-34))+
      rectangle(a,2,b-a,2,shade(color,i===0||i===3?28:12));
    const x=[41,78,56,92][i];
    const notch=polygon([[x-18,w-2],[x-6,w-4],[x-2,w-w*0.82*chipping],
      [x+1,w-5],[x+14,w-3],[x+8,w-2]],shade(color,-34));
    body+=turn(i*90,rail+(chipping?notch:''));
  }
  const d=plates/2;
  [[d,d],[128-d,d],[128-d,128-d],[d,128-d]].forEach(([x,y],i)=>{
    if(!plates||!edges[i]||!edges[(i+3)%4]) return;
    body+=bevel(x-d,y-d,plates,plates,2,3,trim,38);
    if(bolts) body+=stud(x,y,d*0.44,trim);
  });
  return body;
};
