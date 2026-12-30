// Repeated powers share their mark. State changes keep the same silhouette and add a status sign.
const {glyph,group,trace}=require('../../Workshop/interface.cjs')
const {path,at,scale,repeat}=require('../../Workshop/surface.cjs')
const symbols={
 catch:'fish',antidote:'test_tube',jump:'spring',size:'minimize',sinking:'down',satiety:'ingredient',blink:'eye',
 chorus:'crop',rewind:'revert',riding:'flag',protection:'shield',heart:'heart',glass:'shard',digging:'pick',
 dispersion:'explosion',feral:'claw',flame:'fire',fire:'fire',swim:'wave',fog:'mist',gaze:'eye',
 spectral_escape:'ghost',distortion:'shuffle',glitch:'pulse',illusion:'copy',hook:'hook',flying:'wing',
 pack:'chest',slots:'grid',regeneration:'plus',shock:'energy',gliding:'wing',feline_aura:'cat',nine_lives:'cat',
 camouflage:'crop',revival:'heart',fortune:'charm',constellation:'stars',invisibility:'ghost',phase_full_moon:'disc',
 phase_new_moon:'moon',starfall:'stars',missing:'question',vision:'eye',drinking:'fluid',nutrition:'ingredient',
 lava:'fire',hunger_mining:'pick',panic:'alert',heating:'fire',barter:'shuffle',looting:'chest',neutrality:'ring',
 piston:'arm',power:'energy',reflection:'shield',stable:'locked',envy:'eye',gluttony:'ingredient',greed:'chest',
 lust:'heart',pride:'crown',sloth:'moon',wrath:'sword',skating:'feet',devouring:'teeth',runner:'feet',snorkeling:'wave',
 snow:'snow',sacrifice:'sword',bounce:'spring',poison:'test_tube',glider:'wing',shield:'shield',
 attractor:'magnet',vampire:'teeth',golem_guard:'shield',trade_surge:'broadcast',warp:'infinity',push:'right',
 withering:'dust'
}
const custom={
 fish:'M3 12Q10 2 17 10L22 6V18L17 14Q10 22 3 12ZM8 11h.1',
 spring:'M3 21L17 18 6 15 18 12 7 9 16 5M11 4H17L18 9',
 pick:'M4 20L16 7M6 5Q19 1 20 18L6 5Z',shard:'M3 6L11 2 21 7 12 22ZM3 6L15 10 12 22',
 claw:'M3 18L9 3M8 21L15 3M15 19L21 5',wave:'M2 9Q7 4 12 9T22 9M2 16Q7 11 12 16T22 16',
 mist:'M3 7H17M8 12H21M4 17H14',ghost:'M4 21V9C4 0 20 0 20 9V21L16 17 12 21 8 17ZM9 10h.1M15 10h.1',
 hook:'M16 3V14Q11 27 5 15V11L9 15M13 4H19',wing:'M3 20L7 7 22 3 18 9 11 11 16 12 12 16 7 16Z',
 cat:'M4 16V4L10 8H14L20 4V16L12 21ZM8 13h.1M16 13h.1',
 stars:'M3 15L10 5 14 18 21 9M8 5H12M10 3V7M12 18H16M14 16V20',
 moon:'M14 3Q0 6 5 16Q12 26 21 15Q9 17 14 3Z',crown:'M3 6L8 11 12 3 16 11 21 6 18 19H6Z',
 teeth:'M3 6Q12 9 21 6L17 20 14 10H10L7 20Z',snow:'M12 2V22M3 7L21 17M3 17L21 7M8 4L12 7 16 4M8 20L12 17 16 20',
 magnet:'M4 4V14C4 24 20 24 20 14V4H15V14Q12 18 9 14V4ZM4 9H9M15 9H20'
}
module.exports=key=>{
 const id=key.split('/').pop(),power=id.replace(/_(enabled|disabled|pull|push)$/,''),symbol=symbols[power]
 if(!symbol)throw Error(key)
 const disabled=id.endsWith('_disabled'),accent=disabled?'#9994a5':
  /fire|sword|heart|teeth|claw/.test(symbol)?'#ff8259':/crop|fish|test_tube|ingredient/.test(symbol)?'#b8e871':
  /fluid|snow|wave|wing/.test(symbol)?'#63dcff':'#ffcd68'
 const rim=path('#251932','M3 64L20 20 64 3 108 20 125 64 108 108 64 125 20 108Z')+
  repeat(4,i=>group('rotate('+90*i+' 64 64)',path(accent,'M8 64L24 24 61 10 28 29Z')))
 const sign=custom[symbol]?trace(custom[symbol],'#151325',5)+trace(custom[symbol],accent,2.6):glyph(symbol,accent)
 const accents={bounce:'reset',flame:'plus',heating:'up',lava:'fluid',hunger_mining:'ingredient',vampire:'fluid',
  nine_lives:'heart',snorkeling:'eye',golem_guard:'face',protection:'plus',reflection:'revert',barter:'tag',
  spectral_escape:'right',sacrifice:'heart',lust:'fire',revival:'plus',skating:'slash',blink:'energy',envy:'minus',
  camouflage:'eye',sloth:'clock',greed:'plus',looting:'sword',gluttony:'plus',nutrition:'crop',poison:'alert',
  shock:'explosion',flying:'up',starfall:'down'}
 const state=disabled?'cross':id.endsWith('_enabled')?'check':id.endsWith('_push')?'up':id.endsWith('_pull')?'down':null
 const badge=state||accents[id]
 return rim+at(16,16,scale(4,4,sign))+(badge?at(76,76,scale(2,2,glyph(badge,disabled?'#ff5555':'#90ffc4'))):'')
}
