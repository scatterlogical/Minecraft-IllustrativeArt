// PneumaticCraft program pieces. The main operation and its operands use separate marks.
const {at,scale,path,rect,group,repeat}=require('../surface.cjs')
const {spark}=require('./materials.cjs')
const ink='#211831',light='#fff7c6'
const line=(d,w=6)=>'<path d="'+d+'" fill="none" stroke="'+ink+'" stroke-width="'+(w+5)+
 '" stroke-linejoin="round" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="'+light+
 '" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>'
const signs={
 attack:'M-18 21L20 -22M-18 -1L3 16',area:'M-17 11V-10L0 -20 19 -11V10L0 20Z M-17 -10L0 0 19 -11M0 0V20',
 craft:'M-20 -7H20M-20 7H20M-7 -20V20M7 -20V20',dig:'M-19 20L12 -13M-7 -18Q21 -20 18 9',
 comment:'M-20 -12H20V11H-5L-16 20V11H-20Z',wait:'M-16 -19H16L-15 21H16Z',
 plus_minus:'M-20 -8H-3M-12 -17V1M3 10H20',multiply_divide:'M-19 -16L-5 -2M-5 -16L-19 -2M4 17L19 2',
 max_min:'M-19 7L-9 -7 0 7M0 -7L9 7 19 -7',rf:'M4 -22L-14 3H10L-6 22',label:'M-12 21V-20L16 -9 -12 2',
 computer:'M-20 -17H20V8H-20ZM0 8V17M-13 17H13',coordinate:'M-17 -17V16H20M-17 16L10 -11',
 jump:'M-20 15Q-6 -30 15 5L18 -10M15 5L2 0',teleport:'M-22 -11H10L1 -20M22 11H-10L-1 20',
 right_click:'M-14 -20L16 -2 6 1 15 16 5 21 -4 5 -13 12Z',text:'M-16 -8V-16H16V-8M0 -15V19M-8 19H8',
 harvest:'M-13 -19L9 -2 -11 18M-9 15L19 -15',start:'M-10 -18L18 0 -10 18Z',
 liquid:'M0 -21Q-32 16 0 19Q32 16 0 -21Z',drone:'M-17 -14L16 13M-16 13L17 -14M-21 -18H-12M12 -18H21',
 inventory:'M-19 16V-9L-12 -17H13L19 -9V16ZM-18 -3H18M0 -4V5',void:'M-17 17L17 -17M-17 -17L17 17',
 redstone:'M-19 17L0 -17 19 17Z',entity:'M-14 18L0 -4 14 18M-18 -3H18M0 -16V-19',
 pressure:'M-18 11Q-19 -29 5 -17Q23 -12 16 11M0 9L10 -5',filter:'M-20 -16H20L5 2V13L-5 19V2Z',
 block:'M-20 -10L0 -20 20 -10V10L0 21 -20 10ZM-20 -10L0 0 20 -10M0 0V21',item:'M-15 15L16 -16M4 -15H16V-4',
 dimension:'M-19 18V-6C-16 -24 16 -24 19 -6V18Z',standby:'M0 -19V0M-13 -11A18 18 0 1 0 13 -11',
 sign:'M-19 -17H19V7H-19ZM0 7V21',goto:'M-20 0H17M3 -14L17 0 3 14',rename:'M-16 16L-14 5 11 -20 20 -11 -7 15Z'
}
module.exports=(key,m,seed)=>{
 const tag=Object.keys(signs).find(x=>key.includes(x))
 let icon=tag?line(signs[tag]):spark(0,0,22,light)
 if(/condition|for_each/.test(key))icon=path(ink,'M0 -31L31 0 0 31 -31 0Z')+scale(.75,.75,icon)
 if(/export|drop|emit/.test(key))icon+=at(23,16,scale(.52,.52,line(signs.goto,9)))
 if(/import|pick/.test(key))icon+=at(23,16,scale(-.52,.52,line(signs.goto,9)))
 return icon+repeat(6,i=>rect(-21+i*7,29,5,4,seed&(1<<i)?m[1]:m[4]))
}
