'use strict';
const contracts=require('./block-contracts.json')
const kit=require('../../Workshop/gear/base.cjs')
const create=require('../../BlockGenerators/legacy/contracts.cjs')
module.exports=create(contracts,kit,kit=>{
  const {paint:p,group:g}=kit
  const slabs=kit.production.sheet
  const uru='0b1022 121930 152442 182d4a 688dc2 e5edff'.split(' ')
  const at=(x,y,body,r=0,s=1)=>g(`translate(${x} ${y}) rotate(${r}) scale(${s})`,body)
  const seal=m=>p(m,[
    [1,'M32 66 L58 38 78 38 94 64 67 91 47 88Z',2],
    [3,'M36 65 L60 42 75 42 90 64 69 83 48 82Z'],
    [4,'M37 64 L61 41 72 42 47 66 49 83Z'],
    [1,'M51 68 L71 51 78 59 61 76Z'],
    [5,'M34 69 L48 86 66 89 80 79 69 93 46 91Z']
  ])
  const reflections=p(uru,[
    [4,'M0 8 L51 8 -29 119 -82 119Z'],
    [5,'M28 8 L44 8 -36 119 -62 119Z M-13 8 L-7 8 -87 119 -95 119Z']
  ])
  const gleam=p(uru,[[5,'M0 -12 L3 -3 12 0 3 2 0 12 -2 3 -11 0 -2 -2Z']])
  // Keep the long strip below the texture limit on both exports.
  const frames=Array.from({length:139},(_,index)=>{
    const phase=index*14/139
    const flash=Math.max(0,1-Math.abs(phase-6)/3)
    const ray=kit.clip('uru-shine-'+index,'M14 15H113V112H14Z',at(phase*23-58,0,reflections))
    const inset=kit.alpha(flash*.85,p(uru,[[4,'M51 68 L71 51 78 59 61 76Z']]))
    const flare=flash?at(77,40,gleam,0,flash):''
    return at(0,128*index,slabs(uru)+kit.alpha(.39,ray)+seal(uru)+inset+flare)
  })
  return {'block/uru_metal_block':{
    body:g('scale(.5)',frames.join('')),w:64,h:64*frames.length,mcmeta:{animation:{frametime:2}}
  }}
})
