const {compose}=require('./surface.cjs');
const {random,shade,polygon,rectangle,facets,wrap,move}=require('./core.cjs');
module.exports=function masonry({seed=2,rows=2,columns=1,color='848182',mortar='4a4140',joint=2,
  edge=6,corner=5,stagger=0.5,weather=0,variation=12,depth=26,cracks=0,chipping=0.72,bend=0.76,bounded=false,
  openMortar=false}={}) {
  if(rows%2 && stagger!==0) throw Error('Staggered bonds require even rows');
  const roll=random(seed);
  const stone=random(seed+32);
  // An independently rendered backing, such as XyCraft's emissive cloud, shows through the joints.
  let body=openMortar?'':rectangle(0,0,128,128,mortar);
  const w=128/columns,h=128/rows;
  for(let row=0;row<rows;row++) for(let col=0;col<columns;col++) {
    const tone=shade(color,(stone()-0.5)*variation);
    const c=Math.min(corner,w/5,h/5);
    const gap=joint/2;
    const bow=()=>stone()*edge*bend*0.72;
    const outer=[[gap+c,gap],[w*(0.35+stone()*0.28),gap+bow()],[w-c-gap,gap],[w-gap,c+gap],
      [w-gap-bow(),h*0.52],[w-gap,h-c-gap],[w-c-gap,h-gap],[w*0.55,h-gap-bow()],[c+gap,h-gap],
      [gap,h-c-gap],[gap+bow(),h*0.46],[gap,c+gap]];
    const inner=outer.map(([x,y])=>[x+(1-2*x/w)*(edge+bow()),y+(1-2*y/h)*(edge+bow())]);
    let block=facets(outer,inner,tone,depth);
    // Extend the same light or shadow plane from a bevel into the face.
    for(const index of [0,6]) {
      const [x,y]=inner[index];
      const sign=index===0?1:-1;
      const reach=sign*(0.1+stone()*0.38)*w;
      const height=sign*chipping*h*(0.12+stone()*0.19);
      const lip=shade(tone,sign*depth*0.79);
      if(chipping && (rows===2 || stone()>0.37)) block+=polygon([
        [x,y-sign*2],[x+reach*1.5,y],[x+reach*0.72,y+height*0.25],
        [x+reach*0.58,y+height],[x+reach*0.46,y+height*0.24],[x+reach*0.14,y+height*0.38],
        [x,y+height*1.49]],lip,0.78);
    }
    if(roll()<cracks) {
      const x=w*(0.24+roll()*0.38);
      const direction=(row+col)%2?-1:1;
      const dx=direction*Math.min(1,w/72);
      const vertices=[[x,0],[x+dx*9,h*0.29],[x+dx*5,h*0.44],[x-dx*4,h*0.61],
        [x+dx*2,h*0.73],[x+dx*5,h]];
      const side=sign=>vertices.map(([u,v],i)=>[u+sign*[1.5,2.2,1.6,1.9,1.5,1.1][i],v]);
      const [a,b]=vertices[2];
      const fork=[[a,b],[a+dx*9,b+h*0.05],[a+dx*19,h*0.31],[a+dx*10,b+h*0.1],[a,b+2]];
      const dark=polygon(side(0).concat(side(-1.6).reverse()),mortar)+polygon(fork,mortar);
      const light=polygon(side(1.45).concat(side(-0.25).reverse()),shade(tone,depth*0.83));
      // Clip both lips in local coordinates before repeating a staggered block.
      const cut=compose({mask:'M'+outer.map(pair=>pair.join(' ')).join('L')+'Z',body:light+dark});
      // Define the mask once. Both halves of a brick crossing the edge reference the same local cut.
      const split=cut.indexOf('</defs>')+7;
      body+=cut.slice(0,split);
      block+=cut.slice(split);
    }
    if(weather) {
      const moss=shade('51673a',-10);
      const height=h*weather;
      block+=polygon([[0,0],[w,0],[w,7],[w*0.7,3],[w*0.38,7],[10,4],[4,height*0.64]],moss,0.93);
      block+=polygon([[0,h],[0,h-height*0.52],[9,h-8],[18,h-height*0.36],[15,h-6],
        [w*0.61,h-2],[w-6,h-6],[w,h-height*0.38],[w,h]],'536643',0.89);
      for(let k=0;k<3;k++) {
        const x=(0.12+roll()*0.72)*w;
        const length=(0.12+roll()*0.38)*height;
        block+=polygon([[x-10,1],[x+13,1],[x+3,6],[x-1,length],[x-4,6]],'50633a',0.86);
      }
    }
    const x=col*w+(row%2)*stagger*w;
    if(bounded) {
      // Positive rightward stagger. Only the last brick can straddle the horizontal cut.
      if(stagger<0||stagger>1) throw Error('Bounded masonry requires a stagger in [0,1]');
      if(x<128) body+=move(x,row*h,block);
      if(x+w>128) body+=move(x-128,row*h,block);
    } else body+=wrap(x,row*h,block,151);
  }
  return body;
};

