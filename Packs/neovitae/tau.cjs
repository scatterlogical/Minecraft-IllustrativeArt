'use strict';
// Growth follows a fixed pair of roots. Raise the same shoots at each age instead of rerolling a silhouette.
function shoot(t,x,y,angle,scale) {
  const shape=t.polygon([[0,0],[-3,-12],[4,-21],[18,-29],[26,-32],[21,-15],[10,-4]],'122f29')+
    t.polygon([[1,-3],[-1,-11],[7,-20],[22,-28],[15,-14]],'21533e')+
    t.polygon([[3,-9],[9,-20],[22,-27],[15,-20]],'497450');
  return t.move(x,y,t.group('rotate('+angle+') scale('+scale+')',shape));
}
function growth(t,age,strong) {
  const {polygon,ink,move,jewel,star}=t;
  const root=(path,width,lit=false)=>ink(path,'200c19',width+3)+ink(path,lit?'871c1d':'461a21',width)+
    move(-1,0,ink(path,lit?'c42b24':'68262a',width*.26));
  let body='';
  const lash=(x,y,s)=>polygon([[x-2,y],[x+s*13,y-8],[x+s*3,y+5]],'78928b')+
    polygon([[x-2,y],[x+s*13,y-8],[x,y+1]],'b9c6a9');
  if(strong&&age>=2) {
    const h=108-age*10;
    body+=root('M22 130L27 109 43 101 49 87 65 86 83 95 102 114 106 130',9);
    body+=root('M57 89L65 79 60 '+(h+15)+' 68 '+h,11,true);
    body+=move(58,h,shoot(t,-2,4,-83,.85)+shoot(t,8,5,11,.82));
    body+=lash(34,106,-1)+lash(91,104,1)+lash(60,76,-1);
    if(age>=6)body+=root('M38 '+(h+4)+'l10 -6 14 12 12 -7 10 -3 8 8',4,true)+
      jewel(38,h+4,7,'ce1b22')+jewel(92,h+8,8,'ad1a20');
    if(age>=4) {
      const r=5+4*(age-4);
      body+=jewel(66,h-4,r+3,'af2910',7)+jewel(66,h-5,r,age<6?'ec7819':'ffb726',7);
      if(age>=6)body+=star(61,h-11,6,'fffbc1');
    }
  } else {
    for(const [index,x] of [22,62,100].entries()) {
      const lean=index===2?-1:1;
      const y=116-age*(index===1?12:10);
      const points=[[x,132],[x+lean*4,126-age*5],[x-lean*5,y+age*3],[x+lean*2,y]];
      body+=root('M'+points.map(p=>p.join(' ')).join('L'),7,strong);
      if(age>0)body+=lash(x+lean*2,124-age*4,index%2?1:-1);
      if(age>1)body+=shoot(t,x,y+3,index%2?16:-76,Math.min(.78,age*.14));
      if(age>3)body+=shoot(t,x,y+11,index%2?-75:12,.48)+lash(x,y+27,lean);
      if(age>=5)body+=root('M'+x+' '+(y+9)+'l'+lean*9+' 9',3)+
        jewel(x+lean*9,y+18,age===5?4:age===6?6:10,age===5?'852224':'e62e27',7);
      if(age===7)body+=star(x+lean*9-4,y+14,3,'fff9b0');
    }
  }
  return body;
}
module.exports=add=>{
  for(const strong of [false,true]) {
    const name=(strong?'strong':'weak')+'_tau';
    for(let stage=strong?2:1;stage<=8;stage++)add(name+'_'+stage,t=>growth(t,stage-1,strong),'cutout');
    add(name,t=>growth(t,strong?1:0,strong),'cutout');
  }
};
