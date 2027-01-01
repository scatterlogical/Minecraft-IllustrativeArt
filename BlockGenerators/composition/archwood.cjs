'use strict';
module.exports=function archwood({use},index,stripped,t,hues={}) {
  const {shade,move,spiral}=use('core');
  const color=stripped?(hues.peeled||'77716c'):(hues.bark||'565449');
  const wood=use('timber')({color,bark:true,angle:90,depth:stripped?10:17,boards:6,grain:1,seed:hues.seed??57+index});
  const glow=shade(stripped?(hues.vein||'a99650'):(hues.lit||'dcc23c'),Math.round(35*Math.sin(t*Math.PI*2)));
  const x=[51,76,43,66][index],y=[74,45,52,87][index];
  const {band}=use('ribbon').carving(52+index,0.66).ribbon([
    [60,-8,1],[60,8,1],[x+16,y-31,0.94],[x+28,y,0.82],[x+11,y+23,0.74],[60,118,1],[60,136,1]
  ],6,{edge:true});
  return wood+band(-1.25,1.5,'40362e')+band(-0.98,1,glow)+move(x-64,y-64,
    spiral(64,68,28,28,1.72,7,'44392f',0.38)+spiral(64,65,28,28,1.72,7,glow,0.38));
};
