// Texture-space landmarks on the standard Twilight Forest 4.8 animal layers.
// Place eyes separately on the lateral head faces where the model wraps them around the muzzle.
const {at,scale,path,rect}=require('../surface.cjs')
const {ink,ivory}=require('./materials.cjs')

function eye(x,y,size=1,iris='#905026'){
 const rim=path('#faf0cf','M0 .8L.6 .2 1.6 0 2 .8 1.6 1.7 .4 1.8Z')
 const line=path(ink,'M.1 .6L.7 0 1.65 .1 2 1 1.5 2 .4 1.8Z')
 const tint=path(iris,'M.45 1.1L1 1.5 1.7 1 1.4 1.7 .7 1.6Z')
 return at(x,y,scale(size,size,at(-.2,-.2,scale(1.2,1.2,rim))+line+tint+rect(.58,.34,.55,.6,'#ffffff')))
}

function forest(name){
 if(name==='wildboar'){
  const snout=at(31,3,path('#452938','M0 1L1 0H5L6 1V3L5 4H1L0 3Z')+
   path('#c88765','M.5 1L1.5 .3H4.5L5.5 1V3H.5Z')+path(ink,'M1 1H2.3V2.8H1ZM3.7 1H5V2.8H3.7Z'))
  const guard=path('#f4d9a3','M1 11L6 12V13H1ZM14 12L19 11V13H14Z')
  return guard+snout+eye(6.15,7.3,.89)+eye(12.05,7.3,.89)+rect(18,18,1,2,ivory)
 }
 if(name==='wilddeer'){
  const muzzle=path(ivory,'M4 15L6 13 8 14 10 13 12 15V17H4Z')+
   path('#271f29','M55 3H58V4.5L56.5 5.5 55 4.5Z')+path(ivory,'M55.4 3.4H57L55.6 3.9Z')
  return muzzle+eye(3.22,12.1,.98)+eye(10.82,12.1,.98)+eye(6.05,12.2,.64)+eye(8.67,12.2,.64)
 }
 if(name==='bighorn'){
  const blaze=path('#fff0ce','M7 7L10 8 13 7 11.6 10 12 12 10 13 8 12 8.4 10Z')
  const nose=path('#743745','M8.6 11L10 10.6 11.4 11 10 12.5Z')+rect(9.5,11,.9,.6,'#fa9b8e')
  return blaze+nose+eye(7.1,8.4,.87)+eye(11.15,8.4,.87)
 }
 if(name==='penguin'){
  const bib=path('#f8efd9','M41 10L42 8H46L47 10V16L44 17 41 16Z')+
   path('#ffd363','M41 9L44 10.5 47 9 46 11.5 44 12 42 11.5Z')
  const cheeks=path(ivory,'M8 12V9L9 8 10.5 8.6 12 8 13 9V12Z')
  return bib+cheeks+eye(8.5,8.8,.73)+eye(11,8.8,.73)+rect(2,15,2,1,'#ffa52f')
 }
 if(name.startsWith('bunny')||name==='squirrel2'){
  const bunny=name.startsWith('bunny')
  const cheek=path(ivory,'M4 7.4L5 6.3 6 6.6 7 6.3 8 7.4V8H4Z')
  const nose=path(ink,'M5.4 6.3H6.6L6 7.1Z')+(bunny?rect(5.74,6.35,.52,.32,'#fe99ac'):'')
  return cheek+nose+eye(4.1,4.72,.7)+eye(6.5,4.72,.7)+(bunny?rect(17,1,1.8,3.2,'#fa9b8e'):
   path('#fff0c9','M5 13L7 13 7.7 15 7 16H5L4.3 15Z'))
 }
 if(name==='raven'){
  const gold=path('#ffe376','M1.7 4L3.3 3.7 3.7 4.8 2.2 5.4ZM7.3 4L5.7 3.7 5.3 4.8 6.8 5.4Z')
  return gold+eye(2.38,4,.44,'#f6ba49')+eye(5.74,4,.44,'#f6ba49')
 }
 return ''
}
module.exports=forest
