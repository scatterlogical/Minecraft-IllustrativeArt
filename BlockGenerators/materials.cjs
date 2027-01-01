// Production defaults. A pack may override parameters without modifying another pack's recipe.
const {palette}=require('./assembly.cjs');

const materials={
  stone:['rock',{seed:23,color:'79736f',depth:17}],
  andesite:['rock',{seed:29,color:'83806f',depth:22,roughness:0.38}],
  deepslate:['rock',{seed:53,color:'45444b',depth:21,stretch:1.7}],
  granite:['rock',{color:'a45e4b',depth:39}],
  sandstone:['rock',{seed:11,color:'dfbf81',depth:19}],
  oak:['timber',{...palette('oak'),color:'745937',seed:5,depth:20}],
  spruce:['timber',{...palette('spruce'),color:'553b27',seed:12,depth:16,knot:true}],
  iron:['panel',{color:'aaa99f',trim:'686963',accent:'eee8c8',studs:2}],
  steel:['panel',{...palette('steel'),color:'8e9085'}],
  brass:['panel',{...palette('brass'),color:'ac7139',studs:2,rim:14}],
  copper:['panel',{...palette('copper'),color:'d46d42',studs:1,rim:18,corner:2,shine:0.14}]
};

function material(name,overrides={}) {
  if(!Object.hasOwn(materials,name)) throw Error('Unknown material '+name);
  const [generator,options]=materials[name];
  return {generator,options:{...options,...overrides}};
}
module.exports=material;
