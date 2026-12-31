const {trim}=require('./surface.cjs');
const {material}=require('./layers.cjs');
const {shade}=require('./core.cjs');
module.exports=function edges({base='stone',color='948e89',width=11,depth=33,chipping=0.71,seed=23,
  recess=false,double=false,edges=[true,true,true,true]}={}) {
  const options={color,width,depth,chipping,seed,recess,edges};
  return material(base,color,seed)+trim(options)+(double?trim({...options,width:width*0.4,recess:!recess}):'');
};
