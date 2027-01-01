const assert=require('node:assert/strict');
const sharp=require('sharp');
const {svg}=require('./core.cjs');
const samples=require('./samples.cjs');
const fluid=require('./fluid.cjs');
async function check(){
  for(const [name,params] of Object.entries({still:{},flow:{flow:true},water:{bubbles:0}})){
    const frame=async phase=>sharp(Buffer.from(svg(fluid({...params,phase})))).png().toBuffer();
    assert((await frame(0)).equals(await frame(1)),name+' loop');
    assert(!(await frame(0)).equals(await frame(0.25)),name+' motion');
  }
  for(const [family,presets] of Object.entries(samples)){
    for(const [name,body] of Object.entries(presets)){
      const raw=await sharp(Buffer.from(svg(body))).ensureAlpha().raw().toBuffer();
      const a=raw.filter((_,i)=>i%4===3);
      if(name==="Water") assert(a.every(alpha=>alpha===179));
      if(name==="Clear") assert(a.every(alpha=>alpha===0||alpha===255));
    }
  }
}
check();

const soil=require('./soil.cjs');
const granular=require('./granular.cjs');
assert.equal(samples.Granular.Gravel,granular({color:'a29798',depth:37,stones:54,grit:0,segmented:true}));
for(const rows of [1,2,4,7]) {
  const tile=soil({seed:128,furrows:rows,count:21});
  assert(!tile.includes('NaN'));
  assert(!tile.includes('opacity="0.42"'));
}

const dry=samples.Soil.Farmland;
const wet=granular({color:'613e23',depth:37,stones:54,farmland:true,moisture:1});
const layout=body=>body.replace(/fill="#[0-9a-f]{6}"/gi,'');
assert.notEqual(dry,wet);
assert.equal(layout(dry),layout(wet));
assert.equal(layout(dry),layout(samples.Granular.Gravel));

async function checkConnections() {
  const pipe=require('./pipe.cjs');
  const mesh=require('./mesh.cjs');
  for(const size of [64,128]) {
    const render=body=>sharp(Buffer.from(svg(body,size))).ensureAlpha().raw().toBuffer();
    for(const fitting of ['duct','union','cable','glass','valve']) {
      for(const angle of [0,90,180,270]) {
        const data=await render(pipe({fitting,angle,connections:[true,true,true,true]}));
        for(let i=0;i<size;i++) {
          assert.equal(data.readUInt32LE(i*4),data.readUInt32LE((size*(size-1)+i)*4),fitting+' vertical');
          assert.equal(data.readUInt32LE(i*size*4),data.readUInt32LE((i*size+size-1)*4),fitting+' horizontal');
        }
      }
    }
    for(let pitch=2;pitch<=10;pitch++) {
      const data=await render(mesh({weave:'cage',pitch,border:false,wire:6}));
      for(let i=0;i<pitch;i++) {
        const middle=Math.floor((i+0.5)*size/pitch);
        for(let j=0;j<size;j++) {
          assert(data[(middle*size+j)*4+3]>240,'broken horizontal bar');
          assert(data[(j*size+middle)*4+3]>240,'broken vertical bar');
        }
      }
    }
  }
}
checkConnections();

async function checkSurfaceStudies() {
  const vegetation=require('./vegetation.cjs');
  const weathering=require('./weathering.cjs');
  const textile=require('./textile.cjs');
  const {material}=require('./layers.cjs');
  const raster=async body=>sharp(Buffer.from(svg(body))).ensureAlpha().raw().toBuffer();
  for(const plant of ['flower','grass','crop']) {
    const stages=new Set();
    for(let stage=0;stage<=7;stage++) {
      const pixels=await raster(vegetation({plant,stage}));
      stages.add(pixels.toString('base64'));
      assert(pixels.subarray(0,512).every((v,i)=>i%4!==3||!v),plant+' wrapped through top');
      assert(pixels.subarray(-512).some((v,i)=>i%4===3&&v),plant+' detached from ground');
    }
    assert.equal(stages.size,8);
  }
  for(const wear of ['patina','rust','grime','moss','soot','fracture']) {
    const clean=await raster(material('iron','a59984',71));
    const render=amount=>raster(weathering({wear,amount,seed:71,color:'a59984'}));
    assert(clean.equals(await render(0)));
    assert(!(await render(0.25)).equals(await render(0.8)));
  }
  for(const fabric of ['wool','canvas','carpet','quilt','drape','satin']) {
    for(const density of [2,5,10]) {
      const pixels=await raster(textile({fabric,density}));
      assert(pixels.every((v,i)=>i%4!==3||v===255),fabric+' not opaque');
    }
  }
}
checkSurfaceStudies();

