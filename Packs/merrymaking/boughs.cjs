'use strict';
const berries='ba2423',gold='f9b828';
const colors=['ed3827','3365e3','e439b6','eda425','41cb51','26cfe2','f1db38'];
// Lamp anchors are shared between each visible bundle and the corresponding light-only quads.
const lamps={
  fence:[[13,1],[1,2],[4,3],[9,3],[12,4],[6,5]],
  gate:[[7,3],[5,4],[10,4],[11,6],[4,7],[5,9],[10,9]],
  wreath:[[7,2],[3,4],[12,4],[2,8],[13,8],[4,11],[11,12]],
  diagonal:[[7,20],[24,20],[3,17],[17,23],[11,22],[22,21],[15,23]],
  corner:[[9,0],[2,2],[7,3],[13,3],[4,5],[0,6],[10,6],[6,8],[2,9],[13,10],[4,12],[0,14],[6,15]],
  horiz:[[2,2],[7,3],[13,3],[4,5],[10,6],[6,7],[1,8],[12,8]],
  vert:[[4,0],[2,3],[5,4],[3,7],[4,9],[5,11],[2,13],[4,15]],
  large:[[1,1],[9,1],[4,4],[12,4],[8,8],[3,9],[13,10],[2,13],[9,13]],
  tree:[[15,0],[7,1],[1,2],[4,4],[9,4],[13,4],[1,7],[7,7],[3,9],[11,9],[8,11],[13,12],[2,13],[6,14],[11,14]]
};
function layer(k,layout,mix) {
  const size=layout==='large'?2:1;
  return lamps[layout].map(([x,y],i)=>k.bauble(x+size/2,y+size/2,size*0.55,
    mix?colors[i*3%colors.length]:'fff6b6',true)).join('');
}
function needles(k,variant=0,snow=false) {
  const density=[5,6,7][variant];
  // The miniature tree reuses this corner on its branch endcaps. Keep the rest of the foliage open.
  const ends=variant===2?k.r(0,0,3,3,snow?'96b7c2':'122e21'):'';
  return ends+k.tile('foliage',{form:'spear',seed:238+variant,color:snow?'d9f0f1':'2a5339',
    size:variant?0.84:0.74,density,bend:1.07,variation:45});
}
function wreath(k,fence) {
  // The lamp wreath shares the perimeter with four solid edges. Tuck extra sprigs behind the garland.
  let body=fence?'':k.repeat(4,i=>k.spin(90*i,8,8,
    k.r(2,2,12,3,'143c21')+k.sprig(5.89,4.81,-4.83,-3.59,1.87,i%2?'234d2e':'22532a',27+i)+
    k.sprig(8.24,3.33,5.98,-0.94,1.69,'205733',i+15)));
  body+=k.repeat(16,i=>k.spin(22.5*i,8,7.49,k.sprig(5.33,2.96,5,-0.53,2.32,i%2?'255b2e':'206238',i)));
  body+=k.repeat(6,i=>k.spin(60*i+29,8,7.49,k.bauble(8,2.43,0.58,berries)));
  body+=k.place(4.69,10.14,6.73,5.86,k.bow(berries));
  return fence?k.place(2.14,2.11,11.68,11.54,body):body;
}
function trim(k,vertical) {
  const b=k.repeat(8,i=>{
    const x=i*2+0.73;
    return k.sprig(x,2.16+1.1*Math.sin(x*0.53),i%2?1.51:-0.88,4.97+3.14*(i%3===0),2.41,
      i%3?'285c3c':'356b3e',i)+k.sprig(x,4.18,-1.09,-3.59,1.4,'224e30',i+3);
  });
  return vertical?k.spin(-90,8,8,b):b;
}
function swags(k,large) {
  const width=large?32:16,base=large?15.26:2.38,dip=large?7.06:2.82;
  const b=k.repeat(large?16:9,i=>{
    const t=i/(large?15:8),x=1.61+t*(width-3.22),y=base+Math.sin(Math.PI*t)*dip;
    return k.sprig(x,y,(0.45-t)*2.6,large?2.88:1.93,large?2.12:1.54,i%2?'326034':'295333',i);
  });
  return large?k.atlas(b,32):b;
}
module.exports=(add,cut)=>{
  cut('garland/garland_vertical',k=>trim(k,true));
  cut('garland/garland_horizontal',k=>trim(k,false));
  cut('garland/garland_diagonal',k=>swags(k,true));
  cut('garland/fence_garland',k=>swags(k,false));
  cut('garland/fence_wreath',k=>wreath(k,true));
  cut('garland/garland_bow',k=>k.place(4.74,4.13,5.49,7.22,k.bow(berries)));
  cut('wreath/wreath',k=>wreath(k,false));
  for(const mix of [true,false]) {
    const c=mix?'multi':'white',m=mix?'multi':'lights';
    cut('garland/fence_layer_'+c,k=>layer(k,'fence',mix));
    cut('garland/fence_wreath_'+m,k=>layer(k,'gate',mix));
    cut('garland/garland_diag_layer_'+c,k=>k.atlas(layer(k,'diagonal',mix),32));
    for(const name of ['corner','vert','horiz'])cut('garland/garland_'+m+'_layer_'+name,k=>layer(k,name,mix));
    cut('wreath/overlay/'+c,k=>layer(k,'wreath',mix));
    cut('wreath/wreath_'+c,k=>wreath(k,false)+layer(k,'wreath',mix));
    for(const large of [false,true]) {
      const prefix='leaves/leaves_'+(large?'large_':'')+c+'_';
      const lights=k=>layer(k,large?'large':'tree',mix);
      cut(prefix+'layer',lights);
      cut(prefix+'lights_spruce',k=>needles(k)+lights(k));
      if(!large)for(const snow of [false,true]) {
        cut(prefix+'lights_'+(snow?'snowy_':'')+'spruce_full',k=>needles(k,1,snow)+lights(k));
      }
    }
  }
  for(const snow of [false,true]) {
    cut('leaves/leaves_'+(snow?'snowy_':'')+'spruce_full',k=>needles(k,1,snow));
    cut('leaves/tree_leaves'+(snow?'_snowy':''),k=>needles(k,2,snow));
  }
  cut('leaves/leaves_spruce',k=>needles(k));
  cut('leaves/leaves_spruce_holly',k=>needles(k,1)+k.repeat(5,i=>k.bauble(2+i*3.1,4+i*7%10,0.67,berries)));
  add('leaves/spruce_log_snowy',k=>k.tile('timber',{bark:true,angle:90,boards:5,color:'9daeb1',depth:19}));
  add('deco/greenery',k=>k.r(0,0,16,16,'173523',250/255)+needles(k,0),'translucent');
  cut('deco/topper/bow',k=>k.move(0,1.2,k.scale(1,0.95,k.bow(berries))));
  cut('deco/topper/christmas_star',k=>k.star(7.64,9.69,7.14,gold,5,0.05)+k.star(7.51,9.53,3.5,'fff2ac'));
  for(const holly of [true,false])cut('sapling/'+(holly?'holly_sapling':'tiny_spruce'),k=>
    k.tube(7,7,2,9,'745030',18)+k.repeat(6,i=>{
      const dx=(i%2?-1:1)*(2.31+i*0.51);
      return k.sprig(8,1+i*1.78,dx,4.48,2.02,holly?'316521':'2e532b',i);
    })+(holly?k.repeat(5,i=>k.bauble(5.88+i%3*1.94,4+i*2.27,0.76,berries)):''));
  cut('deco/metal_ornaments',k=>[[7,2],[5,4],[9,4],[3,6],[7,6],[11,6],[5,8],[9,8]].map(([x,y],i)=>{
    const c=['dfe3e5',gold,'59982e','35cfca','c91b2b','bc25ad','f26a23','1b47ae'][i];
    return k.r(x,y,2,2,k.shade(c,-13))+k.bauble(x+1,y+1,1,c);
  }).join(''));
  for(const white of [false,true])cut('deco/ornaments'+(white?'_white':''),k=>{
    const slots=[[2,2],[8,2],[2,6],[8,6],[12,2],[1,11],[10,10]];
    return slots.slice(0,white?4:7).map(([x,y],i)=>k.bauble(x+1.5,y+1.5,1.5,
      (white?['4bb730',gold,'b42d1a','f9f8ff']:['34d719','bc1826','184bfd','fc9824',gold,'c228d8','30dece'])[i])
    ).join('');
  });
};
