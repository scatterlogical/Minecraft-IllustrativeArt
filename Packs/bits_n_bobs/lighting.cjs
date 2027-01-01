'use strict';
const {dyes,atlas}=require('./kit.cjs');

function lens(t,dye,on) {
  const {line,rail,shade,facet}=t;
  const enamel=t.dyes[dye];
  const glass=dye?shade(enamel,on?53:-9):on?'fff5be':'787884';
  const alpha=dye?(on?.9:.38):on?1:.27;
  let body=line(0,0,8,8,glass,alpha)+rail(0,8,1,8,'5e5051')+line(1,8,1,8,glass,alpha);
  for(let i=0;i<4;i++)body+=facet([[0,2*i+.2],[6,2*i],[8,2*i+.08],[8,2*i+.55],[0,2*i+.85]],
    shade(glass,on?53:43),on?.68:.34);
  body+=facet([[.43,2.84],[1.86,.64],[2.92,.55],[.59,3.68]],'fffce6',on?.8:.45)+
    facet([[.79,4.2],[3.27,.55],[3.8,.76],[1,4.66]],'fffce6',on?.79:.33)+
    facet([[5.66,7.3],[7.5,4.7],[7.27,6.12],[6.35,7.4]],'e2f6fa',.55);
  return body;
}

function headlight(t) {
  const {iron,rail,drum,plate,black,stud,hub,copper,box,window}=t;
  return rail(4,8,8,3,iron)+window(22,3,8,8,.82,'d98362')+window(11,15,9,8,.37,'995845')+
    rail(9,17,2,4,copper)+drum(20,15,4,8,iron)+rail(24,16,2,7,black)+rail(26,18,2,2,copper)+
    box(7,23,8,8,'726568')+plate(15,23,8,8,iron,iron)+hub(19,27,2.4,'867968')+
    plate(23,23,8,8,iron,iron)+stud(27,27,2.3,'867968');
}

function lamp(t,on) {
  const {plate,rail,rim,stud,hub,line,window,drum,facet,brass,iron,black}=t;
  const gold=on?'ddb665':brass;
  let body=drum(0,0,12,7,gold)+window(0,7,4,4,on?.61:.38,on?'fffbe4':'9ba7aa')+
    rail(9,7,3,14,iron)+plate(12,0,14,14,'242127',iron)+rail(12,14,14,3,gold)+
    plate(26,0,14,14,on?'ffe59c':'d19147',gold)+rail(18,20,6,2,iron)+rail(28,17,6,2,iron)+
    plate(26,19,10,5,black,iron)+rail(26,24,2,6,iron)+rail(34,24,2,6,iron)+rail(26,30,10,2,black)+
    rail(37,14,4,3,iron)+plate(36,17,6,6,black,iron)+stud(39,20,1.35,iron);
  if(on)body+=line(1,5.8,10,.54,'ffefab',.61)+line(1.7,4.6,8.7,.5,'fff5cf',.39);
  for(const x of [1,10])body+=line(x,0,.58,7,'ffdc89',.64);
  body+=hub(19,7,4.5,'383235')+facet([[28,7],[30,2],[36,2],[33,6]],'fff4b5',on?.78:.32)+rim(26,0,14,14,gold);
  return body;
}

function bulb(t,on) {
  const {rail,plate,window,iron,brass,black,line,facet}=t;
  const color=on?'fff1b5':'82787c',alpha=on?.94:.4;
  // Even the off model reads fittings from the on sheet.
  let body=window(0,0,6,8,alpha,color)+window(6,0,6,6,alpha,color)+
    plate(6,6,6,6,'372c2e',iron)+rail(0,8,6,3,black)+rail(1,11,4,2,iron)+plate(7,12,4,4,black,iron);
  for(const x of [12,20]) {
    for(const u of [2,5])body+=rail(x+u,0,1,x===12?9:8,iron);
    for(const v of [2,5])body+=rail(x,v,8,1,iron);
  }
  for(const u of [2,5]){
    body+=rail(20+u,8,1,1,iron)+rail(20+u,15,1,1,iron)+rail(20,u+8,1,1,iron)+rail(27,u+8,1,1,iron);
  }
  const glow=on?'fffbee':brass;
  body+=rail(12,8,8,1,iron)+line(14,11,1,5,glow)+line(16,11,1,5,glow)+line(14,11,3,1,glow)+
    facet([[14,12],[15.4,13],[17,12],[17,11.4],[15.6,12.1],[14,11.3]],glow);
  if(on)body+=window(6,16,6,8,.61,'fff8dc')+window(12,16,6,6,.61,'fff8dc');
  return body;
}

function tube(t) {
  const {rail,plate,stud,hub,iron,window,black,copper}=t;
  const trim='684939';
  return window(1,0,10,13,.37,'93534e')+window(12,1,10,10,.37,'93534e')+rail(1,10,3,1,trim)+
    rail(8,10,3,1,trim)+rail(3,10,1,3,trim)+rail(8,10,1,3,trim)+rail(0,13,12,3,trim)+
    rail(14,13,1,2,copper)+plate(3,16,12,12,trim,trim)+rail(1,20,16,4,trim)+hub(9,22,4.8,'543830')+
    rail(0,28,16,4,trim)+rail(17,12,8,1,copper)+rail(17,13,1,5,trim)+rail(24,13,1,5,trim)+
    rail(17,18,8,1,trim)+rail(19,19,1,7,black)+rail(22,19,1,7,black)+
    rail(29,0,3,3,trim)+rail(29,13,3,3,trim)+rail(26,16,6,16,trim)+stud(29,18,1,iron);
}
function board(t) {
  const {line,rail,stud,facet,iron}=t;
  const trim='624036',glass='965651';
  let body='';
  // Each row is sampled by different edge and middle models. Keep continuous broad glass through the joins.
  for(const [y,height]of [[0,16],[19,38]]) {
    for(const [x,w]of [[1,14],[17,46]])body+=line(x,y,w,height,glass,.38);
    for(const x of [0,14,16,62])body+=rail(x,y+5,2,height-4,trim);
    for(const x of [1,15,17,63])body+=stud(x,y+6,.68,iron)+stud(x,y+height-.6,.65,iron);
    for(const x of [2,11,18,59]) {
      const side=x===2||x===18?x+2:x;
      body+=rail(x,y+height-3,3,1,trim)+rail(side,y+height-2,1,2,trim);
    }
    for(const x of [2,18,33,49])body+=facet([[x,y+9],[x+6,y+.5],[x+7,y+.5],[x,y+10]],'ffbaa5',.17);
  }
  for(const y of [16,57])body+=rail(0,y,64,3,trim)+line(0,y+.8,64,.24,'d5a682',.54);
  return body+rail(0,60,2,3,trim)+rail(2,60,26,2,trim);
}
module.exports=add=>{
  for(const on of [false,true]) {
    const ext=on?'_on':'';
    atlas(add,'brass_lamp'+ext,64,t=>lamp(t,on),'translucent');
    atlas(add,'lightbulb'+ext,32,t=>bulb(t,on),'translucent');
    for(const dye of [null,...dyes]) {
      const name='headlight/headlight_'+(on?'on':'off')+(dye?'_'+dye:'');
      atlas(add,name,16,t=>lens(t,dye,on),on&&!dye?'cutout':'translucent');
    }
  }
  atlas(add,'headlight/headlight',32,headlight,'translucent');
  atlas(add,'nixie/large_nixie_tube',32,tube,'translucent');
  atlas(add,'nixie/nixie_board',64,board,'translucent');
};
