// Local coordinates are source UVs. Large machines use small, independent faces on shared sheets.
// Java wind and solar assemblies use the render/ bindings. Their OBJ models supply the screens only.
'use strict';

module.exports=({atlas,big,each})=>{
  function shared(c) {
    const {bevel,polygon,rectangle}=c.use('core');
    const {bolt,disk,tube,strap}=c.use('hardware');
    const {iron,steel,carbon,aluminium,teal,dark,connector}=c.use('pilot/multiblock');
    const {lens}=c.use('pilot/machining');
    const plate=(x,y,w,h,color=carbon)=>{
      const edge=Math.min(3,w/8,h/8);
      let body=bevel(x,y,w,h,edge*1.9,edge,color,26)+
        polygon([[x+edge,y+edge],[x+w*0.8,y+edge],[x+edge,y+h*0.6]],'f3e9ed',0.055);
      if(Math.min(w,h)>=35)for(const a of [x+5,x+w-5])for(const b of [y+5,y+h-5])body+=bolt(a,b,2.2,iron);
      return body;
    };
    function caution(x,y,w,period=6) {
      const count=Math.floor(w/period);
      return rectangle(x,y,w,3,dark)+each(count,i=>{
        const a=x+i*period;
        return polygon([[a,y+3],[a+3,y+3],[a+6,y],[a+3,y]],'e1b157');
      });
    }
    function port(x,y,side,color) {
      return bevel(x,y,side,side,1,1,color,29)+connector(x+side/2,y+side/2,side*0.39,steel);
    }
    function ports(x,y,pitch) {
      return ['45dc89','df6c5e','49bbda','f8ca77'].map((color,i)=>
        port(x+i%2*pitch,y+(i>>1)*pitch,pitch,color)).join('');
    }
    const feet=(x,y,w=46)=>plate(x,y,w,w)+plate(x+w,y,w,w,'24242c')+strap(x,y+w,2*w,5,steel,25);
    const duct=(x,y,w,h,n,col=steel)=>each(n,i=>tube(x+w*i/n,y,w/n,h,col,22));
    const ribs=(x,y,w,h,n,col=iron)=>each(n,i=>strap(x,y+i*h/n,w,h/n,col,26));
    const screen=(x,y,w,h)=>bevel(x,y,w,h,2,1,steel)+bevel(x+1,y+1,w-2,h-2,1,1,dark,-14)+
      strap(x+w*0.15,y+h*0.6,w*0.42,h*0.17,teal,21);
    return {plate,caution,ports,port,feet,duct,ribs,screen,iron,steel,carbon,teal,aluminium,lens,disk,bolt};
  }

  atlas(big+'large_antiprotonic_nucleosynthesizer/base',(c,p,{strap,disk},m,{rectangle})=>{
    const {plate,duct,ports,caution,screen,iron,steel,teal,lens}=shared(c);
    const white='dee0e7';
    return plate(0,0,46,46)+each(4,i=>disk(9+i%2*28,9+(i>>1)*28,7,iron,8,28))+
      each(2,i=>duct(46+i*66,0,20,46,4,'c6c9cd'))+plate(66,0,46,46,white)+plate(76,10,26,26,'c5cad2')+
      duct(132,0,12,42,5,steel)+ports(150,5,8)+ports(150,21,8)+screen(166,0,14,10)+
      plate(0,46,42,33,white)+rectangle(12,50,28,27,teal)+plate(14,52,24,23,'151925')+
      plate(42,46,31,34,white)+duct(73,46,45,34,3,white)+plate(118,46,31,34,white)+
      duct(149,46,10,42,4,teal)+each(2,i=>strap(0,80+i*11,46,11,iron,28)+caution(0,85+i*11,46))+
      duct(46,80,23,22,4,steel)+duct(70,80,18,16,3,iron)+strap(98,80,46,16,white,22)+
      duct(88,96,56,22,4,white)+plate(19,116,23,23,steel)+lens(5,140,50,24);
  },'82858c');
  atlas(big+'large_chemical_infuser/base',(c,p,{tube,strap})=>{
    const {feet,plate,duct,ribs,caution,ports,screen,steel,iron,carbon}=shared(c);
    return feet(0,0)+each(2,i=>plate(92+i*16,0,16,25,iron))+plate(92,25,16,16,steel)+
      duct(108,25,30,26,6,'8a3cae')+tube(131,26,3,25,'41d685',35)+
      plate(0,51,42,20,steel)+plate(42,51,42,20,steel)+caution(1,66,40)+caution(45,66,36)+
      plate(0,71,42,20,iron)+ribs(42,71,20,20,5)+duct(92,41,36,20,3,carbon)+
      ports(96,71,8)+screen(62,71,14,10)+screen(78,71,14,10)+strap(0,91,42,9,iron,24)+
      each(3,i=>p.connector(5+10*i,104,4,steel));
  });
  atlas(big+'large_electrolytic_separator/base',(c,p,{tube})=>{
    const {feet,plate,duct,caution,ports,screen,steel}=shared(c);
    return feet(0,0)+each(2,i=>plate(92,i*25,44,25,steel)+tube(109,i*25+3,9,20,'20212b',24)+
      caution(94,21+i*25,40))+plate(136,0,20,25)+duct(92,50,44,20,7,'9998a2')+
      each(3,i=>plate(16*i,51,16,19,steel)+caution(16*i,66,16))+
      duct(48,51,35,20,3)+plate(0,70,16,16)+ports(16,70,8)+ports(48,71,8)+
      screen(0,86,14,10)+screen(16,86,14,10);
  });
  atlas(big+'large_pigment_mixer/base',(c,p,{tube})=>{
    const {feet,plate,duct,caution,ports,screen,iron,teal}=shared(c);
    return feet(0,0)+each(3,i=>plate(92+i*24,0,24,26,iron)+caution(93+i*24,22,22))+
      plate(92,26,24,24,iron)+p.connector(104,38,9)+duct(116,26,23,22,3)+tube(127,27,5,21,teal,28)+
      duct(0,51,54,20,4)+caution(1,65,48)+plate(54,51,12,15)+duct(66,51,26,29,5,teal)+
      plate(92,50,20,19,iron)+ports(112,51,8)+ports(128,51,8)+duct(0,71,30,24,3)+
      screen(0,95,14,10)+screen(16,95,14,10);
  });
  atlas(big+'large_gas_burning_generator/base',(c,p,{strap})=>{
    const {plate,duct,ports,caution,screen,iron}=shared(c);
    return plate(0,0,46,46)+plate(46,0,46,46)+duct(92,0,5,46,2)+duct(97,0,22,36,3)+
      each(2,i=>plate(40*i,46,40,26,iron)+caution(40*i+1,68,38))+
      p.vents(0,72,22,22,3)+ports(22,72,8)+ports(46,72,8)+screen(22,88,14,10)+
      strap(0,94,22,8,iron,23)+strap(0,102,30,6,iron,22);
  });
  atlas(big+'large_heat_generator/base',c=>{
    const {plate,duct,ribs,caution,ports,screen,steel,iron,carbon}=shared(c);
    return plate(0,0,46,46)+plate(46,0,46,46)+duct(92,0,15,46,3)+duct(107,0,36,40,3)+
      each(2,i=>plate(i*46,46,46,40)+caution(i*46+2,82,42))+
      ports(102,46,8)+ports(118,46,8)+screen(120,64,14,10)+
      duct(0,86,14,39,2,steel)+plate(14,86,29,39,iron)+duct(43,86,14,29,3,steel)+
      plate(57,86,30,30)+plate(87,86,20,20)+ribs(0,125,29,39,5,steel)+ribs(29,125,14,17,3);
  });
  atlas(big+'large_rotary_condensentrator/base',(c,p,{tube})=>{
    const {plate,duct,ribs,caution,ports,screen,iron,steel}=shared(c);
    return plate(0,0,46,46)+plate(46,0,46,46)+tube(66,0,7,46,steel,31)+
      duct(92,0,8,46,2)+ports(100,0,8)+ports(100,16,8)+ports(100,32,10)+
      plate(0,46,46,46,steel)+plate(7,53,32,32,iron)+ribs(46,46,18,34,5)+ribs(106,46,18,34,5)+
      plate(64,46,42,34,iron)+p.connector(85,63,9,steel)+caution(46,74,78)+
      ports(70,80,10)+duct(0,92,12,30,2)+screen(12,92,14,10);
  });
  atlas(big+'large_solar_neutron_activator/base',(c,p,{strap,tube},m,{rectangle,polygon})=>{
    const {plate,duct,ports,caution,screen,iron,steel,aluminium,lens}=shared(c);
    return plate(0,0,46,46)+plate(46,0,46,46)+duct(92,0,16,46,5)+plate(108,0,46,44,steel)+
      plate(119,11,24,24,iron)+strap(0,46,130,11,steel,22)+caution(0,51,126)+
      duct(0,57,42,24,3,iron)+plate(42,57,27,14)+plate(69,57,18,24)+duct(87,57,51,24,5)+
      plate(138,57,10,24)+plate(148,57,23,17)+strap(148,74,27,7,iron,22)+
      tube(0,81,8,29,aluminium,22)+each(3,i=>plate(8+i*29,81,29,24,'d4d6de'))+
      duct(97,81,28,24,2)+ports(125,81,8)+rectangle(0,110,22,19,'708cad')+lens(0,110,22,19)+
      each(2,i=>p.panel(22+i*46,110,25,18,4,2)+plate(47+i*46,110,21,22))+
      screen(114,113,14,10)+plate(0,137,16,16)+polygon([[50,148],[57,135],[64,148]],'efa924')+
      tube(56,140,2,5,'301f21',17);
  });

  require('./towers.cjs')({atlas,big,each,shared});
};
