'use strict';
// Age is normalised to the source crop's final stage. Wild plants grow a narrower crown.
module.exports=function soybean(k,age,{wild=false,colour='578628',ripe='b5be46'}={}) {
  const {leaf,pen,shade,repeat,move,scale}=k;
  const height=1.91+12.65*Math.min(1,age*1.35);
  const crown=16-height,green=age===1?shade(colour,-8):colour;
  const stem='M8 16L7.64 '+(16-height*0.38)+'L8.43 '+(16-height*0.64)+'L7.83 '+(crown+Math.min(1.5,height*0.12));
  let body=pen(stem,shade(green,-37),0.61+age*0.56)+pen(stem,green,0.23+age*0.32);
  body+=repeat(2+2*Math.round(age*3),i=>{
    const sign=i%2?-1:1,t=Math.floor(i/2);
    const x=t===1?8.23:7.87,y=crown+height*(0.19+t*0.19)+i%2*0.41;
    const length=sign*(2.43+age*(t===1?3.6:2.1)-0.17*t);
    const end=y-0.41-0.12*height+0.35*(i%3);
    const branch='M'+x+' '+y+'l'+length*0.47+' '+(end-y);
    const tip=x+length*0.47;
    return pen(branch,shade(green,-30),0.44)+
      leaf(tip,end,length*0.58,(t===0?-0.53:1.1)+age*0.76,0.67+0.85*age,shade(green,(i*13)%31-12))+
      (age>0.46?leaf(tip,end,length*0.33,-1.83+i%3*0.37,0.83,shade(green,13)):'');
  });
  if(age>0.62)body+=repeat(2+2*Math.floor((age-0.62)*6),i=>{
    const sign=i%2?-1:1,t=Math.floor(i/2);
    const x=8+sign*(1.74+t*0.29),y=crown+3.37+t*3.1+(i%2)*0.44;
    const c=age===1?ripe:shade(colour,30);
    return pen('M8 '+(y+0.37)+'L'+x+' '+y,shade(green,-21),0.39)+
      leaf(x,y,sign*0.61,1.72+age,0.65,c)+k.disk(x+sign*0.24,y+1,0.31,shade(c,27),6);
  });
  return wild?move(2.4,0,scale(0.7,1,body)):body;
};
