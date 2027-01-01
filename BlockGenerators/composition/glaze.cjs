'use strict';
const {rectangle,polygon,turn,move,shade,spiral}=require('../core.cjs');
const {regular}=require('../surface.cjs');

// A single direction is authored per motif. The glazed block model supplies the player's rotation.
function glaze(color,ink,accent,motif) {
  const sheet=rectangle(0,0,128,128,color);
  const path=(points,c=ink)=>polygon(points,c);
  const screen=(r,c,n=4,a=0)=>path(regular(64,64,r,n,a),c);
  const repeat=pattern=>[0,90,180,270].map(angle=>turn(angle,pattern)).join('');
  const corner=path([[0,0],[48,0],[21,11],[0,47]],ink)+path([[0,0],[23,0],[7,5],[0,18]],accent);
  // A glaze reflects across the decoration, with the coloured clay still visible beneath it.
  const shine=polygon([[0,34],[25,3],[51,0],[19,39],[4,47]],'fff7d8',0.14)+
    polygon([[0,72],[46,23],[38,44],[18,68],[0,81]],'fff6dc',0.12)+
    polygon([[113,58],[128,54],[128,79],[85,127],[61,128],[99,97]],'351932',0.1);
  const result=art=>sheet+art+shine;
  if(motif==='sun')return result(repeat(corner+path([[38,0],[66,30],[91,0],[71,59],[54,62]],accent))+
    screen(49,ink,6)+screen(36,accent,6)+screen(15,shade(accent,12),6));
  if(motif==='sprig')return result(repeat(path([[3,4],[33,12],[60,48],[50,56],[34,43],[24,21]],ink)+
    path([[16,51],[18,20],[39,43],[38,60]],accent))+screen(18,ink,5));
  if(motif==='lozenge')return result(repeat(path([[35,0],[93,0],[82,25],[65,37],[42,17]],accent))+
    screen(62,ink)+screen(39,color)+screen(23,ink));
  if(motif==='greek')return result(repeat(path([[0,0],[68,0],[68,39],[26,39],[26,19],[42,19],[42,26],
    [54,26],[54,11],[14,11],[14,53],[68,53],[68,69],[0,69]],ink)+
    path([[0,0],[45,0],[11,8],[6,37]],accent))+screen(23,ink));
  if(motif==='pine')return result(repeat(path([[22,0],[64,46],[108,0],[81,48],[65,59],[43,46]],ink)+
    path([[39,0],[64,23],[89,0],[64,34]],accent))+screen(23,accent,5));
  if(motif==='ribbons')return result(repeat(path([[0,8],[24,4],[39,15],[31,46],[0,70],[0,57],[20,41],
    [24,19],[7,32]],ink)+path([[0,17],[16,10],[31,17],[17,20],[0,44]],accent))+
    spiral(64,64,41,38,1.7,8,ink));
  if(motif==='comb')return result(repeat(path([[0,47],[32,27],[45,41],[39,72],[0,85]],ink))+
    screen(46,accent,6)+screen(35,color,6)+screen(24,ink,6));
  if(motif==='flake')return result(repeat(path([[58,0],[70,0],[69,25],[94,9],[93,24],[71,39],[68,66],
    [59,66],[58,41],[34,22],[35,9],[58,26]],ink))+screen(26,accent,8)+screen(14,ink,8));
  if(motif==='woven')return result(repeat(path([[0,36],[64,36],[64,0],[82,0],[82,54],[0,54]],ink)+
    path([[0,40],[67,40],[67,0],[71,0],[71,45],[0,45]],accent))+screen(14,accent));
  if(motif==='flame')return result(path([[66,4],[70,36],[91,52],[96,30],[116,81],[102,110],[68,126],
    [21,110],[10,79],[24,45],[40,73],[49,32]],ink)+path([[64,46],[74,83],[88,64],[89,100],
    [67,116],[42,102],[44,81],[55,87]],accent));
  if(motif==='wave')return result(repeat(move(28,30,spiral(0,0,33,36,1.4,8,ink,0.7)))+
    spiral(64,65,50,44,2,9,accent,3.4));
  if(motif==='eclipse')return result(screen(72,ink,8)+screen(52,color,8)+screen(38,accent,4)+
    screen(24,ink,5)+screen(15,color,5));
  if(motif==='urn')return result(repeat(corner)+screen(50,ink,8)+screen(37,color,8)+
    path([[53,42],[75,42],[69,57],[82,75],[73,86],[51,86],[44,75],[59,57]],accent));
  if(motif==='steps')return result(path([[0,109],[0,74],[36,74],[36,39],[72,39],[72,0],[110,0],[110,68],
    [72,68],[72,109]],ink)+path([[0,99],[0,89],[49,89],[49,52],[86,52],[86,0],[95,0],[95,63],[60,63],
    [60,99]],accent));
  if(motif==='rose')return result(repeat(path([[3,0],[49,8],[61,57],[19,45]],ink)+
    path([[5,0],[32,12],[55,48],[31,34]],accent))+screen(26,accent,5)+screen(13,ink,5));
  if(motif==='jewel')return result(repeat(corner)+screen(63,ink)+screen(49,accent)+screen(26,color,8)+
    screen(14,accent,8));
  if(motif==='coil')return result(repeat(corner)+spiral(65,64,64,61,1.9,7,ink,2.4)+
    spiral(65,64,55,54,1.9,7,accent,2.4));
  if(motif==='lattice')return result(repeat(path([[0,54],[47,0],[63,0],[0,71]],ink)+
    path([[0,31],[29,0],[42,0],[0,44]],accent))+screen(39,ink,8)+screen(26,color,8));
  throw Error('No ceramic design '+motif);
}
module.exports=glaze;
