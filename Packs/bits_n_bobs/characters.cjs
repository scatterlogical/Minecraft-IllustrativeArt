'use strict';
// TextBlockSubAtlas uses a 16 by 16 grid and samples a 12-unit quad twice, with a half-unit shadow.
// The face is drawn as white wire. The block renderer colours it using the selected dye.
const upper=[
  'M4 14V4L6 2H10L12 4V14M4 8H12','M4 14V2H10L12 4V6L10 8H4M10 8L12 10V12L10 14H4',
  'M12 5V4L10 2H6L4 4V12L6 14H10L12 12V11','M4 14V2H9L12 5V11L9 14Z',
  'M12 2H4V14H12M4 8H10','M12 2H4V14M4 8H10','M12 4L10 2H6L4 4V12L6 14H12V8H9',
  'M4 2V14M12 2V14M4 8H12','M5 2H11M8 2V14M5 14H11','M6 2H12M10 2V12L8 14H6L4 12V10',
  'M4 2V14M12 2L4 9M7 7L12 14','M4 2V14H12','M3 14V2L8 8L13 2V14','M4 14V2L12 14V2',
  'M6 2H10L12 4V12L10 14H6L4 12V4Z','M4 14V2H10L12 4V7L10 9H4',
  'M6 2H10L12 4V11L10 13H6L4 11V4ZM9 10L13 14','M4 14V2H10L12 4V6L10 8H4M8 8L12 14',
  'M12 4L10 2H6L4 4V6L6 8H10L12 10V12L10 14H6L4 12','M3 2H13M8 2V14',
  'M4 2V12L6 14H10L12 12V2','M3 2L7 14H9L13 2','M3 2V14L8 9L13 14V2',
  'M4 2L12 14M12 2L4 14','M3 2L8 8L13 2M8 8V14','M4 2H12L4 14H12'
];
const lower=[
  'M11 6V12L12 13M11 7L9 6H6L5 7V12L6 13H9L11 11','M5 2V13H10L12 11V8L10 6H8L5 8',
  'M11 7L10 6H6L5 7V12L6 13H10L11 12','M11 2V13H6L4 11V8L6 6H8L11 8',
  'M11 12L10 13H6L5 12V7L6 6H10L11 7V9H5','M7 13V4L9 2H11M5 6H10',
  'M11 6V13L10 14H6M11 7L10 6H6L5 7V10L6 11H10L11 10','M5 2V13M5 8L7 6H10L11 7V13',
  'M7 6H8V13H10M8 2V3','M7 6H9V13L8 14H5M9 2V3','M5 2V13M11 6L5 10M8 8L12 13',
  'M7 2V12L8 13H9','M3 13V6H6L8 8V13M8 8L10 6H12L13 7V13','M5 13V6H9L11 8V13',
  'M6 6H10L11 7V12L10 13H6L5 12V7Z','M5 14V5H10L11 6V10L10 11H5',
  'M11 14V5H6L5 6V10L6 11H11','M5 13V6M5 8L7 6H11','M11 6H6L5 7V8L6 9H10L11 10V12L10 13H5',
  'M7 3V12L8 13H10M5 6H10','M5 6V12L6 13H9L11 11M11 6V13','M4 6L8 13L12 6',
  'M3 6L5 13L8 9L11 13L13 6','M5 6L11 13M11 6L5 13','M5 5V9L8 11L11 9M11 5V12L9 14H6','M5 6H11L5 13H11'
];
const extra=[
  'M5 5L8 2V14M5 14H11','M4 4L6 2H10L12 4V6L4 13V14H12','M4 2H10L12 4V6L10 8H7M10 8L12 10V12L10 14H4',
  'M10 14V2L3 10H13','M12 2H4V7H10L12 9V12L10 14H4','M11 2H7L4 5V12L6 14H10L12 12V9L10 7H6L4 9',
  'M4 2H12L6 14M6 8H11','M6 2H10L12 4V6L10 8H6L4 6V4ZM6 8L4 10V12L6 14H10L12 12V10L10 8',
  'M5 14H9L12 11V4L10 2H6L4 4V7L6 9H10L12 7','M6 2H10L12 4V12L10 14H6L4 12V4ZM6 11L10 5',
  'M10 2L7 5V11L10 14','M6 2L9 5V11L6 14','M9 11L7 14','M8 12V13',
  'M8 2V9M8 12V13','M4 5V4L6 2H10L12 4V6L8 9M8 12V13',
  'M7 2L5 14M11 2L9 14M3 6H13M3 10H13','M11 4H6L5 5V7L6 8H10L11 9V11L10 12H5M8 2V14',
  'M4 3H7V6H4ZM9 10H12V13H9ZM4 13L12 3','M4 2L12 14','M11 13H5L3 11V5L5 3H11L13 5V10H6V6H10V10',
  'M8 5V6M9 11L7 14','M8 5V6M8 11V12',
  // Keep the spare forward slash at the unaddressed end of the line.
  'M4 14L12 2'
];
function wire(path) {
  if(!path)return '';
  const line=(w,c)=>'<path stroke="#'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="bevel" '+
    'fill="none" d="'+path+'"/>';
  return '<g transform="scale(8)">'+line(1.22,'f7f4ee')+line(.64,'ffffff')+'</g>';
}

