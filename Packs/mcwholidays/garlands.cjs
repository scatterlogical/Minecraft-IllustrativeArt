'use strict';
const trio=['3268df','fad33c','e53932'];
function garland(k,colors,depth,bulbs,angle=0) {
  const at=x=>2.45+depth*(1-((x-8)/8)**2);
  let b=k.pen('M-1 1Q8 '+(2*depth+3.73)+' 17 1','35421d',1.3);
  for(let i=0;i<10;i++) {
    const x=7.63+(i%2?1:-1)*(0.29+1.58*Math.floor(i/2));
    const dx=x<8?-2.34:2.34;
    b+=k.sprig(x,at(x),dx,at(x+dx)-at(x),1.68,i%3?'4e762b':'679232',i);
  }
  b+=k.sprig(6,at(6),3.41,0.19,1.32,'48652c',11);
  if(bulbs)for(const [i,x] of [1.5,4.9,9.7,14.6].entries())b+=k.bauble(x,at(x)+i%2,0.61,'eada57',true);
  if(colors)for(const [i,x] of (colors.length===2?[2.77,13.23]:[2.72,7.86,13.28]).entries()) {
    b+=k.bauble(x,at(x)+1.03,i===1?1.91:1.72,colors[i]);
  }
  return k.spin(angle,8,8,b);
}
function wreath(k,small) {
  const b=k.repeat(15,i=>k.spin(i*24,8,8,k.sprig(5.82,3.18,4.49,-0.5,2.31,i%3?'507428':'668c34',i)));
  const berries=k.repeat(7,i=>k.spin(i*360/7,8,8,k.bauble(8,2.59,0.62,'eced68',true)));
  return k.scale(small?0.79:1,small?0.79:1,k.move(small?1.93:0,small?3.5:0,b+berries));
}
function frost(k,kind,tall) {
  const {p,r,leaf,pen,repeat,random}=k;
  const y=tall?32:16,roll=random(412);
  if(kind==='fern') {
    const spine='M8 '+y+' Q11 '+y*0.65+' 6.4 1.42';
    const n=tall?12:6;
    return pen(spine,'8eb8ca',0.93)+pen(spine,'e4fcff',0.49)+repeat(n,i=>{
      const f=(i+0.5)/n,x=8+1.36*Math.sin(f*4.2),pos=y-y*f*0.79,w=7.32-4*f;
      return leaf(x,pos,-w+roll(),-3.04-roll()*2.3,1.63,'effcfd')+
        leaf(x,pos-0.65,w-roll(),-2.59-roll()*2.49,1.44,'d7f4fd');
    })+leaf(7.13,y*0.26,-1.1,-y*0.26,1.53,'e9fcfc');
  }
  return repeat(9,i=>{
    const x=4+i,w=(i-4)*0.94,h=4.7+roll()*(y-5);
    const c=[[x-1,y],[x+w*0.42-1.08,y-h*0.57],[x+w*0.91-0.65,y-h*0.72],[x+w,y-h],
      [x+w*0.93+0.56,y-h*0.64],[x+w*0.46+0.62,y-h*0.46],[x+0.85,y]];
    return p(c,i%2?'afdaec':'c5e9f4')+p([...c.slice(0,4),[x+w*0.39,y-h*0.54],[x-0.28,y]],'efffff');
  });
}
function icicle(k,heights) {
  const w=16/heights.length;
  return heights.map((h,i)=>{
    const x=w*i,dx=w*(i%2?0.56:0.37);
    return k.move(x,0,k.p([[0,0],[w,0],[w*0.88,h*0.5],[dx,h],[0.12*w,h*0.66]],'6ca8d8')+
      k.p([[0,0],[w*0.82,0],[w*0.62,h*0.31],[dx,h],[w*0.22,h*0.45]],'b2dcff')+
      k.p([[0,0],[w*0.37,0],[w*0.41,h*0.57],[0.17*w,h*0.29]],'effbff')+
      k.p([[dx,h*0.61],[0.74*w,h*0.22],[0.7*w,h*0.38]],'f1ffff'));
  }).join('');
}
function pine(k,amount) {
  const b=k.repeat(6,i=>k.sprig(15.8,i*3.15,-11-i*0.67,2.64,3.1,amount===2?'dfedf6':'234827',i));
  const snow=amount?k.repeat(4,i=>k.sprig(16,i*4,-10.5-i,1.34,2.08,'e5f8ff',i+7)):'';
  return k.crop(b+snow,'M7 0H16V16H0L3.9 8.6 2.31 8.7 5 4.8 4.65 3Z');
}
module.exports=(add,cut)=>{
  for(const [name,c] of Object.entries({red:'be5c34',yellow:'bca926',brown:'9c6341',orange:'d48431',
    mixed:'bb7030',snowy:'e4f8ff'})) {
    cut(name+'_oak_leaves',k=>k.tile('foliage',{form:'oak',seed:83,density:5,size:0.85,color:c,variation:57})+
      (name==='mixed'?k.tile('foliage',{seed:391,form:'oak',size:0.86,density:2,color:'d1a633'}):''));
  }
  const needles=(k,c)=>k.tile('foliage',{form:'spear',seed:341,density:6,size:0.87,color:c,variation:40});
  cut('spruce_leaves',k=>needles(k,'365032'));
  cut('snowy_spruce_leaves',k=>needles(k,'e1f5fb'));
  add('christmas_tree',k=>k.fill('15321d')+needles(k,'214322'));
  for(const [i,key] of ['pine','pine_snowy','pine_snow_covered'].entries())cut(key,k=>pine(k,i));
  for(const kind of ['grass','fern'])for(const part of ['','_bottom','_top']) {
    cut('snowy_'+kind+part,k=>k.move(0,part==='_bottom'?-16:0,frost(k,kind,!!part)));
  }
  for(const [suffix,sizes] of Object.entries({'':[5,9,6,11,3,5],_big:[12,16,11,14],_sharp:[3,6,16,5,1],
    _straight:[3,5,2,7,4,6,2,9],_thick:[5,9,16,11,6]}))cut('icicle'+suffix,k=>icicle(k,sizes));
  const colors={red:'ce2927',blue:'2e62d8',green:'17b849',yellow:'edcd17',purple:'8a26ba'};
  for(const [name,c] of Object.entries(colors))for(const n of [1,2]) {
    cut(name+'_garland_wall_deco_'+n,k=>garland(k,n===1?[c,c]:[c,c,c],n===1?5.6:6.43));
  }
  for(const i of [1,2]) {
    cut('colorful_garland_wall_deco_'+i,k=>garland(k,['d6242a',i===1?'8a1fba':'ffbd28','d6242a'],6.32));
    cut('bottom_garland_wall_deco_'+i,k=>k.move(2,0,k.scale(0.75,0.75,garland(k,null,6,false)))+
      (i===1?'':k.bauble(8,8.47,1.77,'f9d025',true)));
    cut('wreath_wall_deco_'+i,k=>wreath(k,i===2));
  }
  for(const fairy of [true,false])cut((fairy?'fairy_':'')+'garland_wall_deco',k=>garland(k,null,6.11,fairy));
  for(const vertical of [false,true])cut((vertical?'vertical':'horizontal')+'_garland_wall_deco',
    k=>k.spin(vertical?90:0,8,8,k.move(0,4.36,garland(k,trio,0.63,false))));
  cut('mistletoe',k=>k.pen('M8.7 0L8 4 5 10M8 4L9.4 10 12 13','5e462a',0.64)+
    k.sprig(8,2,-4.89,9.64,2.39,'597731')+k.sprig(8,3,5.13,10.5,2.34,'435d20',7)+
    k.leaf(9,7,-0.62,7.87,1.6,'678a3b')+k.bauble(8.16,4.45,1.07,'a8231a')+
    k.bauble(6.61,5.98,1.19,'d4221a')+k.bauble(10.67,7.84,1.24,'c82327'));
};
