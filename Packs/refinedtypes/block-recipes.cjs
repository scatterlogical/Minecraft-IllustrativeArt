// Refined Types 0.3.2. ClientModInitializer registers each material once for all its disk capacities.
'use strict';
const entries=[];
const tiers=['d87c3a','e5c93e','13cb70','12c8cf','e23354','d738c5','5e992c','55902a','27242e','27242e'];
const labels={energy:'bd3935',source:'963abc',soul:'275678'};
for(const [kind,tint] of Object.entries(labels)) {
  const root='block/'+kind+'_storage_block/';
  const numeric=kind==='soul'?[1,8,64,512,4096,32768,262144,2097152]:[64,256,1024,8192,65536,262144,1048576,8388608];
  const capacities=numeric.map(n=>n+(kind==='source'?'b':'k')).concat('infinite','creative');
  const keys=[];
  for(const [i,capacity] of capacities.entries()) {
    const key=root+capacity+'_'+kind+'_storage_block';
    entries.push({key,alpha:'opaque',distinct:[...keys],
      draw:c=>c.use('pilot/rs').storage(kind,i<8?i+1:0,tiers[i],capacity==='creative')});
    keys.push(key);
  }
  entries.push({key:'block/disk/'+kind+'_disk',alpha:'cutout',draw:c=>c.use('pilot/rs').insert(tint)});
}

// Both coplanar quads must agree with the 10 by 10 opening of refinedstorage:controller/cutouts/off.
// The stock inactive material overlaps the back of the energizer. Give it a dedicated window.
entries.push({key:'block/network_energizer_outside',alpha:'cutout',draw:c=>{
  const {cover,lip}=c.use('composition/terminal');
  return c.use('pilot/flux').within(cover('504b5a')+lip(17,17,94,94,'312d39'),[[24,24,80,80]],true);
}});
function charge(c,phase) {
  const {rectangle,shade,turn,polygon}=c.use('core');
  const {disk}=c.use('hardware');
  const {circuit}=c.use('pilot/flux');
  const trail=[[64,48],[64,43],[77,43],[77,30]];
  const fork=[[64,48],[64,43],[51,43],[51,30]];
  const intensity=20*Math.cos(phase*Math.PI/6);
  const red=shade('cf2237',intensity);
  let body=rectangle(24,24,80,80,'181726');
  for(let i=0;i<4;i++) {
    let wire='';
    for(const path of [trail,fork]) {
      wire+=circuit(path,'521629',10)+circuit(path,red,6);
      for(const j of [1,2,3]) {
        const step=phase-j;
        const hue=['d4ffff','6aebff','3cc4fd','498ace'][step];
        if(hue)wire+=circuit(path.slice(j-1,j+1),hue,6);
      }
      const [x,y]=path[3];
      wire+=disk(x,y,5,phase>=3&&phase<=8?'6cdfff':red,6,16,1);
    }
    body+=turn(i*90,wire);
  }
  return body+disk(64,64,19,'473541',8,22,3,0.39)+disk(64,64,15,phase<3?'439cce':'962434',8,31,2,0.39)+
    polygon([[63,53],[70,53],[64,62],[71,62],[58,77],[62,66],[56,66]],phase<3?'adfeff':'ffdb96');
}
const animation={frametime:2,frames:Array.from({length:12},(_,i)=>i)};
entries.push({key:'block/network_energizer',alpha:'cutout',animation,frameCount:12,draw:c=>({
  ...c.sheet(animation.frames.map(i=>[charge(c,i)])),mcmeta:{animation}
})});
module.exports=entries;