function special(t,index) {
  const {facet,line,round,stroke,stud}=t;
  const flag=colors=>colors.map((c,i)=>line(.5,1+i*14/colors.length,15,14/colors.length,c)).join('');
  if(index===0)return flag(['d70a65','d70a65','964d93','153fba','153fba']);
  if(index===1) {
    let body=flag(['df2235','ff9136','ffe049','54b845','2865c9','8b49bc']);
    for(const [i,color]of ['171323','8b5c35','63c5e7','f7a4c2','ffffff'].entries()) {
      const x=8.3-i*1.56;
      body+=facet([[.5,8-x],[.5+x,8],[.5,8+x]],color);
    }
    return body;
  }
  if(index===2)return flag(['67c0e7','ee9eb9','ffffff','ee9eb9','67c0e7']);
  if(index===16)return facet([[7,4],[3,2],[1,5],[2,13],[4,8],[4,5],[7,7]],'65cacf')+
    facet([[9,4],[13,2],[15,5],[14,13],[12,8],[12,5],[9,7]],'65cacf')+
    round(8,6,3.4,'cfeaea')+line(7,8,2,6,'685872')+line(6,5,4,.7,'425565');
  if(index===17)return round(8,9,5.5,'ffeac7')+facet([[2,7],[7,1],[12,2],[14,4],[10,4],[9,7]],'d34d42')+
    round(8,9,1.45,'ef4941')+round(5,8,.58,'205a8c')+round(11,8,.58,'205a8c')+
    stroke('M48 94L62 101L80 94','225789',.73)+stud(14,4,.9,'ffb34c');
  if(index===18)return facet([[1,5],[5,1],[15,1],[15,10],[10,15],[1,15]],'2464d9')+
    facet([[3,2],[14,1],[15,11]],'d75479')+line(2.6,2.6,10.8,10.8,'171526')+
    stroke('M34 38H57M45 38V73M34 73H57M87 38V70L73 73L68 66M34 91H67','ffffff',.79);
  if(index===19)return wire('M8 14L1.5 7V4L3 2H6L8 4L10 2H13L14.5 4V7Z');
  if(index===20)return round(8,8,7,'628dc0')+round(5,7,1,'24344d')+round(11,7,1,'24344d')+
    stroke('M29 92L51 80H76L99 92','23374e',1.2)+line(3,4,3,.6,'c4deef')+line(10,4,3,.6,'c4deef');
  return '';
}
module.exports=add=>add('nixie/text_atlas',ctx=>{
  const t=require('./kit.cjs').tools(ctx);
  return ctx.sheet(Array.from({length:16},(_,y)=>Array.from({length:16},(_,x)=>{
    if(y<6)return wire([upper,lower,extra][Math.floor(y/2)][x+16*(y%2)]);
    return special(t,(y-6)*16+x);
  })));
},'cutout');
