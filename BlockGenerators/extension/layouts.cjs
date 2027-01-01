const connected=require('../connected.cjs');
// Bits clockwise N E S W NE SE SW NW. Empty slots must stay transparent.
// Create AllCTTypes, Fusion layout handlers and Athena CtmUtils.
const layouts={
  Create:[8,8,[0,1,4,5,,,,,8,9,12,13,137,76,,,2,3,6,7,19,38,,,10,11,14,15,31,143,159,,
    77,141,205,79,95,207,223,,39,23,55,47,63,175,191,,139,27,155,111,127,239,255,,78,46,110]],
  Full:[8,6,[0,2,10,8,6,12,7,14,4,38,110,76,3,9,11,13,5,55,255,205,23,46,39,78,
    1,19,155,137,139,77,27,141,95,15,63,111,47,79,223,191,175,,159,207,31,143,239,127]],
  Simple:[4,4,[0,15,4,8,10,5,2,1,7,14,6,12,11,13,3,9].map(mask=>mask|240)],
  Vertical:[1,4,[0,4,5,1]], Horizontal:[4,1,[0,2,10,8]],
  Athena:[5,1,[0,255,15,5,10]], Pieced:[5,1,[0,255,5,10,15]]
};
const pieces=['particle','empty','center','vertical','horizontal'];
function connectedTile(options,mask) {
  const flags=Array.from({length:8},(_,i)=>!!(mask>>i&1));
  return connected({...options,joins:flags.slice(0,4),diagonals:flags.slice(4)});
}
function atlas(options) {
  const [columns,rows,masks]=layouts[options.layout];
  return Array.from({length:rows},(_,y)=>Array.from({length:columns},(_,x)=>{
    const mask=masks[y*columns+x];
    return mask===undefined?'':connectedTile(options,mask);
  }));
}
function neighbours(options,pattern) {
  const has=(x,y)=>pattern[y]?.[x]==='1';
  const [columns,,masks]=layouts[options.layout];
  const cells=atlas(options).flat();
  return pattern.map((line,y)=>Array.from(line,(_,x)=>{
    if(!has(x,y)) return '';
    const {joins,diagonals}=connected.neighbourhood(has,x,y);
    let mask=joins.reduce((n,v,i)=>n+(v<<i),0);
    if(options.layout==='Vertical') mask&=5;
    if(options.layout==='Horizontal') mask&=10;
    if(options.layout==='Simple') mask|=240;
    else diagonals.forEach((v,i)=>{
      if(v&&joins[i]&&joins[(i+1)%4]) mask|=16<<i;
    });
    if(columns===5) return [0,1,2,3].map(i=>{
      const sides=(1<<i)|(1<<((i+1)%4));
      const part=(mask&sides)===sides?(mask&(16<<i)?255:15):mask&sides&5?5:mask&sides?10:0;
      const u=i<2?64:0,v=i===1||i===2?64:0;
      return '<svg x="'+u+'" y="'+v+'" width="64" height="64" viewBox="'+u+' '+v+' 64 64">'+
        cells[masks.indexOf(part)]+'</svg>';
    }).join('');
    return cells[masks.indexOf(mask)];
  }));
}
module.exports={atlas,neighbours,layouts,pieces};
