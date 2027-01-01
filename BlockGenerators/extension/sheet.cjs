function sheet(rows,size=128) {
  const w=size*rows[0].length,h=size*rows.length;
  const tile=(body,x,y)=>'<svg x="'+x*size+'" y="'+y*size+'" width="'+size+'" height="'+size+
    '" overflow="hidden" viewBox="0 0 128 128">'+body+'</svg>';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'">'+
    rows.map((row,y)=>row.map((body,x)=>tile(body,x,y)).join('')).join('')+'</svg>';
}
module.exports=sheet;
