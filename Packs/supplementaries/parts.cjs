'use strict';
// Author in model units. Keep the larger entity-model atlases at the same density as block faces.
module.exports=function parts({use,sheet}) {
  const {group,turn,move,shade,polygon,rectangle,bevel,spiral,random}=use('core');
  const {regular,path,compose,trim,tau}=use('surface');
  const {disk,bolt,tube,strap,outline}=use('hardware');
  const repeat=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('');
  const fit=(x,y,w,h,body)=>move(x,y,group('scale('+w/128+' '+h/128+')',body));
  const fit16=body=>fit(0,0,16,16,body);
  const fill=color=>rectangle(0,0,16,16,color);
  const tile=(name,options)=>fit16(use(name)(options));
  const timber=(color,boards=3,seed=38)=>tile('timber',{color,boards,seed,depth:17,grain:2});
  const stone=(color,depth=13,count=12)=>tile('rock',{color,depth,count,seed:43});
  const band=(x,y,w,h,color,depth=30)=>fit(x,y,w,h,strap(0,0,128,128,color,depth));
  const edge=(color,width=1,depth=28)=>fit16(trim({color,width:width*8,depth}));
  const panel=(x,y,w,h,color,r=0.4,lip=0.28,depth=30)=>
    bevel(x,y,w,h,r,Math.min(lip,0.45*w,0.45*h),color,depth);
  const spin=(angle,x,y,body)=>group('rotate('+angle+' '+x+' '+y+')',body);
  const box=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z';
  const crop=(body,...masks)=>compose({body,mask:masks.map(m=>typeof m==='string'?m:box(...m)).join(' ')});
  const line=(d,color,width,opacity=1)=>'<path fill="none" stroke="#'+color+'" stroke-width="'+width+
    '" opacity="'+opacity+'" stroke-linejoin="bevel" d="'+d+'"/>';
  const spiralAt=(x,y,r,c)=>spiral(x,y,r,r,1.75,7,c);
  const gleam=(x,y,w,h)=>polygon([[x,y+h],[x+w*0.7,y],[x+w,y],[x+w*0.2,y+h]],'fffce3',0.26);
  const atlas=(body,w=16,h=16)=>({w:w*8,h:h*8,body:group('scale(8)',body)});
  const animate=(n,frametime,draw,interpolate=false,w=16)=>{
    const animation={frametime,frames:[],...(interpolate?{interpolate}:{})};
    const result=sheet(Array.from({length:n},(_,i)=>[fit(0,0,16384/w,16384/w,draw(i))]));
    const side=8*w;
    return {body:group('scale('+w/16+')',result.body),w:side,h:n*side,mcmeta:{animation}};
  };
  return {use,group,move,shade,p:polygon,r:rectangle,spiralAt,random,regular,path,compose,tau,disk,bolt,
    tube,outline,repeat,fit,fit16,fill,tile,timber,stone,band,edge,panel,spin,box,crop,line,gleam,atlas,animate};
};
