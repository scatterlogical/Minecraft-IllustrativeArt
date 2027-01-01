const {turn,rectangle,polygon,shade}=require('./core.cjs');
const {bolt}=require('./hardware.cjs');
const {fill}=require('./surface.cjs');
const {material}=require('./layers.cjs');

// Neighbours run clockwise from north. A diagonal only matters between two connected sides.
function neighbourhood(has,x,y) {
  return {joins:[has(x,y-1),has(x+1,y),has(x,y+1),has(x-1,y)],
    diagonals:[has(x+1,y-1),has(x+1,y+1),has(x-1,y+1),has(x-1,y-1)]};
}
function connected({surface='window',color='938270',trim='635033',accent='e9e7d9',depth=25,width=9,
  joins=[false,false,false,false],diagonals=[true,true,true,true],seed=23}={}) {
  const glass=surface==='window'||surface==='smoke';
  let body=glass?'':surface==='plate'?fill(color):material(surface,color,seed);
  if(surface==='smoke') body+=rectangle(0,0,128,128,color,0.38);
  if(surface==='plate'||surface==='smoke') {
    for(let i=-1;i<=1;i++) {
      const x=i*128;
      body+=polygon([[x,128],[x+128,0],[x+163,0],[x+35,128]],'fffdec',0.08)+
        polygon([[x+41,128],[x+169,0],[x+181,0],[x+53,128]],'ffffff',0.05);
    }
  }
  const w=width;
  for(let i=0;i<4;i++) {
    const next=(i+1)%4;
    if(!joins[i]) {
      const tone=shade(trim,(i===0||i===3?1:-1)*depth*0.58);
      body+=turn(i*90,rectangle(0,0,128,w,tone)+rectangle(0,0,128,w*0.22,shade(tone,depth))+
        rectangle(0,w*0.7,128,w*0.3,shade(tone,-depth))+
        polygon([[28,w],[41,w*0.5],[47,w*0.75],[59,w]],shade(tone,-depth)));
    }
    if(joins[i]&&joins[next]&&!diagonals[i]) {
      body+=turn(i*90,polygon([[128-w,0],[128,0],[128,w],[128-w,w],[128-w*1.42,w*0.6]],trim)+
        polygon([[128-w,0],[128-w,0.72*w],[128,w],[128-w,w],[128-1.42*w,w*0.6]],shade(trim,depth)));
    }
  }
  for(let i=0;i<4;i++) if(!joins[i]&&!joins[(i+1)%4]) {
    body+=turn(i*90,rectangle(128-w,0,w,w,accent)+bolt(128-w/2,w/2,w*0.45,accent));
  }
  return body;
}
connected.neighbourhood=neighbourhood;
connected.layout=function(params,rows) {
  const has=(x,y)=>rows[y]?.[x]==='1';
  return rows.map((row,y)=>Array.from(row,(_,x)=>has(x,y)?connected({...params,...neighbourhood(has,x,y)}):''));
};
module.exports=connected;
