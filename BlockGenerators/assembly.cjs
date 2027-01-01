const {polygon,shade,random}=require('./core.cjs');
const {regular}=require('./surface.cjs');
const {disk}=require('./hardware.cjs');

const palettes={
  steel:['85877f','484a49','d2c8a4'],copper:['c16a46','78402d','efb367'],brass:['b28a4e','60442b','efd089'],
  oak:['795531','422c19','bd985a'],spruce:['533b25','2d2118','997552'],slate:['53535a','292832','97939b'],
  ceramic:['d8d4c9','8d8171','e8b974'],verdigris:['518575','315247','dda160']
};
function palette(name) {
  const [color,trim,accent]=palettes[name];
  return {color,trim,accent};
}
const faces=['front','right','back','left','top','bottom'];
const modes=['idle','powered','damaged'];
const positions=['closed','open','damaged'];
function variants(draw,params,field,choices) {
  return Object.fromEntries(choices.map(choice=>[choice,draw({...params,[field]:choice})]));
}
function damage(seed,color,depth) {
  const roll=random(seed+529);
  let body='';
  for(let i=0;i<3;i++) {
    const x=20+roll()*67,y=13+roll()*68,w=7+roll()*15;
    const cut=[[x,y],[x+w*0.52,y+12],[x+w*0.36,y+13],[x+w,y+28],[x+w*0.16,y+12],[x+w*0.34,y+11]];
    body+=polygon(cut.map(([a,b])=>[a+2,b+1]),shade(color,depth),0.88)+polygon(cut,shade(color,-depth-36));
  }
  return body;
}
function signal(x,y,r,color,glow,active,depth) {
  return disk(x,y,r,color,5,-depth,0.25*r,Math.PI)+
    disk(x,y,r*0.74,active?glow:shade(glow,-118),5,depth,0.19*r,Math.PI)+
    polygon(regular(x-r*0.09,y-r*0.11,r*0.38,5,Math.PI),'fff6cb',active?0.52:0.08);
}
module.exports={palettes,palette,faces,modes,positions,variants,damage,signal};
