'use strict';

// Steam 'n' Rails uses five sheets across the standard, narrow and wide gauges.
module.exports=function compatTracks(woods,finishes={},copies=[]) {
  const entries=[];
  function add(folder,species,style) {
    const key='block/track/'+folder+'/'+style+'_'+species;
    const alpha=style.endsWith('crossing')?'opaque':'cutout';
    entries.push({key,composition:true,alpha,draw({use,sheet}) {
      const track=use('legacy/tracks');
      const tones=woods[species];
      const draw=tone=>track(tone,style,species,finishes[species]);
      if(typeof tones==='string')return draw(tones);
      const {group}=use('core');
      const strip=sheet(tones.map(tone=>[group('scale(0.5)',draw(tone).body)]));
      const animation={interpolate:true,frametime:20,frames:[0,0,0,0,0,0,0,1,2,3,2,1]};
      return {body:group('scale(2)',strip.body),w:256,h:256*tones.length,mcmeta:{animation}};
    }});
  }
  const portal=['portal_track','portal_track_mip'];
  for(const species of Object.keys(woods)) {
    for(const style of [...portal,'standard_track','standard_track_mip','standard_track_crossing']) {
      add(species,species,style);
    }
  }
  for(const [prefix,species] of copies)for(const style of portal)add(prefix+'/'+species,species,style);
  return entries;
};
