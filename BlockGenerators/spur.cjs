// Involute spur gears, dimensions in modules until the final drawing scale.
function profile(teeth) {
  const pitch=teeth/2;
  const pressure=(teeth<12?30:25)*Math.PI/180;
  const base=pitch*Math.cos(pressure);
  const addendum=teeth<12?0.081*teeth:Math.min(1,0.073*teeth+0.04);
  const tip=pitch+addendum;
  const root=pitch-addendum-0.22;
  const scale=61/tip;
  const involute=angle=>Math.tan(angle)-angle;
  // Provide a small amount of backlash at the non-driving flank.
  const half=(Math.PI/4-0.033)/pitch;
  const width=angle=>half+involute(pressure)-involute(angle);
  const flank=[[root*scale,width(0)]];
  for(let i=0;i<=9;i++) {
    const angle=Math.acos(base/tip)*i/9;
    flank.push([scale*base/Math.cos(angle),width(angle)]);
  }
  const point=([radius,angle])=>[64+radius*Math.sin(angle),64-radius*Math.cos(angle)];
  const tooth=[...flank.map(([r,a])=>point([r,-a])),[64,3],...flank.reverse().map(point)];
  return {pitch:pitch*scale,root:root*scale,tooth,half};
}
function mesh(teeth,phase,distance=39) {
  const {pitch,half}=profile(teeth);
  const rotation=360*(phase%1);
  // Tooth centre on the left, space centre on the right. Take up backlash on the driving side.
  const offset=180/teeth;
  const lash=offset-2*half*180/Math.PI;
  return {scale:distance/(2*pitch),wheels:[
    {x:64-distance/2,tilt:90+rotation},
    {x:64+distance/2,tilt:270+offset+lash-rotation}
  ]};
}
module.exports={profile,mesh};
