'use strict';
// Create 6.0.10 AllCTTypes.OMNIDIRECTIONAL, clockwise from the top edge.
function address([n,e,s,w],[ne,se,sw,nw]) {
  const sides=n+e+s+w;
  let x=n+2*s,y=w+2*e;
  if(sides===4) {
    x+=ne+2*nw;
    y+=sw+2*se;
  }
  if(sides===3) {
    const [row,bits]=!e?[4,sw+2*nw]:!w?[5,se+2*ne]:!s?[6,nw+2*ne]:[7,sw+2*se];
    if(bits)return 8*row+bits-1;
  }
  if(sides===2&&(ne||se||sw||nw))x+=3;
  return x+y*8;
}
function layouts() {
  const tiles=new Map();
  for(let mask=0;mask<256;mask++) {
    const joins=[0,1,2,3].map(i=>(mask>>i)&1);
    const diagonals=joins.map((side,i)=>side&joins[(i+1)%4]&mask>>(4+i));
    const slot=address(joins,diagonals);
    const tile={joins,diagonals};
    if(tiles.has(slot)&&JSON.stringify(tiles.get(slot))!==JSON.stringify(tile))throw Error('Ambiguous slot '+slot);
    tiles.set(slot,tile);
  }
  if(tiles.size!==47)throw Error('Expected 47 distinct contexts');
  return tiles;
}
module.exports={address,layouts};
