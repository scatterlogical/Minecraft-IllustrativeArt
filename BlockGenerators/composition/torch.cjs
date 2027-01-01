'use strict';

// A single sprite serves the held item, shaft, reflector, end grain and light.
// Keep every UV inside the silhouette. Some resource packs use extra islands for the top and bottom.
function models(namespace,standing,wall,key,{lightTop=4,mountRow=12}={}) {
  const texture=namespace+':'+key;
  const light=[7,lightTop,9,6],end=[7,12,9,14],guard=[6.5,5,9.5,8];
  const mount=[7,mountRow,9,Math.min(16,mountRow+2)];
  function fixture(hung) {
    const x=hung?1.2:8,y=hung?3.2:0;
    const elements=[];
    function piece(from,to,side,top,base,tilt) {
      const faces={};
      for(const name of ['north','south','east','west','up','down']) {
        const uv=name==='up'?top:name==='down'?base:side;
        faces[name]={texture:'#torch',uv};
      }
      const box={from,to,faces};
      if(tilt&&hung)box.rotation={axis:'z',angle:-22.5,origin:[x,y,8]};
      elements.push(box);
    }
    function band(bottom,top,r,uv,cap,foot) {
      piece([x-r,y+bottom,8-r],[x+r,y+top,8+r],uv,cap,foot,true);
    }
    band(0,8,0.88,[7,8,9,16],end,end);
    band(8,11,1.5,guard,light,end);
    band(7.35,8,1.25,[7,8,9,8.7],end,end);
    band(11,12,1,light,light,light);
    if(hung) {
      piece([0,6.5,6],[1,9.5,10],mount,mount,mount,false);
      piece([0.9,7,6.5],[4.7,7.9,9.5],mount,mount,mount,false);
    }
    return {parent:'minecraft:block/block',ambientocclusion:false,render_type:'minecraft:cutout',
      textures:{particle:texture,torch:texture},elements};
  }
  return {[standing]:fixture(false),[wall]:fixture(true)};
}
module.exports={models};
