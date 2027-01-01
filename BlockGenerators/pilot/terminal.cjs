// Vector lettering for narrow model screens. Heights are in the local eight-unit design grid.
'use strict';
const {group,move}=require('../core.cjs');
const letters={
  A:'M0 8V2L2 0H4L6 2V8M0 4H6',B:'M0 8V0H4L6 2L4 4H0H4L6 6L4 8Z',C:'M6 1L5 0H1L0 1V7L1 8H5L6 7',
  D:'M0 0H4L6 2V6L4 8H0Z',E:'M6 0H0V8H6M0 4H4',F:'M6 0H0V8M0 4H4',G:'M6 1L5 0H1L0 1V7L1 8H6V4H3',
  H:'M0 0V8M6 0V8M0 4H6',I:'M0 0H6M3 0V8M0 8H6',J:'M6 0V7L5 8H2L1 7',K:'M0 0V8M6 0L0 4L6 8',
  L:'M0 0V8H6',M:'M0 8V0L3 4L6 0V8',N:'M0 8V0L6 8V0',O:'M1 0H5L6 1V7L5 8H1L0 7V1Z',
  P:'M0 8V0H5L6 1V3L5 4H0',Q:'M1 0H5L6 1V7L5 8H1L0 7V1ZM4 6L6 8',R:'M0 8V0H5L6 1V3L5 4H0M2 4L6 8',
  S:'M6 1L5 0H1L0 1V3L1 4H5L6 5V7L5 8H1L0 7',T:'M0 0H6M3 0V8',U:'M0 0V7L1 8H5L6 7V0',
  V:'M0 0V4L3 8L6 4V0',W:'M0 0V8L3 4L6 8V0',X:'M0 0L6 8M0 8L6 0',Y:'M0 0L3 4L6 0M3 4V8',
  Z:'M0 0H6L0 8H6','>':'M0 0L5 4L0 8','!':'M3 0V5M3 7V8','.':'M3 7V8','_':'M0 8H6'
};
function text(x,y,scale,words,color) {
  const glyphs=Array.from(words,(letter,i)=>{
    if(letter===' ')return '';
    if(!letters[letter])throw Error('Unsupported screen letter '+letter);
    return move(9*i,0,'<path d="'+letters[letter]+'" fill="none" stroke="#'+color+'" stroke-width="1.65"/>');
  });
  return move(x,y,group('scale('+scale+')',glyphs.join('')));
}
module.exports={text};
