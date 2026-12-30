// Each 20 by 40 cloth panel reads its own mirrored seal. Tool shields use a single narrow face.
const {at,scale,rect,path,repeat}=require('../surface.cjs')
const {turn,rune,stroke}=require('../uvart/materials.cjs')
const snow='#ffffff'
const mark=d=>path(snow,d)
const line=d=>stroke(d,snow,1.45)
const radial=(n,art)=>at(8,8,repeat(n,i=>turn(360*i/n,at(-8,-8,art))))
const wolf=mark('M0 1L5 4 8 3 11 4 16 1 13 10 9 15H7L3 10Z M3 6L6 9H7V8Z M13 6L10 9H9V8Z M6 11H10L8 13Z')
const rim=line('M1 1H15V15H1Z')
const icons={
 hammer:()=>mark('M1 5L6 0 12 6 7 11 6 9 2 15 0 13 5 7Z M10 4L14 1 16 3 12 7Z'),
 windmill:()=>radial(4,mark('M7 8L5 1 8 0 9 7Z'))+at(8,8,rune(snow,2)),
 treated_wood:()=>repeat(4,i=>rect(0,i*4,16,1,snow)+rect(i%2?12:4,i*4,.7,4,snow)),
 bevels:()=>rim+radial(4,mark('M1 1H8L4 4 1 8Z')),
 ornate:()=>rim+radial(4,line('M3 6V3H6'))+at(8,8,rune(snow,4)),
 bullet:()=>repeat(3,i=>at(1+i*5,1,mark('M0 11V4L2 0 4 4V11Z M0 12H4V14H0Z'))),
 wolf:()=>wolf,wolf_l:()=>at(0,2,scale(.8,.8,wolf)),wolf_r:()=>at(16,2,scale(-.8,.8,wolf)),
 book:()=>mark('M0 2L6 3 7 5V15L5 13 0 12Z M16 2L10 3 9 5V15L11 13 16 12Z'),
 drill:()=>mark('M1 15L4 8 7 12Z M3 6L7 2 14 9 10 13Z M8 1L13 0 16 3 15 8Z'),
 leaf_blo:()=>mark('M1 7Q6 1 15 1L13 10 7 14 4 12 12 4 1 14Z'),
 phan_con:()=>line('M1 5V1H5M11 1H15V5M15 11V15H11M5 15H1V11M4 12L12 4')+at(8,8,rune(snow,4)),
 abjuration:()=>line('M2 3L8 1 14 3 12 11 8 15 4 11Z')+at(8,7,rune(snow,3)),
 air:()=>line('M1 6H10Q16 5 12 2Q9 1 9 3M2 9H13Q17 10 13 14L11 13M4 12H8'),
 conjuration:()=>radial(3,mark('M5 2L8 0 11 2 9 7 7 7Z'))+at(8,8,rune(snow,3)),
 earth:()=>line('M1 12L6 3 9 8 12 5 15 12ZM5 15H12'),
 fire:()=>mark('M2 11L4 5 6 8 8 0 12 7 14 5 14 12 10 16 9 10 6 16Z'),
 manipulation:()=>line('M3 10V5M6 10V2M9 9V1M12 10V3M1 8L2 12 7 15H11L15 9V6'),
 spirals:()=>radial(4,line('M1 7V1H7V5H4')),
 water:()=>line('M2 9Q5 2 10 1L7 6 13 7Q18 13 9 15Q3 16 5 11T11 11'),
 no_soliciting_banner:()=>line('M1 8A7 7 0 1 1 15 8A7 7 0 1 1 1 8M3 3L13 13')
}
module.exports=(key,[x,y,r,b])=>{
 const mark=icons[key.split('/').pop()]()
 const both=r>22,half=both?r-22:r-x
 const left=at(x,y,scale(half/16,(b-y)/16,mark))
 const right=both?at(r,y,scale(-half/16,(b-y)/16,mark)):''
 return '<g fill-rule="evenodd">'+left+right+'</g>'
}
