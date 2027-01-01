'use strict';
// Eight extra portal paths in the archive are identical to those under each tree's own directory.
const copies=['aspen','cypress','ghaf','maple'].map(tree=>['olive',tree]);
module.exports=require('../../Workshop/blocks/track-recipes.cjs')({
  aspen:'ecc053',cypress:'927857',fir:'6c4c42',ghaf:'a46935',joshua:'49403b',maple:'d29247',
  olive:'595b39',palo_verde:'a7a43c',redwood:'622722',sugi:'794331',willow:'433217',wisteria:'c9bba6'
},{},copies);
