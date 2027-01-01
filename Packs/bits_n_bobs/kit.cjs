'use strict';
const {parts}=require('../create/parts.cjs');
const dyes=['black','blue','brown','cyan','gray','green','light_blue','light_gray','lime',
  'magenta','orange','pink','purple','red','white','yellow'];

function tools(ctx) {
  const kit=parts(ctx);
  const opacity=(alpha,body)=>'<g opacity="'+alpha+'">'+body+'</g>';
  const stroke=(path,color,width,alpha=1)=>'<path fill="none" stroke="#'+color+'" stroke-width="'+8*width+
    '" opacity="'+alpha+'" stroke-linejoin="bevel" d="'+path+'"/>';
  const clipRegion=(x,y,w,h,body)=>kit.clip(x*8,y*8,w*8,h*8,body);
  const window=(x,y,w,h,alpha,color='afdcde')=>kit.line(x,y,w,h,color,alpha)+
    kit.facet([[x+w*.07,y+h*.32],[x+w*.23,y+h*.07],[x+w*.29,y+h*.09],[x+w*.12,y+h*.36]],'ecfffc',.48)+
    kit.facet([[x+w*.15,y+h*.4],[x+w*.34,y+h*.09],[x+w*.44,y+h*.08],[x+w*.19,y+h*.38]],'dffbfc',.55);
  return {...kit,opacity,stroke,clipRegion,window};
}
function atlas(add,key,size,draw,alpha='cutout') {
  add(key,ctx=>({w:8*size,body:draw(tools(ctx),ctx)}),alpha);
}
module.exports={tools,dyes,atlas};
