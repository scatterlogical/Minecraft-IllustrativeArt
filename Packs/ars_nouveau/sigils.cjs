'use strict';
const signs={
  rune:[[[35,47],[52,29],[82,32],[98,59],[77,93],[45,90],[27,65],[51,45],[79,58],[63,78],[49,67]]],
  abjuration:[[[62,19],[63,47],[86,34],[99,65],[81,93],[50,96],[29,70],[45,42],[53,67],[71,62],[68,79]]],
  air:[[[39,66],[24,46],[47,27],[81,29],[100,53],[79,70],[41,57],[32,78],[59,96],[89,82],[66,75]]],
  conjuration:[[[63,100],[62,41],[43,28],[26,40],[29,61],[47,65],[49,48]],
    [[62,52],[79,27],[99,38],[97,62],[79,66],[78,49]],[[46,97],[79,97]]],
  earth:[[[21,44],[42,27],[58,40],[53,54],[34,51]],[[106,43],[89,28],[73,39],[76,53],[94,50]],
    [[21,68],[53,67],[62,96],[74,68],[108,67]],[[24,69],[46,94]],[[102,71],[79,94]]],
  fire:[[[28,74],[34,43],[53,58],[73,20],[77,44],[95,39],[101,68],[79,98],[48,95],[45,80],[65,63],[76,74],
    [62,86,0.31]]],
  manipulation:[[[20,52],[29,76],[43,88],[45,24]],[[45,59],[91,56],[102,87],[79,103],[60,91],[65,74],[82,79]],
    [[62,56],[61,18]],[[80,56],[81,22]],[[97,53],[101,32]]],
  necromancy:[[[63,103],[22,55],[25,34],[42,24],[65,45],[82,26],[98,33],[106,51],[64,103]],
    [[51,58],[63,71],[75,57]]],
  water:[[[26,69],[34,44],[52,33],[83,32],[103,54],[95,74],[73,77],[64,64],[80,54,0.28]],
    [[20,82],[49,64],[56,85],[79,95],[98,85]]]
};
function sigil(ctx,key,i,t) {
  const {shade,bevel,polygon,group,turn,spiral,move,octagon}=ctx.use('core');
  const {fill,trim,regular,compose,ripples}=ctx.use('surface');
  const {carving,lit,carved}=ctx.use('ribbon');
  const {prism}=ctx.use('pilot/flux');
  const {ribbon,ring}=carving(246,0.48);
  const rays=(n,part)=>Array.from({length:n},(_,j)=>turn(360*j/n,part)).join('');
  const wave=t*2*Math.PI;
  if(key.startsWith('runes/')||key==='greater_rune_unpowered') {
    const large=key[0]==='g',ink=large?'41394c':'939393';
    const stroke=(nodes,w,closed=false)=>carved(ribbon(nodes,w,{closed}),ink,23);
    const border=large?ring(64,64,54,10,0.31):octagon(8,8,112,112,19);
    const inner=large?stroke(ring(64,64,32,8),7,true)+stroke(ring(64,64,13,5),10,true):
      signs[key.slice(11)||'rune'].map(line=>stroke(line,8)).join('');
    return stroke(border,6,true)+inner+rays(4,prism(10,11,7,ink,5));
  }
  if(key.startsWith('fire_')) {
    const offset=Number(key.at(-1))*2;
    let body='';
    for(let j=0;j<4;j++) {
      const x=[24,65,108,51][j],w=[27,39,23,26][j];
      const a=wave+j*1.4+offset,k=10*Math.cos(a),h=[84,105,71,63][j]+14*Math.sin(a);
      const flame=[[x-w,129],[x-w+4,127-h*0.39],[x+k-7,122-h*0.65],[x+k-9,126-h],
        [x+k+9,127-h*0.78],[x+10,126-h*0.46],[x+w,126-h*0.64],[x+w-2,126-h*0.31],[x+w+2,130]];
      for(const [s,c] of [[1,'a32e4b'],[0.8,'eb643b'],[0.48,'ffcd65'],[0.3,'fff5bd']]) {
        body+=polygon(flame.map(([u,v])=>[x+s*(u-x),130+(v-130)*s]),c);
      }
    }
    return body;
  }
  if(key.startsWith('spell_sensor')) {
    const dial=ribbon([[10,11],[24,20],[33,33],[64,34],[96,33]],5.2);
    const c=i===0?'ac64c2':shade('f09cff',-i*7);
    const spark=key==='spell_sensor'?'':prism([14,29,46,66,86][i],[14,30,33,34,34][i],6,'ffe2ff',5);
    return rays(4,lit(dial,'573557',c,22,0.7)+bevel(0,0,16,16,2,3,'eac865')+
      polygon([[16,1],[26,2],[16,16],[1,26],[1,15]],'fff2a9')+spark);
  }
  if(key.endsWith('_still')||['mana16','mana64','warp_portal'].includes(key)) {
    const portal=key==='warp_portal',potion=key==='potion_still';
    const color=potion?'d9d9d9':portal?'9e269c':'9856bf';
    const fluid=ctx.use('fluid')({color,glow:shade(color,31),depth:15,bubbles:5,phase:t,bend:1.2,bands:4});
    if(!portal)return fluid;
    return compose({body:fluid,opacity:0.62})+compose({body:
      turn(360*t,spiral(64,64,62,62,2.5,6,'ed5eee',0.1)),opacity:0.64});
  }
  if(key==='magebloom_block')return ctx.use('textile')({fabric:'wool',color:'8627ae',depth:24});
  if(/weave$/.test(key)) {
    const color={mirrorweave:'8d35b7',falseweave:'922bb5',ghostweave:'a348cc'}[key];
    const cloth=ctx.use('textile')({fabric:'canvas',density:4,color,depth:18});
    return cloth+trim({color,width:8,depth:23})+rays(4,spiral(25,25,18,18,1.52,6,shade(color,38),0.6));
  }
  if(key==='mage_block'||key==='mage_block_transparent') {
    const solid=key==='mage_block';
    const line=ribbon([[11,64],[12,28],[28,13],[59,12],[62,27],[36,30],[40,43],[47,41,0.1]],6);
    return (solid?ctx.use('rock')({color:'d9d9d9',depth:11}):'')+
      rays(4,carved(line,solid?'acacac':'c7c7c7',20)+prism(7,7,6,'e5e5e5'));
  }
  if(key==='source_gem_block') {
    const color='913bc9';
    return compose({opacity:217/255,body:ctx.use('cut')({color,width:11})+
      spiral(64,65,50,49,2.07,6,'682197',0.45)+spiral(64,60,50,49,2.07,6,'ba65ed',0.45)});
  }
  if(key.startsWith('source_gem_lamp')) {
    const on=key.endsWith('on'),tone=on?'cd79f8':'7939a8';
    const scroll=ribbon([[16,128],[16,35],[25,14],[47,18],[46,32],[36,29,0.37]],8);
    return fill('482056')+bevel(4,4,120,120,14,7,tone)+prism(64,64,49,on?'f7c5ff':'b24eeb',8)+
      rays(4,carved(scroll,'4c255c',27));
  }
  if(['spell_prism','spell_prism_target','void_prism'].includes(key)) {
    const dark=key==='void_prism',c=dark?'211732':'f4e9d5';
    const rim=trim({color:dark?'4b3b51':'817a74',width:11,depth:27});
    return ripples(c,dark?14:6,3,0.32)+rim+rays(4,polygon([[0,0],[25,0],[17,10],[0,24]],'e8bf5e'))+
      (key.endsWith('_target')?spiral(62,62,44,41,1.87,7,'ba9c6e',0.3):'');
  }
  if(key==='sky_block')return ctx.use('magic')({spell:'sigil',color:'7e238e',glow:'d871f2',width:7});
  throw Error('Unbound spell '+key);
}
module.exports=sigil;
