// Common materials, silhouettes and mechanical details. Coordinates use a 128-unit square.
module.exports=f=>{
 const {paint:p,at,rot,group:g,repeat:n,fill,path,plate,ring,gear,gem,pin,arrow,four,boards,place,alpha,
  ramp,steel:s,brass:b,wood:w,teal:t,leaf:l,leather:r,amber:a,violet:v,grey:y,paper:q}=f
 const c={s,b,w,t,l,r,a,v,y,q,d:ramp('494256'),u:ramp('4489de'),m:ramp('de6fa5'),e:ramp('8adcf5'),
  z:ramp('dadb65'),h:ramp('836249'),k:ramp('745568'),j:ramp('9f2540'),g:ramp('72eace'),o:ramp('c16b41')}
 const spin=(count,body)=>n(count,i=>rot(360*i/count,body))
 const round=(m,x,y,sz)=>at(x,y,p(m,[
  [2,'M-42 -20L-21 -42 18 -43 43 -20 43 19 19 43 -19 43 -43 18Z',4],
  [3,'M-40 -18L-20 -40 18 -40 36 -20 25 11 -7 29 -33 18Z'],
  [4,'M-38 -18L-20 -40H15L-9 -29 -24 -14 -30 10Z'],[5,'M-34 -18L-17 -38 -24 -20Z'],
  [1,'M-24 31L9 25 35 3 41 -16V17L16 40 -15 41Z']
 ]),sz)
 const spark=(m,x=64,y=64,k=1)=>at(x,y,path(m,5,'M-7 -8L0 -36 7 -8 29 0 6 6 0 33 -6 6 -29 0Z',3),k)
 const heart=m=>p(m,[
  [2,'M64 108L16 61 13 39 30 21 51 23 64 36 78 22 99 20 115 39 112 61Z',5],
  [3,'M64 96L21 58 18 41 32 24 49 26 64 42 80 26 97 24 109 40 90 70Z'],
  [5,'M22 46L32 29 48 30 39 35 28 52Z M72 43L82 28 95 28Z'],
  [1,'M48 87L71 89 111 51 108 62 64 105Z']
 ])
 const drop=m=>p(m,[
  [2,'M64 9L95 56 102 81 92 101 72 116H48L27 96 23 74 35 51Z',5],
  [3,'M62 18L86 60 88 80 70 98 50 101 31 84 30 69Z'],[5,'M57 34L45 70 47 85 34 76 37 61Z'],
  [4,'M62 107L88 83 95 77 91 93 73 107Z']
 ])
 const fire=(m,i=0)=>at(0,0,p(m,[
  [2,'M56 122L24 100 14 66 29 31 41 59 55 40 '+(72+i*3)+' 3 91 58 111 38 115 77 97 108Z',4],
  [3,'M58 118L27 97 18 65 28 48 43 77 69 22 75 70 89 63 96 84 108 66 98 96 84 109Z'],
  [4,'M53 117L35 93 38 78 51 85 66 51 75 96 89 82 83 107Z'],[5,'M55 112L62 85 72 108 63 116Z']
 ]))
 const bolt=m=>p(m,[[3,'M57 9H106L74 51H103L30 120 51 74H22Z',5],[5,'M59 13H89L61 24 37 63Z'],
  [1,'M59 69L91 57 43 103Z']])
 const helm=m=>p(m,[
  [3,'M10 80L15 37 38 16 86 13 112 32 120 86 103 111 86 98 89 79 43 82 38 108 21 97Z',5],
  [4,'M17 56L20 39 41 20 81 17 64 26 37 31Z'],[1,'M84 27L108 36 116 82 104 101 93 88Z'],
  [0,'M21 63L82 48 108 61 91 80 39 82Z']
 ])+path(t,4,'M29 64L81 53 96 61 78 64 81 60 43 72Z')
 const boot=m=>p(m,[
  [2,'M49 15H105L100 71 109 91 105 110 18 114 10 101 14 83 47 64Z',5],
  [3,'M54 25H89L79 79 101 90 17 96 19 84 55 65Z'],[5,'M54 30H70L55 63Z M20 87L42 74 50 79Z'],
  [1,'M16 101L104 96 101 107 21 110Z']
 ])+plate(b,43,16,67,18,4)+pin(82,64,1.28)
 const chest=m=>p(m,[
  [3,'M9 32L36 12 53 14 64 41 76 13 95 15 120 30 114 60 99 53 104 106 69 117 24 108 30 55 14 64Z',5],
  [4,'M13 35L34 18 47 19 25 30 18 54Z M42 41L58 61 37 54 33 95Z'],
  [1,'M94 19L108 50 94 44 99 100 70 110 76 55Z'],[0,'M48 15L64 55 80 14 72 65 70 110H59L58 66Z']
 ])+plate(r,25,83,77,15,3)+plate(b,53,80,21,20,3)+pin(64,89,.9)+plate(m,34,60,20,16,2,true)
 const flask=m=>p(s,[
  [3,'M45 10H82V27L76 34V55L108 82 106 105 89 116H36L18 100 21 79 51 54V32L45 26Z',5],
  [5,'M56 28H66L59 55 31 87 31 76 55 54Z']
 ])+path(m,3,'M28 81L52 71 82 76 95 71 103 86 99 103 84 110H40L25 96Z')+
 path(m,5,'M30 82L52 74 63 78 44 82 37 96Z')+plate(w,46,7,36,17,4)+spark(m,78,89,.36)
 const jar=m=>p(s,[[2,'M9 34L114 29 100 106 73 118 38 115 23 101Z',5],
  [4,'M17 41L43 45 47 108 31 96Z'],[1,'M93 51L109 44 97 101 76 112Z']])+
 plate(s,6,19,115,33,10)+plate(m,12,23,102,22,10,true)+place(36,48,56,drop(m))
 const dust=m=>p(m,[
  [2,'M5 87L27 65 36 58 52 32 72 29 85 53 103 61 122 90 105 105 33 103Z',5],
  [3,'M10 86L37 61 55 36 69 33 84 57 61 77 37 76 22 93Z'],
  [4,'M35 65L56 34 66 34 51 43 49 59Z M66 77L87 58 98 63Z M29 88L54 81 49 96Z'],
  [1,'M65 95L91 77 118 89 101 99Z']
 ])+gem(m,98,36,.45)+gem(m,19,47,.32)
 const paper=m=>p(m,[
  [3,'M9 36L81 11 115 73 92 108 37 117Z',5],[4,'M16 39L77 17 59 29 24 44 37 92Z'],
  [1,'M78 16L115 74 92 107 66 77 98 80Z'],[5,'M65 75L90 94 89 102Z']
 ])+n(11,i=>at(29+(i*13)%47,40+(i*27)%49,path(m,i%2?1:4,'M0 0L5 -3 8 1 3 4Z')))
 const seal=(m,icon)=>plate(m,9,10,110,108,14)+plate(c.d,18,19,92,89,11,true)+
  four(pin(19,20,.88))+place(21,20,86,icon)
 const belt=m=>rot(-17,plate(r,7,40,114,50,10)+plate(w,9,46,109,38,6)+
  n(5,i=>pin(18+i*22,65,.97))+plate(b,32,28,64,71,8)+plate(r,39,35,49,57,6,true)+place(32,31,65,heart(m)))
 const book=m=>rot(-16,p(q,[[3,'M21 15H97L110 33V112H32L19 94Z',5],
  [5,'M23 86H94L108 107H34Z'],[1,'M39 97H94L39 101Z']])+plate(m,15,9,86,89,6)+
  plate(m,27,17,68,74,4,true)+plate(b,14,13,13,84,2)+gem(m,62,54,1.37)+spark(b,54,46,.34)+
  path(r,3,'M46 99L60 99 64 120 53 114 46 120Z',2))
 const label=(m,mini=false)=>at(64,64,rot(-9,plate(m,-57,-34,114,68,7)+plate(m,-47,-25,94,50,5,true)+
  pin(-50,-1,.75)+pin(50,-1,.75)+n(3,i=>fill(m,i===0?5:1,-30,-14+i*12,[58,46,52][i],5)),0),mini?.7:1)
 const rod=(m,x,y,w,h)=>plate(m,x,y,w,h,3)+path(m,5,'M'+(x+3)+' '+(y+5)+'h4l-4 '+(h*.6)+'Z')
 const handle=m=>rod(m,54,40,20,83)+n(4,i=>rot(-13,plate(b,52,76+i*10,24,6,2),64,80+i*10))
 const hook=m=>p(m,[[3,'M44 52L34 27 45 10 75 7 105 33 101 50 89 65 91 36 71 25 52 30 61 49Z',5],
  [4,'M38 27L47 14 70 11 49 22 45 38Z'],[1,'M74 13L98 33 98 43Z']])+plate(b,40,45,31,16,3)
 const gun=(m,icon)=>rot(-31,plate(w,19,57,26,54,5)+plate(c.d,14,39,99,40,7)+plate(m,24,32,61,39,6)+
  plate(b,77,29,12,47,3)+plate(s,90,36,29,34,4)+plate(m,105,29,14,49,4)+
  plate(m,45,16,40,13,3)+pin(32,90,1)+place(32,31,44,icon))
 const magnify=(m,icon)=>plate(w,16,76,23,47,3).replace('translate(16 76)','translate(38 72) rotate(37)')+
  round(s,76,50,1)+ring(m,76,50,1.21)+place(47,20,59,icon)
 const box=m=>p(m,[
  [2,'M10 33L65 7 118 31V95L65 122 10 94Z',5],[3,'M13 34L65 10 114 32 62 57Z'],
  [4,'M16 34L65 11 90 22 66 18Z M15 41L21 45 17 86Z'],[1,'M65 61L115 36V93L65 118Z']
 ])+path(b,3,'M36 21L45 17 97 40V103L86 108V44Z',2)+pin(91,52,.85)
 const disc=m=>round(c.d,64,64,1.28)+ring(y,64,64,1.31)+round(c.d,64,64,.95)+round(m,64,64,.66)+
  gem(b,64,64,.51)+path(y,5,'M16 45L42 23 31 45Z M88 95L110 75 94 96Z')
 const symbol=(m,name)=>({
  yes:'M10 66L30 48 52 70 98 13 118 31 56 111Z',no:'M12 30L31 12 64 45 99 12 118 30 82 65 115 98 99 115 '+
   '64 82 30 116 12 98 45 65Z',add:'M48 10H80V48H118V80H80V118H48V80H10V48H48Z',
  sword:'M12 96L39 69 31 56 47 54 89 10 119 9 115 40 71 80 75 98 54 87 28 117Z',
  chat:'M10 15H118V90H66L29 115 36 90H10Z',bolt:'M72 9L25 72H54L35 119 109 46H79L103 9Z',
  plus:'M47 10H81V47H118V81H81V118H47V81H10V47H47Z',
  info:'M45 48H79V92H93V113H36V92H50V68H40Z M47 14H78V38H47Z',
  fork:'M14 23H47L97 72V43H118V108H55V87H81L37 44H14Z',
  star:'M64 7L80 44 121 48 91 76 99 117 64 95 28 117 36 76 7 48 48 44Z'
 }[name])
 const mark=(m,name)=>path(m,3,symbol(m,name),6)+alpha(.46,place(13,10,98,path(m,5,symbol(m,name))))
 const filter=(m,icon)=>plate(s,17,10,94,105,10)+plate(m,24,17,80,88,5,true)+
  place(28,17,72,icon)+n(3,i=>plate(b,38+i*21,91,14,12,2))
 const jewel=m=>gem(m,64,64,2.74)+spark(m,47,45,.53)
 const figure=m=>plate(m,15,62,98,52,11)+round(m,64,41,.72)+path(m,4,'M30 87L42 72 30 105Z')
 const slab=m=>fill(m,1)+plate(m,0,0,128,128,5)+four(pin(10,10,.82))
 const vent=m=>slab(m)+plate(s,13,13,102,102,6,true)+n(5,i=>plate(m,20,20+i*19,88,12,3))
 const machine=(m,icon)=>slab(m)+plate(c.d,15,15,98,98,8,true)+place(18,18,92,icon)
 // In a cutout layer the alpha test discards empty texels and draws surviving pixels as solid.
 const clearGlass=m=>path(m,5,'M5 39L39 5H59L5 60Z M23 56L54 25 48 38Z M95 114L117 92 113 106Z')
 const glass=m=>alpha(.22,fill(m,3))+clearGlass(m)
 const pulse=(count,fn,frametime=3)=>({w:128,h:128*count,mcmeta:{animation:{frametime}},
  body:n(count,i=>at(0,128*i,f.clip('frame'+i,'M0 0H128V128H0Z',fn(i,Math.sin(2*Math.PI*i/count)))))})
 const link=m=>rot(-36,ring(m,64,38,.85)+ring(m,64,90,.85)+plate(m,56,30,16,69,4))
 const eye=m=>path(m,4,'M5 64L33 32 66 21 97 33 123 64 95 94 64 105 27 92Z',4)+ring(m,64,64,1.1)+
  gem(m,64,64,.77)+pin(55,51,.68)
 return {...f,c,spin,round,spark,heart,drop,fire,bolt,helm,boot,chest,flask,jar,dust,paper,seal,belt,book,label,
  rod,handle,hook,gun,magnify,box,disc,mark,filter,jewel,figure,slab,vent,machine,glass,clearGlass,pulse,link,eye}
}
