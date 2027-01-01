'use strict';
// Static cuboid review adapter. Use the original bones, not the drawing recipe's extracted UV list.
// This approximates rest pose only. It does not run controllers, item transforms, culling or layers.
function boxFaces([x,y],[w,h,d]) {
  return {north:[x+d,y+d,w,h],east:[x,y+d,d,h],south:[x+2*d+w,y+d,w,h],west:[x+d+w,y+d,d,h],
    up:[x+d,y,w,d],down:[x+d+w,y+d,w,-d]};
}
function rotations(node) {
  if(!node.rotation)return [];
  return node.rotation.flatMap((angle,i)=>angle?[{origin:node.pivot||[0,0,0],axis:'xyz'[i],angle}]:[]);
}
function geometry(json,texture) {
  const definitions=json['minecraft:geometry'];
  if(definitions.length!==1)throw Error('Select a single geometry');
  const {description,bones}=definitions[0],sx=16/description.texture_width,sy=16/description.texture_height;
  const elements=[];
  function chain(bone,seen=new Set()) {
    if(!bone||seen.has(bone))throw Error('Invalid bone hierarchy');
    seen.add(bone);
    return rotations(bone).concat(bone.parent?chain(bones.find(b=>b.name===bone.parent),seen):[]);
  }
  for(const bone of bones)for(const cube of bone.cubes||[]) {
    const faces={},size=cube.size,pad=cube.inflate??bone.inflate??0;
    const from=cube.origin.map(x=>x-pad),to=cube.origin.map((x,i)=>x+size[i]+pad);
    const areas=Array.isArray(cube.uv)?boxFaces(cube.uv,size):
      Object.fromEntries(Object.entries(cube.uv).map(([k,v])=>[k,v.uv.concat(v.uv_size)]));
    for(const [side,[x,y,w,h]] of Object.entries(areas)) {
      if(!w||!h)continue;
      const uv=[x*sx,y*sy,(x+w)*sx,(y+h)*sy];
      if(uv.some(t=>t<0||t>16||!Number.isFinite(t)))throw Error('Invalid UV '+uv);
      if(cube.mirror??bone.mirror)[uv[0],uv[2]]=[uv[2],uv[0]];
      faces[side]={texture,uv};
    }
    if(Object.keys(faces).length)elements.push({from,to,faces,rotation:rotations(cube).concat(chain(bone))});
  }
  return {elements};
}
module.exports={geometry};