async function checkRevisions() {
  const pipe=require('./pipe.cjs');
  const masonry=require('./masonry.cjs');
  const magic=require('./magic.cjs');
  for(const size of [64,128]) {
    const raster=body=>sharp(Buffer.from(svg(body,size))).ensureAlpha().raw().toBuffer();
    const boundary=(data,side,i)=>{
      const last=size-1;
      const pixel=[i,i*size+last,last*size+i,i*size][side];
      return data.subarray(pixel*4,pixel*4+4);
    };
    for(const fitting of ['union','cable','glass','duct','valve']) for(const bore of [18,27,34,46]) {
      const options={fitting,bore,junction:false,collars:false};
      const vertical=await raster(pipe(options));
      const horizontal=await raster(pipe({...options,angle:90}));
      for(let i=0;i<size;i++) for(let j=1;j<size;j++) {
        assert.equal(vertical.readUInt32LE(4*i),vertical.readUInt32LE(4*(i+j*size)));
        assert.equal(horizontal.readUInt32LE(4*i*size),horizontal.readUInt32LE(4*(i*size+j)));
      }
      for(let k=0;k<4;k++) {
        const connections=[true,true,false,false];
        const bend=await raster(pipe({...options,angle:k*90,connections}));
        const corner=await raster(pipe({...options,angle:k*90,connections,junction:true}));
        assert(!bend.equals(corner));
        for(let side=0;side<4;side++) for(let i=0;i<size;i++) {
          const actual=boundary(bend,side,i);
          if(side!==k&&side!==(k+1)%4) {
            assert.equal(actual[3],0);
            continue;
          }
          const target=boundary(side%2?horizontal:vertical,side,i);
          for(let c=0;c<4;c++) {
            const error=Math.abs(actual[c]-target[c]);
            assert(error<=3,[fitting,bore,k,side,i,size,actual.toString('hex'),target.toString('hex')].join(' '));
          }
        }
      }
    }
    for(const seed of [19,45,96]) {
      const options={seed,joint:4,rows:2,columns:1};
      const clean=await raster(masonry(options)),cracked=await raster(masonry({...options,cracks:1}));
      assert(!clean.equals(cracked));
      for(let y=0;y<size;y++) {
        if((y+0.5)%(size/2)>size/64&&(y+0.5)%(size/2)<size/2-size/64) continue;
        assert(clean.subarray(y*size*4,(y+1)*size*4).equals(cracked.subarray(y*size*4,(y+1)*size*4)));
      }
      for(const width of [2,9,12]) {
        const tendrils=await raster(magic({spell:'tendrils',seed,base:'empty',width}));
        for(let side=0;side<2;side++) for(let i=0;i<size;i++) {
          const a=boundary(tendrils,side,i),b=boundary(tendrils,side+2,i);
          assert(Math.abs(a[3]-b[3])<=2,'tendril wrap '+[seed,size,side,i,a[3],b[3]]);
        }
      }
    }
  }
}
checkRevisions();

