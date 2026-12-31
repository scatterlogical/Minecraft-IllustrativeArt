const {polygon,rectangle,shade,turn,bevel}=require('./core.cjs');
const {compose,fill}=require('./surface.cjs');
const frame=require('./frame.cjs');
const rock=require('./rock.cjs');
module.exports=function glass({color='91cbdc',trim='9d956f',width=7,opacity=0,shine=0,
  glazing='clear',edges=[true,true,true,true],seed=19}={}) {
  const pane=glazing==='frost'?rock({color,depth:22,seed,openPlanes:false,gap:0.08}):fill(color);
  let body=compose({body:pane,opacity})+polygon([[0,63],[63,0],[95,0],[0,95]],'fffafa',shine)+
    polygon([[63,128],[128,63],[128,95],[95,128]],'fffafa',shine)+
    polygon([[0,12],[12,0],[26,0],[0,26]],'ffffff',shine*0.65)+
    polygon([[12,128],[128,12],[128,26],[26,128]],'ffffff',shine*0.65);
  if(glazing==='leaded') for(let i=0;i<4;i++) {
    body+=turn(i*90,polygon([[0,60],[60,0],[68,0],[0,68]],trim)+
      polygon([[0,61],[61,0],[63,0],[0,63]],shade(trim,42)));
  }
  if(glazing==='stained'||glazing==='frost') return body;
  if(glazing==='armoured') return frame({fill:body,trim,edges,width,plates:width*2,color:shade(trim,-20)});
  for(let i=0;i<4;i++) if(edges[i]) {
    body+=turn(i*90,rectangle(0,0,128,width,shade(trim,-34))+rectangle(0,0,128,2,trim)+
      (edges[(i+3)%4]?bevel(0,0,width+2,width+2,0,2,'aeaa9f'): ''));
  }
  return body;
};
