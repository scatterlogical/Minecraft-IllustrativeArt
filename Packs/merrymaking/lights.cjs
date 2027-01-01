'use strict';
const {blue,green,red,yellow,white}={blue:'274ce1',green:'3ecc38',red:'ee3928',yellow:'efce31',white:'f9f2bf'};
const cyan='25dedc',pink='dc35be',orange='fb8a25';
const wire='1e5426',cord='dcddea',mix=[orange,red,green,blue,cyan,pink,yellow];
const cap='M-0.45 3.5H2.53L6.88 0.72 8.94 0.56 13.49 3.5H16.4';
const classic='M-0.5 9.49H1.48L4.63 7.48 6.16 7.82 10.61 10.52 11.91 10.4 15.23 9.49H16.5';
const small='M-0.5 1.29L2.21 3.57 4.45 4.3 6 3.48 8.41 1.47 10.3 3.1 12.54 4.31 14.66 3.12 16.53 1.36';
function strand(k,d,c=wire,w=0.84) {
  return k.pen(d,k.shade(c,-19),w)+k.move(0,-0.09,k.pen(d,k.shade(c,19),w*0.44));
}
function lamp(k,x,y,c,t=1,lead=2.8) {
  return k.move(x,y,k.scale(1,t,k.p([[-0.48,-lead],[0.47,-lead],[0.47,-0.8],[-0.48,-0.8]],wire)+
    k.panel(-0.91,-2.05,1.82,0.89,'9d7743',0.17)+k.scale(1,1.19,k.bauble(0,0,1.57,c,true))));
}
function mini(k,pattern,whiteOnly) {
  const horizontal=[[1.5,0.51],[8.4,0.62],[6.48,1.41],[10.48,1.6],[14.56,1.49],[2.63,2.53],
    [4.39,2.52],[12.48,2.47],[0.57,3.34],[8.36,3.55],[3.43,4.9],[6.8,4.89],[11.54,4.57],[14.73,4.65]];
  const top=[[1,2.1],[2.6,3.77],[4.43,1.33],[5.81,3.74],[6.42,0.64],[7.15,4.89],
    [8.42,0.83],[9.4,3.24],[10.67,1.47],[12.5,2.73],[13.33,5.01],[14.5,2.24],[15.5,4.15]];
  const points=pattern==='cap'?top:horizontal;
  let b=['wire','flat'].includes(pattern)?'':strand(k,pattern==='cap'?cap:small,wire,0.79);
  return b+points.map(([x,y],i)=>{
    const c=whiteOnly?white:mix[(i*3+1)%7];
    const anchor=pattern==='cap'?0.66+Math.min(3,Math.abs(x-8)*0.48):1.59;
    const line=Math.min(x%8,8-x%8)*0.68;
    const stem=k.pen('M'+x+' '+y+'V'+(pattern==='cap'?anchor:anchor+line),wire,0.47);
    return stem+k.bauble(x,y,0.6,c,true);
  }).join('');
}
// All 7 phases use the same axes, including the multi-sprite atlas sampled at 5-unit intervals.
const blink=[
  [0,1,3,3,3,1,0],[3,1,0,0,0,1,3],[2,3,2,1,0,1,2],[1,0,2,3,3,2,1]
];
function fairy(k,x,y,c,level,size) {
  const luminous=level>1;
  const halo=luminous?k.p(k.regular(0,0,1.96,8,0.37),c,level===3?0.53:0.31):'';
  return k.move(x,y,k.scale(size,size,halo+k.bauble(0,0,level===0?1.18:1.25,k.shade(c,[-88,-40,0,15][level]),
    luminous)+(level===3?k.star(0.21,-0.18,0.61,'fffbe7',4,0.1):'')));
}
function chain(k,n,flip) {
  const level=(flip?[0,1,3,3,3,1,0]:[3,1,1,0,1,1,3])[n];
  return k.repeat(7,i=>fairy(k,2+5*(i%3),2+5*Math.floor(i/3),mix[i],level,1));
}
module.exports=(add,cut)=>{
  const lit=(name,draw,metadata=false)=>cut('lights/'+name,k=>{
    const result=draw(k);
    if(!metadata)return result;
    const art=typeof result==='string'?k.atlas(result):result;
    return {...art,mcmeta:{animation:{frametime:12}}};
  });
  for(const [name,c] of Object.entries({blue,green,red,yellow,white})) {
    lit('icicle_bulbs_'+name,k=>fairy(k,8,8,c,3,3.05));
    const timing=c===white?[5,7,9,8]:[12,12];
    timing.forEach((frametime,index)=>{
      const steps=index===1&&c===white?[3,2,1,0,1,2,3]:blink[index];
      lit('icicle_bulbs_blink'+(index+1)+'_'+name,k=>k.animate(7,{frametime},
        i=>fairy(k,8,8,c,steps[i],3.05)));
    });
  }
  lit('icicle_lights_multi',k=>chain(k,0,false));
  for(const flip of [true,false])lit('twinkling_icicle_lights_multi'+(flip?'_opposite':''),
    k=>k.animate(7,{frametime:12},i=>chain(k,i,flip)));
  add('lights/white_wire',k=>k.tube(0,0,16,16,cord,13));
  add('lights/green_wire',k=>k.tube(0,0,16,16,wire,12));
  lit('white_wire_flat',k=>strand(k,'M-0.4 2.51H1.2L3.75 0.49H5.08L10.43 4.5H12.4L14.94 2.46H16.4 '+
    'M3.14 1.59L3.35 10.4M6.24 1.78V4.42M10.3 4.27L10.39 13.31M13.24 3.35V8.36',cord,0.69));
  lit('white_wire_cap_flat',k=>strand(k,'M-0.5 3.5L2.1 4.54 6.66 1.5H9.57L14 4.52 16.5 3.46 '+
    'M4.44 3.21V15M11.56 3V12',cord));
  lit('green_wire_flat',k=>strand(k,classic));
  lit('green_wire_cap_flat',k=>strand(k,cap));
  lit('mini_wire_flat',k=>strand(k,small));
  lit('white_bulbs',k=>[[8.5,3],[2.5,8],[13.5,8],[10.5,13]].map(([x,y])=>lamp(k,x,y,white)).join(''));
  const colors=[[red,green,yellow],[red,green,pink],[orange,cyan,yellow],[blue,yellow,cyan],[white,white,white]];
  colors.forEach(([left,right,mid],i)=>{
    const suffix=i===4?'white':'multi'+(i?'_'+i:'');
    lit('bulbs_flat_cap_'+suffix,k=>strand(k,cap)+lamp(k,2.52,6.18,left)+lamp(k,13.48,6.18,right),!i||i===4);
    lit('bulbs_flat_cap_top_'+suffix,k=>lamp(k,7.51,9.37,mid,-1,3.58),!i||i===4);
  });
  [[green,blue],[pink,yellow],[green,cyan],[red,cyan],[orange,blue],[white,white]].forEach(([top,bottom],i)=>{
    const name=i===5?'white':'multi'+(i||'');
    lit(name+'_bulbs_flat',k=>lamp(k,4.51,4.18,top,-1,3.74)+
      lamp(k,10.54,13.58,bottom,1,3.59),i<=1||i===5);
  });
  for(const plain of [true,false]) {
    const suffix=plain?'white':'multi';
    lit('mini_lights_cap_'+suffix,k=>mini(k,'cap',plain));
    lit(plain?'white_mini_flat':'multi_mini_flat',k=>mini(k,'flat',plain));
    for(const right of [true,false])lit((plain?'white_mini_flat_vertical':'mini_lights_vertical_multi')+
      (right?'_right':''),k=>k.spin(right?90:-90,8,8,mini(k,'string',plain)));
    lit('diagonal_lights_mini_'+suffix,k=>k.atlas(k.place(5,11,22,14,mini(k,'string',plain)),32));
  }
  lit('mini_lights_multi',k=>mini(k,'string',false));
  for(const i of [0,1,2])lit(['multi_lights_diagonal_turn','multi_lights_diagonal_turn_2',
    'white_lights_diagonal_turn'][i],k=>{
    const colors=i===0?[pink,yellow,red,green]:i===1?[orange,blue,green,cyan]:Array(4).fill(white);
    return k.atlas(strand(k,'M5 12L11.5 14.5 16.4 12.31 22.5 14.5 27.12 12',wire,1.05)+
      k.repeat(4,j=>lamp(k,6.53+5.2*j,j%2?16.7:10.22,colors[j],j%2?1:-1)),32);
  },i!==1);
};
