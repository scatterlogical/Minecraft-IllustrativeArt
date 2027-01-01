const {rectangle,polygon,shade,bevel,turn,move}=require('./core.cjs');
const {fill,regular}=require('./surface.cjs');
const {disk,strap,bolt,corners}=require('./hardware.cjs');
const {damage}=require('./assembly.cjs');
module.exports=function lighting({fixture='lamp',mode='powered',color='65513a',trim='353137',
  accent='ffe970',depth=32,seed=33,emissive=false}={}) {
  const on=mode==='powered';
  const lamp=on?accent:shade(trim,-19);
  const metal=body=>emissive?body.replace(/#[0-9a-f]{6}/gi,'#000000'):body;
  let body=emissive?fill('000000'):'';
  const light=(x,y,w,h)=>{
    if(emissive) return rectangle(x,y,w,h,on?'ffffff':'000000');
    return bevel(x,y,w,h,0,Math.min(7,w/5,h/5),lamp,-depth)+
      polygon([[x+3,y+4],[x+w*0.82,y+6],[x+w*0.62,y+h*0.3],[x+w-3,y+h*0.42],
        [x+w*0.35,y+h-4],[x+4,y+h*0.54]],on?'fffce4':'ffffff',on?0.52:0.036);
  };
  if(fixture==='lantern') {
    body+=metal(disk(64,17,15,trim,8,depth)+disk(64,17,8,color,8,-depth)+
      bevel(24,26,80,96,9,6,trim,depth))+light(32,36,64,76);
    for(const angle of [-45,45]) body+=metal(move(0,10,turn(angle,strap(14,60,100,8,trim,depth))));
    for(const y of [28,106]) body+=metal(strap(17,y,94,12,color,depth));
  } else if(fixture==='ocean') {
    body+=light(0,0,128,128);
    if(!emissive) for(let i=0;i<3;i++) body+=polygon(regular(64,64,58-13*i,5,i*0.68),'ffffff',on?0.2:0.03);
    for(let i=0;i<4;i++) body+=metal(turn(i*90,polygon([[0,0],[40,0],[16,9],[29,29],[7,16],[0,40]],color)+
      polygon([[0,0],[13,10],[29,29],[9,15]],shade(trim,depth))));
  } else if(fixture==='bulb') {
    body+=metal(bevel(0,0,128,128,0,7,color,depth));
    for(let i=0;i<4;i++) body+=turn(i*90,metal(bevel(7,7,57,57,1,6,color,-depth))+light(14,14,43,43)+
      metal(bevel(10,10,18,18,2,4,color,depth)+polygon([[24,17],[34,32],[22,24]],shade(color,-depth))));
    body+=metal(bolt(64,64,8,trim));
  } else if(fixture==='beacon') {
    body+=metal(bevel(0,0,128,128,0,6,trim,depth)+disk(64,64,58,color,12,depth,7));
    if(emissive) body+=polygon(regular(64,64,46,10),on?'ffffff':'000000');
    else body+=disk(64,64,46,lamp,10,-depth,6)+disk(64,64,34,shade(lamp,on?25:2),5,depth,8);
    body+=metal(corners(color,6,11));
  } else {
    body+=metal(bevel(0,0,128,128,0,6,color,depth));
    const strip=fixture==='strip',count=strip?4:2;
    for(let i=0;i<count;i++) {
      const w=110/count,x=9+w*i;
      body+=light(x,9,w-5,110);
      if(!strip) for(let j=0;j<2;j++) for(const k of [0,1]) {
        const y=9+j*55;
        body+=metal(polygon([[x,y+55*k],[x+4,y+55*k],[x+w-5,y+55*(1-k)],[x+w-9,y+55*(1-k)]],color));
      }
    }
    body+=metal(corners(trim,7,9));
  }
  if(mode==='damaged') body+=metal(damage(seed,trim,depth));
  return body;
};