async function checkAssemblies() {
  const connected=require('./connected.cjs');
  const patterns=new Set();
  for(let mask=0;mask<256;mask++) {
    const bits=start=>Array.from({length:4},(_,index)=>Boolean(mask&(1<<(index+start))));
    patterns.add(connected({joins:bits(0),diagonals:bits(4)}));
  }
  assert.equal(patterns.size,47);
  const raster=body=>sharp(Buffer.from(svg(body))).ensureAlpha().raw().toBuffer();
  const lighting=require('./lighting.cjs');
  for(const fixture of ['lantern','lamp','bulb','ocean','beacon','strip']) {
    const mask=async mode=>(await raster(lighting({fixture,mode,emissive:true}))).filter((_,i)=>i%4===0);
    assert.equal((await mask('idle')).some(Boolean),false,fixture);
    assert((await mask('powered')).includes(255),fixture);
  }
  const industrial=require('./industrial.cjs');
  for(const finishType of ['belt','rollers']) {
    const frame=phase=>raster(industrial({finishType,phase}));
    assert((await frame(0)).equals(await frame(1)));
    assert(!(await frame(0)).equals(await frame(0.25)));
  }
  const joinery=require('./joinery.cjs');
  for(const joineryType of ['door','iron','diamond','window','hatch','shutter']) {
    for(const piece of ['upper','lower']) {
      const render=position=>raster(joinery({joineryType,piece,position}));
      const intact=await render('closed'),broken=await render('damaged');
      assert(!intact.equals(broken));
      assert(intact.every((value,index)=>index%4!==3||value===broken[index]));
    }
  }
  const {blockFaces}=require('./studies.cjs');
  const geometry=body=>body.replace(/#[0-9a-f]{6}|opacity="[^"]+"/gi,'');
  for(const machine of ['smelter','mill','pump','press','mixer','console']) {
    const idle=blockFaces('machinery',{machine,mode:'idle'});
    const powered=blockFaces('machinery',{machine,mode:'powered'});
    assert.notEqual(idle.front,powered.front);
    for(const face of require('./assembly.cjs').faces) {
      assert(idle[face]&&geometry(idle[face])===geometry(powered[face]),machine+' '+face);
    }
  }
}
checkAssemblies();

// Compare the actual polygonal tooth outlines across one complete revolution.
function checkMill() {
  const {profile,mesh}=require('./spur.cjs');
  const teeth=12;
  const {tooth,root}=profile(teeth);
  const mill=phase=>require('./machinery.cjs')({machine:'mill',phase});
  assert.equal(mill(0),mill(1));
  assert.notEqual(mill(0),mill(0.25));
  for(let step=0;step<1440;step++) {
    const {scale,wheels}=mesh(teeth,step/1440);
    assert((root+61)*scale<wheels[1].x-wheels[0].x);
    const [left,right]=wheels.map(({x,tilt})=>{
      const edges=[];
      for(let i=0;i<teeth;i++) {
        const angle=(tilt+i*360/teeth)*Math.PI/180;
        const cosine=Math.cos(angle)*scale,sine=Math.sin(angle)*scale;
        if(Math.abs(x-64+61*sine)>6) continue;
        let last;
        for(const [u,v] of tooth) {
          const point=[x+(u-64)*cosine-(v-64)*sine,(v-64)*cosine+(u-64)*sine];
          if(last) edges.push([...last,...point]);
          last=point;
        }
      }
      return edges;
    });
    let closest=Infinity;
    for(const [first,second] of [[left,right],[right,left]]) {
      for(const [a,b,c,d] of first) for(const [x,y,u,v] of second) {
        const cross=(c-a)*(v-y)-(d-b)*(u-x);
        const t=((x-a)*(v-y)-(y-b)*(u-x))/cross;
        const s=((x-a)*(d-b)-(y-b)*(c-a))/cross;
        assert(!(t>0&&t<1&&s>0&&s<1),'Crossed teeth at '+step);
        const fraction=Math.max(0,Math.min(1,((a-x)*(u-x)+(b-y)*(v-y))/((u-x)**2+(v-y)**2)));
        closest=Math.min(closest,(a-x-fraction*(u-x))**2+(b-y-fraction*(v-y))**2);
      }
    }
    assert(closest<0.03**2,'Lost contact at '+step+' distance '+Math.sqrt(closest));
  }
}
checkMill();
