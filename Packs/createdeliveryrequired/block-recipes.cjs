'use strict';
const entries=[];
for(const [name,metal,trim,glass] of [
  ['contractor','685543','e2ad62','302518'],['price_creative','682056','d35cc1','381435'],
  ['market','41414f','999989','28272b'],['p2p_terminal','474e58','97a6b8','25313a'],
  ['p2p_link','444b55','93a4b3','27303b']
]){
  const desk=name==='contractor'||name==='price_creative',link=name==='p2p_link';
  for(const face of ['back','front','side','top',...(desk?[]:['bottom'])]){
    entries.push({key:'block/'+name+'_'+face,composition:true,alpha:'opaque',draw(ctx){
      const k=ctx.use('seasonal')(ctx);
      const {fill,panel,p,pen,repeat,spin,disk,bauble,shade,gleam,crop,atlas}=k;
      const dark=shade(metal,-35),steel=shade(trim,-29);
      const corners=c=>repeat(4,i=>spin(i*90,8,8,bauble(1.23,1.23,.67,c)));
      const casing=c=>fill(dark)+panel(0,0,16,16,c,.56);
      const slot=(x,y,w,h)=>panel(x,y,w,h,dark,.41,-31)+panel(x+.37,y+.41,w-.74,h-.82,glass,.19,-15);
      const grate=()=>slot(1.36,1.57,13.28,8.6)+crop(repeat(9,i=>
        pen('M'+(i*3.5-8)+' 1l9 10m-9 0l9 -10',steel,.39)),[2,2,12,7.6]);
      const controls=()=>panel(.38,11.27,15.24,4.32,metal,.41)+bauble(2.15,13.45,.95,'b03528')+
        slot(8,12.49,4.2,2)+panel(12.8,12.32,1.55,2.2,steel,.28);
      function beacon(){
        return spin(45,8,8,panel(3.71,3.71,8.58,8.58,steel,.75)+panel(5.24,5.24,5.52,5.52,metal,.41))+
          disk(8,8,2.08,dark,8)+bauble(8,8,1.61,'36bcca',true);
      }
      let body=casing(metal);
      if(face==='front'){
        body+=panel(.3,.36,15.4,11.52,desk?trim:metal,.68)+slot(1.45,1.46,13.1,9.2)+
          gleam(2.1,2.24,8.2,7.55,.069)+gleam(6.6,2.24,6,7.55,.039)+controls();
        if(link)body=casing(steel)+slot(1,1,14,14)+beacon();
      }else if(face==='back'){
        body=casing(desk?metal:trim)+(link?repeat(2,i=>slot(2,2.25+6.4*i,12,5.2)+
          repeat(2,j=>bauble(3.2+9.6*j,4.85+6.4*i,.7,trim))):grate()+panel(.38,11.27,15.24,4.32,metal,.41)+
          repeat(3,i=>slot(1.27+4.71*i,12.4,4,2.2)));
      }else if(face==='bottom'){
        body=casing(dark)+repeat(4,i=>panel(1.25+3.51*i,.7,2.94,14.6,metal,.45))+
          panel(.3,7,15.4,2,metal,.32);
      }else if(face==='side'){
        if(desk)body+=grate()+panel(.36,11.3,10,4.32,metal,.41)+slot(1.5,12.5,6,2)+
          panel(9,0,7,16,trim,.66)+slot(11,1.3,3,13.4)+
          panel(11.55,2.07,1.9,11.86,steel,.34);
        else if(link)body+=repeat(5,i=>panel(1.17+i*2.87,1.25,2.19,13.5,steel,.36))+
          panel(0,6.24,16,3.52,metal,.46)+corners(trim);
        else body+=repeat(4,i=>slot(2,2+i*2.78,12,2.21))+
          p([[0,0],[2,0],[3,5.8],[9.7,12.25],[9.7,16],[0,16]],steel)+
          pen('M1 0L2 6.4 8.7 13 8.7 16',trim,.63)+bauble(2.1,13.91,1.1,trim);
      }else if(link)body+=panel(1,1,14,14,steel,.7)+slot(2.3,2.3,11.4,11.4)+beacon();
      else body+=panel(0,0,16,4,desk?metal:steel,.42)+panel(0,4,16,12,desk?trim:metal,.72)+
        gleam(2,5,9,10,.08)+corners(trim);
      return atlas(body);
    }});
  }
}
module.exports=entries;
