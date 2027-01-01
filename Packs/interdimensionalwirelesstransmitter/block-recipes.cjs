// Interdimensional Wireless Transmitter 0.1.5. The stick and two coloured collars are rotated 270 degrees.
// The paired crossed planes sample only the tips of the two fins. The four-unit crystal is a separate cube.
'use strict';
const root='block/interdimensional_wireless_transmitter/';
const entries=[{key:root+'base',alpha:'cutout',draw:c=>{
  const {rectangle,bevel}=c.use('core');
  const foot=rectangle(0,0,8,16,'151624')+bevel(0,0,8,16,1,1,'333242',27);
  return foot+[16,40].map(x=>rectangle(x,0,16,16,'161823')+bevel(x,0,16,16,1,2,'302e3b',32)).join('');
}}];
function beacon(c,color,on) {
  const {prism}=c.use('pilot/flux');
  const {rectangle,shade,bevel}=c.use('core');
  const {lamps}=c.use('pilot/rs');
  const fins=[[8,0,8,16],[32,0,8,16],[8,16,8,8],[32,16,8,8],[0,24,16,8],[32,24,16,8]];
  return lamps(fins,color)+rectangle(56,0,32,32,shade(color,-43))+
    bevel(56,0,32,32,4,4,color,28)+(on?prism(72,16,12,shade(color,22),5):'');
}
const keys=[];
const channels=['black','blue','brown','cyan','gray','green','light_blue','light_gray','lime','magenta',
  'orange','pink','purple','red','white','yellow','inactive'];
for(const channel of channels) {
  const key=root+'cutouts/'+channel;
  entries.push({key,alpha:'cutout',distinct:[...keys],
    draw:c=>beacon(c,c.use('pilot/rs').channels[channel],channel!=='inactive')});
  keys.push(key);
}
module.exports=entries;
