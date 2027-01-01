// The live Java models are 1024-unit sheets. The three screen faces are separate OBJ materials.
// Keep the rotor and collectors in their packed positions. The tile renderer rotates the model.
'use strict';

module.exports=({atlas,big,each,shared})=>{
  function foundation(c,x,y,w,h) {
    const {plate,iron,steel,caution}=shared(c);
    const {strap}=c.use('hardware');
    return plate(x+w,y,w,w)+plate(x+2*w,y,w,w,steel)+each(4,i=>
      strap(x+w*i,y+w,w,h,iron,27)+(h>=12?caution(x+w*i+3,y+w+h-4,w-6):''));
  }
  function conduit(c,x,y,w,h) {
    const {duct,steel}=shared(c);
    const {strap}=c.use('hardware');
    return duct(x,y,w,h,3,steel)+strap(x,y+0.33*h,w,3,'42557a',24)+strap(x,y+0.65*h,w,3,'42557a',24);
  }
  function turbine(c,p,{tube,strap,bolt,disk},m,{polygon,rectangle}) {
    const {plate,duct,ribs,screen,port,iron,steel,carbon}=shared(c);
    const enamel='e0e5eb',silver='b9bec7';
    // Outer column, two nested footings and the 74-unit cap.
    let body=foundation(c,128,0,96,8)+foundation(c,128,246,80,16)+foundation(c,128,342,74,8);
    for(const x of [0,95]) {
      body+=tube(x,32,33,480,enamel,28)+each(3,i=>strap(x,145+i*138,33,5,silver,22))+
        polygon([[x+3,33],[x+9,32],[x+6,109],[x+4,126]],'f8fcff',0.74);
    }
    // Nacelle, rear radiator, access doors and the rotor seat.
    body+=plate(208,104,58,80,enamel)+plate(266,104,58,80,enamel)+
      p.vents(220,141,33,38,5,carbon)+each(2,i=>bolt(228+17*i,123,6,silver))+
      disk(295,155,25,carbon,9,-23)+plate(128,184,80,62,enamel)+plate(208,184,58,62,silver)+
      disk(237,215,28,carbon,10,-22)+plate(266,184,80,62,enamel)+plate(346,184,58,62,enamel)+
      each(2,i=>p.vents(i?273:169,197,32,33,5))+plate(404,104,128,72,enamel)+
      p.vents(490,133,35,40,5)+strap(404,228,102,12,silver,23)+plate(222,424,96,56,enamel)+
      plate(318,443,66,64,enamel)+p.vents(353,478,27,27,4)+plate(384,443,96,22,enamel);
    // Three blades sample the same two strips. Keep the warning colour on the blade tip.
    body+=duct(128,432,48,250,4,steel)+strap(128,429,48,12,'c13e35',28)+duct(176,432,46,240,4,enamel)+
      each(3,i=>strap(176,488+i*66,46,4,silver,20))+plate(448,240,88,25,enamel)+
      duct(448,265,64,42,4,enamel)+plate(448,307,76,21,enamel)+duct(480,442,26,21,3,enamel)+
      disk(266,490,10,iron)+bolt(266,490,7,'c06152')+tube(296,480,20,23,enamel,27)+duct(222,480,34,29,3,silver);
    // Controller, base braces, grips and charging sockets.
    body+=plate(424,342,110,31,steel)+conduit(c,424,373,116,23)+conduit(c,424,396,110,23)+
      ribs(318,424,130,17,3,iron)+plate(448,419,46,23)+screen(456,465,24,19)+
      screen(456,484,32,12)+ribs(448,328,40,13,3,steel)+tube(420,465,36,34,silver,26)+
      each(6,i=>port(421+i*9,498,8,i===2?'60ca9f':'459d82'))+port(258,501,8,'3fb688')+
      port(267,501,8,'3fb688')+rectangle(458,175,6,49,enamel);
    return body;
  }
  function solar(c,p,{tube,strap},m,{rectangle,polygon}) {
    const {plate,ribs,duct,screen,port,iron,steel,carbon,lens}=shared(c);
    let body=foundation(c,0,0,96,8)+foundation(c,0,104,80,16)+conduit(c,320,104,116,23)+
      duct(320,127,88,34,5,steel)+plate(320,161,80,21,iron)+plate(320,182,56,16,steel)+
      duct(0,283,128,40,6)+ribs(128,283,144,16,2,carbon)+plate(272,283,110,39,steel);
    const white='d6d9e1';
    // Four tilted reflector panels, each with a glazed face and a separate dark ribbed reverse.
    for(const [u,v,d] of [[0,200,26],[0,229,26],[0,258,22],[264,258,22]]) {
      const x=u+d;
      body+=plate(x,v,110,d,'77aacf')+rectangle(x+3,v+3,104,d-6,'a9c5dc')+
        lens(x+2,v+2,106,d-4)+each(4,i=>polygon([[x+5+20*i,v+d-3],[x+15+20*i,v+3],
          [x+19+20*i,v+3],[x+10+20*i,v+d-3]],'f7fcff',0.5))+
        plate(x+110,v,110,d,carbon)+duct(x+114,v+3,102,d-6,8,carbon)+strap(u,v+d,2*(110+d),3,iron,25);
    }
    // Raised thermal tube and coupling rails.
    body+=duct(272,200,228,16,4,white)+ribs(272,216,232,8,2,steel)+conduit(c,272,224,144,24)+
      p.vents(305,234,17,13,2)+ribs(272,248,52,6,2,steel)+ribs(324,248,32,7,2)+screen(364,248,36,10);
    body+=plate(128,299,130,19,iron)+plate(128,318,110,31,steel)+ribs(0,323,100,25,2,white)+
      duct(100,323,24,48,4)+each(2,i=>ribs(238+76*i,322,76,41,3,white))+
      plate(48,348,46,23,steel)+duct(124,349,44,51,6,white)+duct(168,349,40,24,3,iron)+
      screen(284,363,32,12)+plate(208,363,44,19,iron)+ribs(252,363,32,23,4,steel)+
      each(2,i=>tube(i*12,371,12,26,white,25))+ribs(68,371,48,12,2)+
      each(3,i=>port(334+18*i,375,8,['3ed9a1','da9b6c','9566ca'][i]))+
      port(46,372,10,'4fd1a3')+port(284,376,8,'3ebfc6');
    return body;
  }
  atlas(big+'large_wind_generator/base',turbine,'51535d');
  atlas(big+'solar_heat_generator/solar_heat_generator',solar,'545460');
};
